// =====================================================================
//  INTERPRETA SENSORES E GRUPO  (mesma lógica do grupo da manhã)
//   corrida/checkpoint/1  "DETECTADO" = LARGADA
//   corrida/checkpoint/2  "DETECTADO" = MEIO (opcional)
//   corrida/checkpoint/3  "DETECTADO" = CHEGADA
//   corrida/grupo_atual   "Grupo 1" / "1" / "BMZ" = carro que vai correr
//   Qualquer outra mensagem (ex.: "NAO DETECTADO") é ignorada.
// =====================================================================
const INTERVALO = 1500; // ms: ignora DETECTADO repetido do mesmo sensor

let txt = msg.payload;
if (Buffer.isBuffer(txt)) txt = txt.toString();
txt = String(txt === undefined || txt === null ? '' : txt).trim();
const topic = String(msg.topic || '');

// ---------- troca de grupo / carro ----------
if (topic === 'corrida/grupo_atual') {
    if (!txt) return null;
    const cars = flow.get('CARS') || [];
    const low = txt.toLowerCase();
    let car = cars.find(function (c) {
        return String(c.code).toLowerCase() === low || String(c.name).toLowerCase() === low || String(c.tag).toLowerCase() === low;
    });
    if (!car) {                                     // "Grupo 5" -> carro de código 5
        const n = txt.match(/(\d+)\s*$/);
        if (n) car = cars.find(function (c) { return String(c.code) === String(parseInt(n[1], 10)); });
    }
    if (!car) {
        node.warn('Grupo não encontrado no Cadastro de carros: ' + txt);
        node.status({ fill: 'yellow', shape: 'ring', text: 'grupo desconhecido: ' + txt });
        return null;
    }
    node.status({ fill: 'blue', shape: 'dot', text: 'na pista: ' + car.name });
    return { topic: 'car', payload: String(car.code) };
}

// ---------- checkpoints ----------
const m = topic.match(/checkpoint\/(\d+)/);
if (!m) return null;
const sensor = parseInt(m[1], 10);
const ok = /^(DETECTADO|PASSOU)$/i.test(txt);      // "NAO DETECTADO" não passa aqui
if (!ok) return null;

const now = Date.now();
const last = context.get('last') || {};
if (now - (last[sensor] || 0) < INTERVALO) return null;
last[sensor] = now;
context.set('last', last);

const nomes = { 1: 'LARGADA', 2: 'MEIO', 3: 'CHEGADA' };
node.status({ fill: 'red', shape: 'dot', text: (nomes[sensor] || 'CP' + sensor) + ' DETECTADO' });
return { topic: 'passagem', payload: { sensor: sensor, code: null } };
