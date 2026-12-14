// Entrega os MP3 (guardados em base64 no 'On Start' do nó) para a página.
const sons = context.get('sons') || {};
const arq = msg.req.params.arq;
if (!sons[arq]) { msg.statusCode = 404; msg.payload = 'som não encontrado'; return msg; }
msg.payload = Buffer.from(sons[arq], 'base64');
msg.headers = { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'max-age=86400' };
return msg;