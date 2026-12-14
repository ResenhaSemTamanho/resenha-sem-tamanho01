# Histórico de versões do fluxo e do dashboard

Cada pasta guarda uma versão completa: o `flows.json` (para importar no Node-RED), a página do dashboard (`pagina-dashboard.html`) e o código de cada nó de função. A versão em uso fica em [`docs/node_red/flows.json`](../flows.json).

| Versão | Data | O que mudou |
|---|---|---|
| Inicial | 16/10/2026 | Primeiro dashboard no Node-RED, com o Dashboard clássico e depois o Dashboard 2.0. Foi trocado por uma página HTML própria por ficar simples demais. (Os arquivos dessa fase não foram guardados.) |
| Página F1 | 09/11/2026 | Página HTML própria no estilo das transmissões de F1, servida pelo Node-RED, com WebSocket. A prova passou a ser **um carro por vez** (prova de tempo), com identificação do carro por código ou IP. (Os arquivos dessa fase não foram guardados.) |
| [v2](v2/) | 18/11/2026 | Integração do **sensor de distância** (VL53L0X) pelo tópico `distancia`. A passagem é detectada pela queda da distância. Câmera do celular aparece já ao abrir a página. Seletor de carro na tela (tecla C). |
| [v3](v3/) | 11/12/2026 | **Três checkpoints** por MQTT (`corrida/checkpoint/1`, `/2`, `/3`): largada, meio e chegada. Cadastro dos 13 carros reais (BMZ, VC, MC...). |
| [v4](v4/) | 11/12/2026 | Mesma lógica do grupo da manhã: só `DETECTADO` conta. Leitura do `corrida/grupo_atual` para trocar o carro sozinho e publicação em `corrida/resultado`. |
| [v5](v5/) | 11/12/2026 | Checkpoint 2 vira **pitstop**: `DETECTADO` entra no box, `NAO DETECTADO` sai. Tempo de pit na tela, setores S1 e S2. WebSocket com endereço novo (`/ws/prova`) para não conflitar com versões antigas. |
| Atual | 14/12/2026 | Leitura do **volante** (`dados_volante`, campo `car_id`), página em `/f2`, IPs reais das câmeras, **música de fundo** e **som de motor** nas trocas de câmera. |

## v2: sensor de distância
![Dashboard na v2](v2/print-v2.jpg)

## v5: pitstop
![Dashboard na v5](v5/print-v5.jpg)

> Nos prints, a imagem da câmera é simulada (os testes foram feitos sem os celulares conectados).
