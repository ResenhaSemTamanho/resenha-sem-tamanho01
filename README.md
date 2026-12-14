# Projeto Integrador: Pista e Sistema de Checkpoints

## Equipe: Resenha sem Tamanho

- **Turma:** MECA3V
- **Professor técnico:** Felipe Lins

### Integrantes e áreas de atuação

| Integrante | Área principal | Responsabilidades |
|---|---|---|
| **Luiz Philipi** | Dashboard e Transmissão | Dashboard no estilo F1, integração das câmeras na tela, áudio e captura no OBS |
| **Cauã Mateus** | Software e Automação | Fluxo no Node-RED, lógica dos checkpoints e comunicação MQTT |
| **José Kadson** | Visão, Câmeras e Pista | Configuração dos 3 celulares, transmissão do vídeo, ajuste de ângulos e montagem física da pista |
| **Arthur Matos** | Hardware Central, Rede e Pista | Configuração da Raspberry Pi 3, roteamento, IPs únicos e montagem física da pista |
| **Any Raquel** | Hardware Central, Rede e Pista | Configuração da Raspberry Pi 3, roteamento, IPs únicos e montagem física da pista |
| **Ana Júlia** | Projeto e Documentação | Arquitetura do sistema, diagramas de rede, organização e relatórios |

> As áreas acima indicam a responsabilidade principal de cada integrante, mas o trabalho foi compartilhado pela equipe.

---

## 1. Objetivo do projeto

Desenvolver a infraestrutura física da pista e um **Sistema de Checkpoints** automático para cronometrar os carrinhos durante a competição e **transmitir a prova ao vivo**, com uma tela no estilo das transmissões de **Fórmula 1**.

O sistema usa **3 sensores de proximidade** (largada, pitstop e chegada) que enviam a passagem do carro por **MQTT**, e **3 celulares** como câmeras IP, cada um com um IP único na rede local. A central é uma **Raspberry Pi 3** com **Node-RED**, que cronometra a prova, troca as câmeras automaticamente e mostra tudo num dashboard capturado pelo **OBS**.

![Dashboard com o carro no pitstop](docs/imagens/dashboard-pitstop.jpg)

---

## 2. Conceito da solução

- **Placa central:** Raspberry Pi 3, servidor local de automação e processamento.
- **Software central:** Node-RED, com toda a lógica da prova, o servidor da página do dashboard e a comunicação em tempo real (WebSocket).
- **Broker MQTT:** Mosquitto, rodando na Raspberry Pi (porta 1883).
- **Sensores de passagem (checkpoints):** ESP32 com sensor de distância a laser VL53L0X, publicando `DETECTADO` ou `NAO DETECTADO` por MQTT.
- **Câmeras:** 3 celulares com o app **IP Webcam**, transmitindo vídeo (MJPEG) pela rede Wi-Fi.
- **Estrutura da pista:** 3 pontos fixos de medição: **Checkpoint 1 (largada)**, **Checkpoint 2 (pitstop)** e **Checkpoint 3 (chegada)**.
- **Volante:** outra Raspberry Pi publica o `car_id` do carro pilotado, e o dashboard identifica o carro sozinho.
- **Transmissão:** dashboard em 1920×1080 no navegador, capturado pelo OBS, com música de fundo e som de motor nas trocas de câmera.

---

## 3. Arquitetura geral

```mermaid
flowchart LR
    subgraph Pista
        S1[Checkpoint 1<br/>Largada]
        S2[Checkpoint 2<br/>Pitstop]
        S3[Checkpoint 3<br/>Chegada]
    end
    subgraph RPV[Raspberry do volante]
        V[Volante<br/>dados_volante]
    end
    subgraph RPI[Raspberry Pi 3 - central]
        M[(Mosquitto<br/>MQTT :1883)]
        NR[Node-RED :1880]
    end
    CAM[3 celulares<br/>IP Webcam]
    TELA[Dashboard F1<br/>navegador + OBS]

    S1 & S2 & S3 -- corrida/checkpoint/N --> M
    M --> NR
    V -- car_id --> NR
    NR -- WebSocket /ws/prova --> TELA
    CAM -- vídeo :8080/video --> TELA
    NR -- corrida/resultado --> M
```

### Subsistemas

| Subsistema | Descrição |
|---|---|
| **Infraestrutura física** | Estrutura da pista, marcações do circuito e suportes fixos para os 3 celulares e os sensores |
| **Hardware central** | Raspberry Pi 3 como nó central de processamento e comunicação |
| **Sensores e checkpoints** | ESP32 + VL53L0X detectando a passagem do carro e publicando por MQTT |
| **Câmeras** | 3 celulares com IP fixo transmitindo vídeo pelo IP Webcam |
| **Software (Node-RED)** | Recebe os sensores, valida os checkpoints, cronometra, monta a classificação e serve o dashboard |
| **Rede local** | Roteador Wi-Fi com IPs fixos para a Raspberry, os sensores e os celulares |

