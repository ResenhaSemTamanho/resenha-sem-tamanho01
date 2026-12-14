// =====================================================================
//  INTERPRETA SENSORES
//  Aceita dois formatos:
//   A) Sensor de distância (o que vocês têm hoje): tópico "distancia",
//      payload = distância em mm (ex.: 152). A passagem do carro é
//      detectada quando a distância CAI em relação à pista vazia.
//   B) Sensores futuros: tópico "corrida/sensor/<n>", payload {"ip":"..."}
// =====================================================================

// ---------- AJUSTES DO SENSOR DE DISTÂNCIA ----------
const REDUCAO     = 0.30; // 30%: carro passou quando a distância cai 30% abaixo da pista vazia
const SENSOR_DIST = 1;    // número desse sensor na pista (1 = largada/chegada)
// -----------------------------------------------------

if (msg.topic === 'distancia') {
    const mm = parseFloat(String(msg.payload).replace(',', '.'));
    if (!isFinite(mm) || mm <= 0) return null;

    let base  = context.get('base');            // distância média com a pista vazia
    let perto = context.get('perto') || false;  // tem carro na frente agora?

    if (base === undefined) {                   // primeira leitura: calibra
        context.set('base', mm);
        node.status({ fill: 'yellow', shape: 'ring', text: 'calibrando: ' + mm + ' mm' });
        return null;
    }

    const entra = base * (1 - REDUCAO);         // abaixo disso = carro
    const sai   = base * (1 - REDUCAO / 2);     // acima disso = pista livre de novo

    if (!perto && mm < entra) {
        context.set('perto', true);
        node.status({ fill: 'red', shape: 'dot', text: 'CARRO! ' + mm + ' mm (pista ' + Math.round(base) + ' mm)' });
        return { topic: 'passagem', payload: { sensor: SENSOR_DIST } };
    }
    if (perto && mm > sai) { perto = false; context.set('perto', false); }
    if (!perto) {                               // vai se ajustando à pista vazia
        base = base * 0.8 + mm * 0.2;
        context.set('base', base);
        node.status({ fill: 'green', shape: 'dot', text: 'pista livre: ' + mm + ' mm (média ' + Math.round(base) + ')' });
    }
    return null;
}

// ---------- Formato B: corrida/sensor/<n> ----------
let p = msg.payload;
if (Buffer.isBuffer(p)) p = p.toString();
if (typeof p === 'string') {
    const s = p.trim();
    try { p = JSON.parse(s); } catch (e) { p = { ip: s }; }
}
if (typeof p !== 'object' || p === null) p = { ip: String(p) };

let sensor = parseInt(p.sensor, 10);
if (!sensor) {
    const m = String(msg.topic || '').match(/(\d+)\s*$/);
    sensor = m ? parseInt(m[1], 10) : 0;
}
const code = p.ip || p.code || p.car || null;
if (!sensor) {
    node.warn('Mensagem de sensor sem número: ' + msg.topic + ' ' + JSON.stringify(p));
    return null;
}
return { topic: 'passagem', payload: { sensor: sensor, code: code ? String(code).trim() : null } };
