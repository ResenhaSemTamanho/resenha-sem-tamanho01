# Tópicos MQTT

Broker: Mosquitto no Raspberry do dashboard, porta **1883**, sem senha.

## Entradas (o Node-RED escuta)

| Tópico | Quem publica | Mensagem | Significado |
|---|---|---|---|
| `corrida/checkpoint/1` | sensor da largada | `DETECTADO` / `NAO DETECTADO` | `DETECTADO` inicia o cronômetro |
| `corrida/checkpoint/2` | sensor do pitstop | `DETECTADO` / `NAO DETECTADO` | entrada e saída do box |
| `corrida/checkpoint/3` | sensor da chegada | `DETECTADO` / `NAO DETECTADO` | `DETECTADO` fecha o tempo |
| `corrida/grupo_atual` | outro grupo | `Grupo 5`, `5`, `NEXUS` ou `NXS` | define o carro que vai correr |
| `dados_volante` (broker do volante) | Raspberry do volante | `{"car_id":1,"volante":0.02,"acelerador":1}` | o `car_id` define o carro na pista |
| `corrida/cmd/flag` | qualquer um | `green`, `yellow`, `red` ou `finish` | bandeira na tela |
| `corrida/cmd/cam` | qualquer um | `1`, `2` ou `3` | troca a câmera |
| `corrida/cmd/car` | qualquer um | ID do carro | troca o carro na pista |
| `corrida/cmd/clear` | qualquer um | qualquer texto | cancela a corrida atual |
| `corrida/cmd/reset` | qualquer um | qualquer texto | zera a classificação |

## Saídas (o Node-RED publica)

| Tópico | Mensagem |
|---|---|
| `corrida/resultado` (retido, QoS 1) | `{"grupo":"BMZ","id":"1","tempo_segundos":3.498,"tempo_ms":3498,"tempo_pitstop_segundos":1.397,"pitstop_concluido":true}` |
| `corrida/evento` | evento completo de cada corrida (tempo, setores, delta, posição) |

## Testes pelo terminal

```bash
mosquitto_pub -h IP_DO_RASPBERRY -t corrida/grupo_atual  -m "Grupo 1"
mosquitto_pub -h IP_DO_RASPBERRY -t corrida/checkpoint/1 -m DETECTADO
mosquitto_pub -h IP_DO_RASPBERRY -t corrida/checkpoint/2 -m DETECTADO
mosquitto_pub -h IP_DO_RASPBERRY -t corrida/checkpoint/2 -m "NAO DETECTADO"
mosquitto_pub -h IP_DO_RASPBERRY -t corrida/checkpoint/3 -m DETECTADO
mosquitto_sub -h IP_DO_RASPBERRY -t 'corrida/#' -v      # ver tudo o que passa
```
