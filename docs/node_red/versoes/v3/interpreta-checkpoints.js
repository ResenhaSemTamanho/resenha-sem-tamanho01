// =====================================================================
//  INTERPRETA CHECKPOINTS
//  Cada sensor publica no seu tópico:
//     corrida/checkpoint/1  = LARGADA
//     corrida/checkpoint/2  = MEIO
//     corrida/checkpoint/3  = CHEGADA
//  Aceita qualquer mensagem do sensor:
//   - texto/evento (ex.: "1", "passou", {"evento":...}) = carro passou
//   - número grande (distância em mm) = carro passou quando fica abaixo de LIMITE
//   - JSON com "id", "car" ou "ip" = já diz qual carro é
// =====================================================================
const LIMITE   = 200;   // mm: se o sensor mandar distância, abaixo disso = carro
const INTERVALO = 1500; // ms: ignora leituras repetidas do mesmo sensor

const m = String(msg.topic || '').match(/(\d+)\s*$/);
const sensor = m ? parseInt(m[1], 10) : 0;
if (!sensor) { node.warn('Tópico sem número de checkpoint: ' + msg.topic); return null; }

let p = msg.payload;
if (Buffer.isBuffer(p)) p = p.toString();
if (typeof p === 'string') { try { p = JSON.parse(p.trim()); } catch (e) { p = p.trim(); } }

let code = null, mm = null;
if (p && typeof p === 'object') {
    code = p.id || p.car || p.carro || p.ip || p.code || null;
    const d = p.distancia !== undefined ? p.distancia : p.distance;
    if (d !== undefined) mm = parseFloat(d);
} else if (typeof p === 'number' || /^\d+(\.\d+)?$/.test(String(p))) {
    const v = parseFloat(p);
    if (v > 30) mm = v;            // número grande = distância em mm
}

const now = Date.now();
const st = context.get('st') || {};
const s = st[sensor] || (st[sensor] = { last: 0, perto: false, desde: 0, txt: '-' });
let passou = false;

if (mm !== null) {                 // modo distância
    const perto = mm > 0 && mm < LIMITE;
    if (perto && !s.perto) { passou = true; s.desde = now; }
    if (perto && s.perto && now - s.desde > 2000) s.perto = false;   // destrava sozinho
    else s.perto = perto;
    s.txt = (perto ? 'CARRO ' : '') + mm + 'mm';
} else {                           // modo evento: qualquer mensagem = passou
    passou = true;
    s.txt = 'passou';
}
if (passou && now - s.last < INTERVALO) passou = false;
if (passou) s.last = now;
context.set('st', st);

const nomes = { 1: 'LARG', 2: 'MEIO', 3: 'CHEG' };
node.status({
    fill: passou ? 'red' : 'green', shape: 'dot',
    text: Object.keys(st).sort().map(function (k) { return (nomes[k] || 'CP' + k) + ': ' + st[k].txt; }).join(' | ')
});

if (!passou) return null;
return { topic: 'passagem', payload: { sensor: sensor, code: code !== null ? String(code) : null } };
