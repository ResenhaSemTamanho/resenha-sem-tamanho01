// =====================================================================
//  ESTADO DA PROVA (prova de tempo, um carro por vez)
// =====================================================================
// ---------------- CONFIGURAÇÃO ----------------
const NSENS    = 3;     // checkpoints: 1 = largada, 2 = meio, 3 = chegada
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
        cur: null, tries: {}, laps: {}, last: {}, best: {},
        bestSect: {}, ovSect: [], ref: null, unknown: null
    };
}
let S = flow.get('S');
if (!S || S.sig !== sig) S = fresh();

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
    const time = (now - c.t0) / 1000;
    S.tries[c.code] = (S.tries[c.code] || 0) + 1;
    if (time > MAX_LAP || !c.valid) {
        event = { type: 'invalid', code: c.code, lap: S.tries[c.code], time: time,
                  reason: time > MAX_LAP ? 'tempo acima do máximo' : 'checkpoints fora de ordem' };
        return;
    }
    // o checkpoint do meio é opcional: sem ele, a volta vale, só não tem setores
    const sect = c.sect.length === NSENS - 2 ? c.sect.slice() : [];
    if (sect.length) {
        const lastT = time - sum(sect);
        sect.push({ t: lastT, c: sectColor(NSENS - 2, lastT, c.code) });
    }
    const prevPos = posOf(ranking(), c.code);
    const ovBest = S.ref ? S.ref.time : null;
    const pb = S.best[c.code];
    const overall = ovBest === null || time < ovBest;
    const personal = pb === undefined || time < pb;
    const delta = ovBest === null ? null : time - ovBest;

    S.laps[c.code] = (S.laps[c.code] || 0) + 1;
    S.last[c.code] = time;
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
              overall: overall, personal: personal, delta: delta,
              pos: posOf(ranking(), c.code), prevPos: prevPos };
}

function passage(code, sensor) {
    code = String(code || S.onTrack || '');
    if (!byCode[code]) {
        S.unknown = { code: code, at: now };
        node.warn('Carro não cadastrado: ' + code);
        return;
    }
    if (sensor < 1 || sensor > NSENS) {
        node.warn('Sensor ' + sensor + ' ignorado: NSENS está em ' + NSENS);
        return;
    }
    if (code !== S.onTrack) { S.onTrack = code; }
    if (CAM_BY_SENSOR[sensor]) S.cam = CAM_BY_SENSOR[sensor];
    const c = S.cur;

    if (sensor === 1) {                                   // LARGADA
        if (c && c.code === code && (now - c.t0) / 1000 < MIN_LAP) return;   // leitura repetida
        S.cur = { code: code, lap: (S.tries[code] || 0) + 1, t0: now, sect: [], valid: true, delta: null };
        return;
    }
    if (!c || c.code !== code) return;                    // ninguém largou
    const elapsed = (now - c.t0) / 1000;
    if (sensor === NSENS) {                               // CHEGADA
        if (elapsed < MIN_LAP) return;
        finishLap(c);
        S.cur = null;
        return;
    }
    const idx = sensor - 2;                               // MEIO
    if (c.sect.length !== idx) { c.valid = false; return; }
    const t = elapsed - sum(c.sect);
    c.sect.push({ t: t, c: sectColor(idx, t, code) });
    if (S.ref && S.ref.splits && S.ref.splits[idx] !== undefined) c.delta = elapsed - S.ref.splits[idx];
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
    passage(p.code, sensor);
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
        tempo_segundos: Number(event.time.toFixed(3)), tempo_ms: Math.round(event.time * 1000) }) };
}
return [m, event ? { topic: 'corrida/evento', payload: JSON.stringify(event) } : null, res];
