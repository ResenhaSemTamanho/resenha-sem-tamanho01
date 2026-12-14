// =====================================================================
//  VOLANTE -> CARRO NA PISTA
//  Lê o tópico "dados_volante" do Raspberry do volante e, quando o ID
//  do carro MUDA, troca o carro na pista do dashboard.
//  Só lê: nunca publica nada no broker do volante.
// =====================================================================
let p = msg.payload;
if (Buffer.isBuffer(p)) p = p.toString();
if (typeof p === 'string') { try { p = JSON.parse(p); } catch (e) { p = p.trim(); } }

// procura o ID do carro na mensagem (aceita vários nomes de campo)
let id = null;
if (p && typeof p === 'object') {
    const campos = ['car_id', 'id', 'ID', 'Id', 'id_carro', 'idCarro', 'carro', 'car', 'carrinho', 'grupo', 'ip', 'code'];
    for (const k of campos) { if (p[k] !== undefined && p[k] !== null && p[k] !== '') { id = p[k]; break; } }
    if (id && typeof id === 'object') id = id.id || id.ID || null;
} else if (p !== undefined && p !== null && String(p) !== '') {
    id = p;
}
if (id === null) {
    node.status({ fill: 'yellow', shape: 'ring', text: 'sem ID na mensagem: ' + JSON.stringify(p).slice(0, 60) });
    return null;
}

// acha o carro no Cadastro (por ID, nome, sigla ou "Grupo N")
const cars = flow.get('CARS') || [];
const raw = String(id).trim(), low = raw.toLowerCase();
let car = cars.find(function (c) {
    return String(c.code).toLowerCase() === low || String(c.name).toLowerCase() === low || String(c.tag).toLowerCase() === low;
});
if (!car) {
    const n = raw.match(/(\d+)\s*$/);
    if (n) car = cars.find(function (c) { return String(c.code) === String(parseInt(n[1], 10)); });
}
if (!car) {
    node.status({ fill: 'yellow', shape: 'ring', text: 'ID ' + raw + ' não está no Cadastro de carros' });
    return null;
}

// só avisa o dashboard quando o carro MUDA (o volante manda dados o tempo todo)
if (context.get('ultimo') === car.code) return null;
context.set('ultimo', car.code);
node.status({ fill: 'blue', shape: 'dot', text: 'volante: ' + car.name });
return { topic: 'car', payload: String(car.code) };
