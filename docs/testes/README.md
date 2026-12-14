# Registro de testes

| Data | Teste | Resultado | Problema encontrado / solução |
|---|---|---|---|
| Semana 3 | Valores aleatórios simulando o sensor a cada 5 s | Fluxo funcionou | — |
| Semana 3 | Leitura com sensor provisório | Valor lido, mas instável | Leitura oscilava com o carrinho passando |
| 16/10/2026 | Dashboard no Node-RED com as câmeras dos celulares | Funcionou | Nós `ui_` desconhecidos ao importar. Trocado pelo Dashboard 2.0 e depois por uma página HTML própria |
| 19/10/2026 | Acesso ao Node-RED pela rede | Endereço inalcançável | Conferido o IP da Raspberry pelo roteador e por `hostname -I` |
| 13/11/2026 | Sensor ESP32-C3 + VL53L0X publicando por MQTT | Conectou | Sensor estava em outra rede Wi-Fi. Os dois foram colocados na mesma rede |
| 18/11/2026 | Câmera do celular aparecendo no dashboard | Falhou e depois funcionou | A câmera carregava, mas ficava escondida até o Node-RED responder. A página passou a mostrar a câmera 1 ao abrir |
| 18/11/2026 | Sensor de distância detectando a passagem | Funcionou | Sensor mandava 1 leitura por segundo, lento para um carro rápido. Recomendado 20 leituras por segundo |
| 01/12/2026 | Sensor travado em "CARRO" | Corrigido | A calibração automática ficou presa. Trocada por limite fixo de distância com destrave após 2 s |
| 08/12/2026 | Dashboard depois da troca de IP da Raspberry | Falhou e depois funcionou | Fluxos parados por nós `ui_group` e `ui_tab` ausentes, e Mosquitto não instalado na Raspberry nova. Nós removidos e Mosquitto instalado |
| 11/12/2026 | Três checkpoints com `DETECTADO` / `NAO DETECTADO` | Funcionou | Aviso de "código não cadastrado" ao receber `NAO DETECTADO`: passou a ser ignorado |
| 11/12/2026 | Pitstop: entrada e saída do box | Funcionou | Tempo de pit somado e mostrado na tela |
| 11/12/2026 | Dashboard em branco ("Conectando...") | Corrigido | Dois `/ws/race` no Node-RED (sobra de versões antigas). WebSocket mudou para `/ws/prova` |
| 11/12/2026 | Troca de carro pelo volante (`car_id`) | Funcionou | Faltava o fio entre "Volante -> carro" e "Estado da prova" |
| 14/12/2026 | Música de fundo e som de motor | Funcionou | O navegador só libera som depois do primeiro clique na página |

## Testes feitos em simulação

Antes de cada entrega, o fluxo foi testado num Node-RED com um broker MQTT de teste, mandando as mesmas mensagens dos sensores (`DETECTADO`, `NAO DETECTADO`, `car_id`) e conferindo:
- o tempo total e o tempo de pit calculados;
- a classificação e a diferença para o líder;
- a troca de câmera em cada checkpoint;
- a mensagem publicada em `corrida/resultado`;
- a página aberta num navegador automatizado, sem erros no console.
