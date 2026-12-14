// =====================================================================
//  INTERPRETA SENSORES E GRUPO  (lógica nova do grupo da manhã)
//   corrida/checkpoint/1  "DETECTADO"      = LARGADA
//   corrida/checkpoint/2  "DETECTADO"      = carro ENTROU no pitstop
//   corrida/checkpoint/2  "NAO DETECTADO"  = carro SAIU do pitstop
//   corrida/checkpoint/3  "DETECTADO"      = CHEGADA
//   corrida/grupo_atual   "Grupo 1" / "1" / "BMZ" = carro que vai correr
// =====================================================================
let txt = msg.payload;
if (Buffer.isBuffer(txt)) txt = txt.toString();
txt = String(txt === undefined || txt === null ? '' : txt).trim().toUpperCase();
const topic = String(msg.topic || '');

// ---------- troca de grupo / carro ----------
if (topic === 'corrida/grupo_atual') {
    const raw = String(msg.payload || '').trim();
    if (!raw) return null;
    const cars = flow.get('CARS') || [];
    const low = raw.toLowerCase();
    let car = cars.find(function (c) {
        return String(c.code).toLowerCase() === low || String(c.name).toLowerCase() === low || String(c.tag).toLowerCase() === low;
    });
    if (!car) {                                     // "Grupo 5" -> carro de ID 5
        const n = raw.match(/(\d+)\s*$/);
        if (n) car = cars.find(function (c) { return String(c.code) === String(parseInt(n[1], 10)); });
    }
    if (!car) {
        node.warn('Grupo não encontrado no Cadastro de carros: ' + raw);
        node.status({ fill: 'yellow', shape: 'ring', text: 'grupo desconhecido: ' + raw });
        return null;
    }
    node.status({ fill: 'blue', shape: 'dot', text: 'na pista: ' + car.name });
    return { topic: 'car', payload: String(car.code) };
}

// ---------- checkpoints ----------
const m = topic.match(/checkpoint\/(\d+)/);
if (!m) return null;
const sensor = parseInt(m[1], 10);
const detectado = txt === 'DETECTADO' || txt === 'PASSOU';
const livre = txt === 'NAO DETECTADO' || txt === 'NÃO DETECTADO';
if (!detectado && !livre) return null;

// só repassa quando o valor do sensor MUDA (o sensor pode repetir a mesma leitura)
const last = context.get('last') || {};
const valor = detectado ? 'D' : 'N';
const mudou = last[sensor] !== valor;
last[sensor] = valor;
context.set('last', last);

const nomes = { 1: 'LARGADA', 2: 'PIT', 3: 'CHEGADA' };
node.status({ fill: detectado ? 'red' : 'green', shape: 'dot', text: (nomes[sensor] || 'CP' + sensor) + ': ' + txt });

if (sensor === 2) {
    if (!mudou) return null;
    return { topic: 'passagem', payload: { sensor: 2, pit: detectado ? 'in' : 'out' } };
}
if (!detectado) return null;
return { topic: 'passagem', payload: { sensor: sensor } };
