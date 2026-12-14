// =====================================================================
//  ESTADO DA PROVA (prova de tempo, um carro por vez)
// =====================================================================
// ---------------- CONFIGURAÇÃO ----------------
const NSENS    = 3;     // checkpoints: 1 = largada, 2 = pitstop, 3 = chegada
const MIN_LAP  = 1;     // s: chegada antes disso é ignorada (leitura errada)
const MAX_LAP  = 120;   // s: tempo maior que isso não vale
const CAM_BY_SENSOR = { 1: 1, 2: 2, 3: 3 };   // qual câmera cada sensor chama
// ----------------------------------------------

const cars = flow.get('CARS') || [];
const byCode = {};
cars.forEach(function (c) { byCode[String(c.code)] = c; });
const sig = JSON.stringify(cars) + '|' + NSENS;
const now = Date.now();
let event = null;

function fresh() {
    return {
        sig: sig, flag: 'green', cam: 1,
        onTrack: cars.length ? String(cars[0].code) : null,
        cur: null, tries: {}, laps: {}, last: {}, best: {}, lastPit: {},
        bestSect: {}, ovSect: [], ref: null, unknown: null
    };
}
let S = flow.get('S');
if (!S || S.sig !== sig) S = fresh();
if (!S.lastPit) S.lastPit = {};

function sum(a) { let s = 0; a.forEach(function (x) { s += x.t; }); return s; }

function sectColor(i, t, code) {
    const ov = S.ovSect[i];
    const pb = (S.bestSect[code] || [])[i];
    if (ov === undefined || ov === null || t <= ov) return 'p';
    if (pb === undefined || pb === null || t <= pb) return 'g';
    return 'y';
}

function ranking() {
    const list = cars.map(function (c, i) {
        const k = String(c.code);
        return {
            code: k, name: c.name, tag: c.tag, color: c.color, idx: i,
            laps: S.laps[k] || 0,
            last: S.last[k] !== undefined ? S.last[k] : null,
            lastPit: S.lastPit[k] !== undefined ? S.lastPit[k] : null,
            best: S.best[k] !== undefined ? S.best[k] : null,
            gap: null, pos: null
        };
    });
    list.sort(function (a, b) {
        const na = a.best === null ? 1 : 0, nb = b.best === null ? 1 : 0;
        if (na !== nb) return na - nb;
        if (a.best !== b.best) return (a.best || 0) - (b.best || 0);
        return a.idx - b.idx;
    });
    const lead = list.length ? list[0].best : null;
    list.forEach(function (r, i) {
        if (r.best !== null) { r.pos = i + 1; r.gap = r.best - lead; }
    });
    return list;
}
function posOf(list, code) {
    for (let i = 0; i < list.length; i++) if (list[i].code === code) return list[i].pos;
    return null;
}

function finishLap(c) {
    if (c.pitIn) { c.pit += (now - c.pitIn) / 1000; c.pitIn = null; c.pitDone = true; }
    const time = (now - c.t0) / 1000;
    S.tries[c.code] = (S.tries[c.code] || 0) + 1;
    if (time > MAX_LAP) {
        event = { type: 'invalid', code: c.code, lap: S.tries[c.code], time: time, pit: c.pit, reason: 'tempo acima do máximo' };
        return;
    }
    // S1 = largada -> entrada do pit;  S2 = entrada do pit -> chegada (com o pit)
    const sect = c.sect.length === 1 ? c.sect.slice() : [];
    if (sect.length) {
        const lastT = time - sum(sect);
        sect.push({ t: lastT, c: sectColor(1, lastT, c.code) });
    }
    const prevPos = posOf(ranking(), c.code);
    const ovBest = S.ref ? S.ref.time : null;
    const pb = S.best[c.code];
    const overall = ovBest === null || time < ovBest;
    const personal = pb === undefined || time < pb;
    const delta = ovBest === null ? null : time - ovBest;

    S.laps[c.code] = (S.laps[c.code] || 0) + 1;
    S.last[c.code] = time;
    S.lastPit[c.code] = c.pitDone ? c.pit : null;
    if (personal) S.best[c.code] = time;
    const bs = S.bestSect[c.code] || (S.bestSect[c.code] = []);
    sect.forEach(function (s, i) {
        if (S.ovSect[i] === undefined || S.ovSect[i] === null || s.t < S.ovSect[i]) S.ovSect[i] = s.t;
        if (bs[i] === undefined || bs[i] === null || s.t < bs[i]) bs[i] = s.t;
    });
    if (overall) {
        let acc = 0;
        S.ref = { code: c.code, time: time, splits: sect.map(function (s) { acc += s.t; return acc; }) };
    }
    event = { type: 'lap', code: c.code, lap: S.tries[c.code], time: time, sect: sect,
              pit: c.pitDone ? c.pit : null, overall: overall, personal: personal, delta: delta,
              pos: posOf(ranking(), c.code), prevPos: prevPos };
}

