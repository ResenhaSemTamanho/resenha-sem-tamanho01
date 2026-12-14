# Rede e endereçamento IP

Todos os equipamentos ficam na mesma rede Wi-Fi local (faixa `192.168.0.x`). Os ESP32 só conectam em redes de **2,4 GHz**.

## Endereços

| Equipamento | IP | Porta | Uso |
|---|---|---|---|
| Raspberry Pi 3 (central) | `192.168.0.102` | 1880 | Node-RED (editor e dashboard em `/f2`) |
| Raspberry Pi 3 (central) | `192.168.0.102` | 1883 | Broker MQTT (Mosquitto) |
| Raspberry do volante | `192.168.0.101` | 1883 | Broker MQTT do volante (`dados_volante`) |
| Celular 1: câmera da largada | `192.168.0.116` | 8080 | IP Webcam (`/video`) |
| Celular 2: câmera do pitstop | `192.168.0.163` | 8080 | IP Webcam (`/video`) |
| Celular 3: câmera da chegada | `192.168.0.112` | 8080 | IP Webcam (`/video`) |
| Sensores (ESP32) | DHCP | — | Publicam no broker `192.168.0.102:1883` |

> Até dezembro, a Raspberry usava o IP `192.168.0.221`. Ao trocar de rede, foi preciso atualizar o IP do broker no código dos sensores.

## Endereços úteis

| Endereço | O que é |
|---|---|
| `http://192.168.0.102:1880` | Editor do Node-RED |
| `http://192.168.0.102:1880/f2` | Dashboard da transmissão |
| `http://192.168.0.1XX:8080/video` | Vídeo de cada celular |

## Comandos úteis na Raspberry

```bash
hostname -I                              # descobre o IP da Raspberry
sudo systemctl status mosquitto          # confere se o broker está rodando
sudo ss -ltnp | grep 1883                # 0.0.0.0:1883 = aceita conexões de outros aparelhos
mosquitto_sub -v -t '#'                  # mostra todas as mensagens MQTT
```

## Configuração do Mosquitto

O Mosquitto 2.x só aceita conexões do próprio aparelho, a não ser que seja liberado:

```bash
printf "listener 1883\nallow_anonymous true\n" | sudo tee /etc/mosquitto/conf.d/rede.conf
sudo systemctl restart mosquitto
```