### Como a prova funciona

| Checkpoint | Tópico MQTT | Mensagem | O que acontece |
|---|---|---|---|
| 1, largada | `corrida/checkpoint/1` | `DETECTADO` | Cronômetro começa e a tela vai para a câmera 1 |
| 2, pitstop | `corrida/checkpoint/2` | `DETECTADO` | Carro entra no box: fecha o setor S1, conta o tempo de pit e vai para a câmera 2 |
| 2, pitstop | `corrida/checkpoint/2` | `NAO DETECTADO` | Carro sai do box |
| 3, chegada | `corrida/checkpoint/3` | `DETECTADO` | Tempo final, cartão de resultado e câmera 3 |

Só um carro corre por vez. O pitstop é opcional: sem ele, o tempo vale, só não aparecem os setores.

---

## 4. Estado atual do desenvolvimento

### Concluído
- [x] Definição da arquitetura da pista e posicionamento dos 3 checkpoints
- [x] Instalação do sistema operacional e do Node-RED na Raspberry Pi 3
- [x] Teste de fluxo Node-RED com dados simulados
- [x] Configuração do roteador e IPs fixos para os 3 celulares
- [x] Configuração do app de câmera (IP Webcam) nos celulares
- [x] Broker MQTT (Mosquitto) instalado na Raspberry Pi
- [x] Recepção dos 3 sensores por MQTT no Node-RED (largada, pitstop e chegada)
- [x] Cronômetro com tempo de pitstop e setores S1 e S2
- [x] Dashboard no estilo F1: classificação, melhor tempo, delta, cartão de resultado
- [x] Troca automática de câmera pelos checkpoints
- [x] Identificação automática do carro pelo volante (`car_id`)
- [x] Publicação do resultado em MQTT (`corrida/resultado`) para os outros grupos
- [x] Música de fundo e som de motor nas trocas de câmera

### Até a entrega (18/12/2026)
- [ ] Montagem final da estrutura da pista e fixação dos suportes de celular e sensores (até 16/12)
- [ ] Ensaio geral da prova com a transmissão completa (17/12)
- [ ] Entrega final (18/12)

---

## 5. Planejamento

O cronograma da equipe está em [Planejamento semanal](Planejamento%20semanal.md), e o registro semanal de atividades em [Progresso.md](Progresso.md).

---

## 6. Documentação técnica

```
docs/
├── arquitetura/
│   └── mqtt.md                   ← todos os tópicos e formatos de mensagem
├── rede_e_ips/
│   └── README.md                 ← tabela de IPs, portas e configuração do Mosquitto
├── testes/
│   └── README.md                 ← registro de todos os testes e problemas resolvidos
├── node_red/
│   ├── flows.json                ← fluxo atual (é só importar no Node-RED)
│   ├── codigo/                   ← o código de cada nó, para leitura
│   │   ├── 0-cadastro-de-carros.js            lista de carros (ID, nome, sigla, cor)
│   │   ├── 1-interpreta-sensores-e-grupo.js   traduz as mensagens dos sensores
│   │   ├── 2-estado-da-prova.js               cronômetro, pitstop, setores, classificação
│   │   ├── 3-recebe-comandos.js               comandos da tela e do MQTT
│   │   ├── 4-volante-para-carro.js            lê o car_id do volante
│   │   ├── 5-arquivos-de-som.js               entrega a música e o som de motor
│   │   └── pagina-dashboard.html              a tela no estilo F1
│   ├── versoes/                  ← versões anteriores do fluxo e da página (v2 a v5)
│   └── audio/                    ← música de fundo e efeitos de motor
└── imagens/                      ← prints do dashboard
```

Documentos disponíveis:
- [Comunicação MQTT](docs/arquitetura/mqtt.md)
- [Rede e endereços IP](docs/rede_e_ips/README.md)
- [Fluxo do Node-RED (flows.json)](docs/node_red/flows.json)
- [Histórico de versões do dashboard](docs/node_red/versoes/README.md)
- [Registro de testes](docs/testes/README.md)

### Como instalar

**1. Broker MQTT na Raspberry Pi**
```bash
sudo apt update && sudo apt install -y mosquitto mosquitto-clients
printf "listener 1883\nallow_anonymous true\n" | sudo tee /etc/mosquitto/conf.d/rede.conf
sudo systemctl enable mosquitto && sudo systemctl restart mosquitto
```

