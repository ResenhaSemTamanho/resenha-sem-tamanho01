// Recebe comandos da tela (WebSocket) e do MQTT (corrida/cmd/<comando>)
const OK = ['reset', 'flag', 'cam', 'clear', 'car'];
let t = String(msg.topic || '');

if (t.indexOf('corrida/cmd/') === 0) {           // veio do MQTT
    const cmd = t.slice(12);
    if (OK.indexOf(cmd) < 0) return null;
    let v = msg.payload;
    if (Buffer.isBuffer(v)) v = v.toString();
    return { topic: cmd, payload: v };
}

let d = msg.payload;                              // veio da tela
if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return null; } }
if (!d || typeof d !== 'object') return null;
if (d.type === 'hello') return { topic: 'sync', _session: msg._session };
if (d.type === 'cmd' && OK.indexOf(d.cmd) >= 0) return { topic: d.cmd, payload: d.value };
return null;