function passage(code, sensor, pit) {
    code = String(code || S.onTrack || '');
    if (!byCode[code]) {
        S.unknown = { code: code, at: now };
        node.warn('Carro não cadastrado: ' + code);
        return;
    }
    if (sensor < 1 || sensor > NSENS) return;
    if (code !== S.onTrack) S.onTrack = code;
    const c = S.cur;

    if (sensor === 1) {                                   // LARGADA (só se ninguém estiver correndo)
        if (c) return;
        S.cur = { code: code, lap: (S.tries[code] || 0) + 1, t0: now, sect: [], delta: null,
                  pit: 0, pitIn: null, pitDone: false };
        S.cam = CAM_BY_SENSOR[1] || S.cam;
        return;
    }
    if (!c || c.code !== code) return;                    // ninguém largou
    const elapsed = (now - c.t0) / 1000;

    if (sensor === 2) {                                   // PITSTOP
        if (pit === 'in' && !c.pitIn) {
            c.pitIn = now;
            if (!c.sect.length) {                         // S1 = até a entrada do pit
                c.sect.push({ t: elapsed, c: sectColor(0, elapsed, code) });
                if (S.ref && S.ref.splits && S.ref.splits[0] !== undefined) c.delta = elapsed - S.ref.splits[0];
            }
            S.cam = CAM_BY_SENSOR[2] || S.cam;
        } else if (pit === 'out' && c.pitIn) {
            c.pit += (now - c.pitIn) / 1000;
            c.pitIn = null;
            c.pitDone = true;
        }
        return;
    }
    if (sensor === NSENS) {                               // CHEGADA
        if (elapsed < MIN_LAP) return;
        finishLap(c);
        S.cur = null;
        S.cam = CAM_BY_SENSOR[NSENS] || S.cam;
    }
}

// ---------------- MENSAGENS ----------------
const topic = String(msg.topic || '');
const p = msg.payload;
if (topic === 'reset') S = fresh();
else if (topic === 'flag') S.flag = String(p);
else if (topic === 'cam') { const n = parseInt(p, 10); if (n >= 1 && n <= 3) S.cam = n; }
else if (topic === 'clear') S.cur = null;
else if (topic === 'car') {
    const k = String(p);
    if (byCode[k]) { S.onTrack = k; if (S.cur && S.cur.code !== k) S.cur = null; }
}
else if (topic === 'sync') { /* só reenvia o estado */ }
else {
    const sensor = p && parseInt(p.sensor, 10);
    if (!sensor) { node.warn('Mensagem ignorada: ' + JSON.stringify(p)); return null; }
    passage(p.code, sensor, p.pit);
}
flow.set('S', S);

const onCar = byCode[S.onTrack];
node.status({ fill: S.cur ? 'green' : 'grey', shape: 'dot',
              text: (onCar ? onCar.tag : '-') + (S.cur ? ' na volta ' + S.cur.lap : ' aguardando') });

const out = {
    now: now, flag: S.flag, cam: S.cam, nsens: NSENS, maxLap: MAX_LAP,
    onTrack: S.onTrack,
    cars: cars.map(function (c) { return { code: String(c.code), name: c.name, tag: c.tag, color: c.color }; }),
    board: ranking(),
    cur: S.cur,
    best: S.ref ? { code: S.ref.code, time: S.ref.time } : null,
    event: event,
    unknown: S.unknown
};
const m = { payload: out };
if (topic === 'sync' && msg._session) m._session = msg._session;
// resultado no mesmo formato do grupo da manhã (corrida/resultado)
let res = null;
if (event && event.type === 'lap') {
    const car = byCode[event.code];
    res = { topic: 'corrida/resultado', payload: JSON.stringify({
        grupo: car ? car.name : event.code, id: event.code,
        tempo_segundos: Number(event.time.toFixed(3)), tempo_ms: Math.round(event.time * 1000),
        tempo_pitstop_segundos: event.pit === null ? null : Number(event.pit.toFixed(3)),
        pitstop_concluido: event.pit !== null }) };
}
return [m, event ? { topic: 'corrida/evento', payload: JSON.stringify(event) } : null, res];