**2. Node-RED:** abra `http://IP_DA_RASPBERRY:1880`, vá em **Menu → Importar**, escolha `docs/node_red/flows.json` e clique em **Implementar**.

**3. Configuração**

| O quê | Onde |
|---|---|
| IPs das câmeras | nó **Página F1 (HTML)**, bloco `var CAMS` |
| Carros (ID, nome, cor) | nó **Cadastro de carros**, aba *Ao iniciar* |
| IP da Raspberry do volante | nó **Dados do volante**, botão de lápis do servidor |
| Volume da música e do motor | nó **Página F1 (HTML)**: `VOL_MUSICA` e `VOL_VRUM` |

**4. Dashboard:** abra `http://IP_DA_RASPBERRY:1880/f2`. No OBS, adicione uma **fonte de navegador** em 1920×1080 com esse endereço.

**Teclas:**
- **C**: painel de controle.
- **F**: tela cheia.
- **1 / 2 / 3**: troca a câmera.
- **N / P**: troca o carro.
- **M**: liga e desliga a música.

![Resultado e classificação](docs/imagens/dashboard-resultado.jpg)

---

## 7. Materiais e componentes

| Item | Quantidade | Origem | Situação |
|---|---|---|---|
| Raspberry Pi 3 | 1 | Equipe | Em uso |
| Cartão microSD (Node-RED instalado) | 1 | Equipe | Em uso |
| Celulares com câmera (IP Webcam) | 3 | Equipe | Em uso |
| Sensores de proximidade (ESP32 + VL53L0X) | 3 | Equipe / outro grupo | Em uso |
| Roteador Wi-Fi | 1 | Equipe | Em uso |
| Suportes para celular na pista | 3 | Equipe | Em montagem |
| Estrutura física da pista | 1 | Equipe / Organização | Em construção |
| Fonte de alimentação da Raspberry Pi | 1 | Equipe | Em uso |

---

## 8. Comunicação do sistema

Toda a comunicação é feita por **MQTT 3.1.1 sobre TCP**, na **porta 1883**, com mensagens em **UTF-8**. A lista completa está em [docs/arquitetura/mqtt.md](docs/arquitetura/mqtt.md).

### Entradas (sensores e volante → Node-RED)

| Tópico | Mensagem |
|---|---|
| `corrida/checkpoint/1`, `/2`, `/3` | `DETECTADO` ou `NAO DETECTADO` |
| `corrida/grupo_atual` | `Grupo 5` (define o carro que vai correr) |
| `dados_volante` (Raspberry do volante) | `{"car_id": 1, "volante": 0.02, "acelerador": 1}` |

### Saída (Node-RED → organização e outros grupos)

Tópico `corrida/resultado`, mensagem retida:
```json
{
  "grupo": "BMZ",
  "id": "1",
  "tempo_segundos": 3.498,
  "tempo_ms": 3498,
  "tempo_pitstop_segundos": 1.397,
  "pitstop_concluido": true
}
```

---

## 9. Testes realizados

| Data | Teste | Resultado | Próxima ação |
|---|---|---|---|
| Semana 3 | Valores aleatórios simulando o sensor a cada 5 segundos | Fluxo funcionou com dados simulados | Testar com sensor real |
| Semana 3 | Leitura com sensor provisório | Valor lido, mas instável com o carrinho | Estabilizar a leitura |
| 18/11/2026 | Câmera do celular no dashboard + sensor de distância | Vídeo e leitura funcionando no Node-RED | Ajustar o limite de detecção |
| 11/12/2026 | 3 checkpoints por MQTT (largada, pitstop, chegada) | Tempo total e de pit calculados corretamente | Integrar o volante |
| 11/12/2026 | Identificação do carro pelo volante (`car_id`) | Dashboard troca o carro sozinho | Adicionar som |
| 14/12/2026 | Música de fundo e som de motor nas trocas de câmera | Funcionando no navegador e no OBS | Montagem final da pista |

---

## 10. Observações

- **Som no navegador:** o navegador só toca som depois do primeiro clique na página. No OBS, use "Interagir" e clique uma vez, ou marque "Controlar áudio pelo OBS".
- **IPs fixos:** se o roteador reiniciar e algum IP mudar, atualize os IPs das câmeras no nó **Página F1 (HTML)** e o IP do broker nos sensores.
- **Wi-Fi:** os ESP32 só conectam em Wi-Fi de 2,4 GHz.
- **Tecnologias:**
  - Node-RED
  - MQTT (Mosquitto)
  - Raspberry Pi 3
  - ESP32 + VL53L0X
  - IP Webcam
  - HTML, CSS e JavaScript
  - ElevenLabs (música e efeitos sonoros)
  - OBS Studio
