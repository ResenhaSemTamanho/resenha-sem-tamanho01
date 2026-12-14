# Registro de Progresso — Projeto Integrador

- **Equipe:** Equipe Resenha_Sem_Tamanho
- **Integrantes:** Arthur Matos, Any Raquel, José Kadson, Ana Júlia, Luiz Philipi, Cauã Mateus
- **Turma:** MECA3V
- **Professor técnico:** Felipe Lins

> Este arquivo deve registrar, de forma objetiva, o andamento semanal do projeto. A equipe não deve apagar registros anteriores. Caso o planejamento mude, a alteração deve ser descrita e justificada.

---

## Semana 1 — 16/09/2026 a 22/09/2026

### Planejamento

- Definir a arquitetura geral da pista e o posicionamento dos 3 checkpoints de medição.
- Configurar a rede local para atribuição de IPs únicos a cada um dos 3 celulares.
- Instalar e configurar o ambiente Node-RED na placa Raspberry Pi 3 Model.
- Criar a estrutura inicial do repositório de documentação do projeto.

### Concluído

- Arquitetura do sistema de monitoramento da pista definida.
- Servidor Node-RED instalado e em execução na Raspberry Pi 3 Model.
- Repositório organizado com a documentação base (README.md, PLANEJAMENTO.md e PROGRESSO.md).

### Não concluído

- Validação da velocidade de resposta na transmissão do evento entre o celular e o Node-RED.
- Roteamento e reserva de endereços IP estáticos concluídos para as 3 câmeras dos celulares.

### Decisões técnicas da semana

- Definida a Raspberry Pi 3 Model como centralizadora do sistema de checkpoints via Node-RED.
- Estabelecido que cada checkpoint usará um celular fixado na pista com IP individual via servidor de câmera IP/webhook.

### Testes realizados

- Nenhum registro nesta semana.

### Próximas ações

- Criar os fluxos no Node-RED para receber o sinal quando o carro passar por cada câmera.
- Projetar a estrutura física dos suportes dos celulares ao longo do percurso da pista.
- Realizar o primeiro teste de gatilho de passagem em bancada.

---

## Semana 2 — 23/09/2026 a 29/09/2026

### Planejado

- Iniciar a parte de código responsável pela leitura da passagem dos carros.
- Aguardar a chegada dos sensores.

### Concluído

- Nome da equipe definido.
- Código de leitura da passagem dos carros iniciado.

### Não concluído

- Chegada dos sensores definitivos.

### Problemas ou impedimentos

- Atraso na entrega dos sensores.

### Decisões técnicas da semana

- Semana dedicada à espera dos sensores, adiantando apenas a parte de código.

### Testes realizados

| Teste | Resultado |
|---|---|
| Nenhum (sem sensores disponíveis) | — |

### Próximas ações

- Montar uma forma de testar o código sem os sensores definitivos.

---

## Semana 3 — 30/09/2026 a 06/10/2026

### Planejado

- Testar o fluxo de leitura sem os sensores definitivos.

### Concluído

- Testes realizados com números aleatórios gerados a cada 5 segundos, simulando os valores do sensor.

### Não concluído

- Chegada dos sensores definitivos.
- Estabilização da leitura com o carrinho passando.

### Problemas ou impedimentos

- Sensores definitivos ainda não chegaram.
- Leitura com sensor provisório ainda instável com o carrinho.

### Decisões técnicas da semana

- Usar valores simulados (aleatórios, a cada 5 segundos) para validar o fluxo enquanto os sensores não chegam.

### Testes realizados

| Teste | Resultado |
|---|---|
| Valores aleatórios simulando o sensor, a cada 5 segundos | Fluxo funcionou com os dados simulados |
| Leitura com sensor provisório | Valor lido corretamente, mas instável com o carrinho |

### Próximas ações

- Estabilizar a leitura do sensor com o carrinho passando.
- Validar o resultado na semana seguinte.

---

## Semana 4 — 07/10/2026 a 13/10/2026

### Planejado

- Realizar reuniões de alinhamento da equipe.
- Cobrar a entrega dos sensores de proximidade.
- Organizar o planejamento do projeto.
- Iniciar a configuração do dashboard com os sensores.

### Concluído

- Reuniões de alinhamento realizadas.
- Cobrança aos responsáveis pelos sensores e pelo planejamento.

### Não concluído

- Chegada dos sensores de proximidade definitivos.
- Estabilização da leitura com o carrinho passando.

### Problemas ou impedimentos

- Sensores definitivos ainda dependem de entrega.

### Decisões técnicas da semana

- Detecção de passagem feita por sensores de proximidade; as 3 câmeras IP permanecem no projeto.

### Testes realizados

| Teste | Resultado |
|---|---|
| Nenhum teste novo registrado na semana | — |

### Próximas ações

- Finalizar as configurações do dashboard com os sensores.
- Preparar a demonstração da AP1.

---

## Semana 5 — 14/10/2026 a 16/10/2026

### Planejado

- Preparar a demonstração mínima do sistema de checkpoints para a Avaliação de Progresso 1.
- Revisar a documentação do repositório.
- Comparar o cronograma planejado com o desenvolvimento realizado
- Finalizar as configurações do dashboard com os sensores.

### Concluído

- Configurações do dashboard com os sensores finalizadas.
- Reuniões de alinhamento e cobrança das pendências da equipe.

### Não concluído

- Sensores definitivos e estabilização da leitura.

### Problemas ou impedimentos

- Sensores definitivos e estabilização da leitura ainda pendentes.

### Decisões técnicas da semana

- Manter a detecção por sensores de proximidade com as 3 câmeras IP no projeto.

### Demonstração preparada para a AP1

- Dashboard no Node-RED rodando na Raspberry Pi 3, com o vídeo dos 3 celulares (IP Webcam) e troca de câmera.

### Situação geral na AP1

**Entregas concluídas**

- Raspberry Pi 3 com Node-RED; câmeras dos celulares na rede; dashboard com as câmeras.

**Entregas parcialmente concluídas**

- Leitura do sensor (funcionando com sensor provisório, mas instável).

**Entregas não concluídas**

- Sensores definitivos; montagem da pista.

### Principais alterações em relação ao planejamento original

- Alteração do escopo principal: transição do desenvolvimento do veículo para o projeto da pista e sistema de monitoramento/checkpoints via câmeras IP e Raspberry Pi 3.

### Justificativas

- Reorganização do foco da equipe para viabilizar o sistema de detecção e cronometragem oficial da pista.

---

## Semana 6 — 17/10/2026 a 23/10/2026

### Planejado

- Apresentar o dashboard ao professor.

### Concluído

- Explicação completa do sistema (fluxo do Node-RED e página HTML) preparada para a apresentação ao professor.

### Não concluído

- Integração com os sensores definitivos.

### Problemas ou impedimentos

- Node-RED inalcançável pela rede (endereço da Raspberry diferente do esperado).

### Decisões técnicas da semana

- Dashboard próprio em HTML no lugar do Dashboard padrão do Node-RED, para ter um visual de transmissão.

### Testes realizados

| Teste | Resultado |
|---|---|
| Câmeras dos celulares no dashboard | Funcionando |

### Próximas ações

- Preparar o fluxo para receber os sensores por MQTT.

---

## Semana 9 — 07/11/2026 a 13/11/2026

### Planejado

- Adaptar o sistema para prova de tempo (um carro por vez).
- Preparar a comunicação dos sensores por MQTT.

### Concluído

- Dashboard refeito no estilo das transmissões de F1 (classificação, melhor tempo, setores, delta).
- Fluxo do Node-RED com entrada MQTT para os sensores e cadastro dos carros por código.
- Broker MQTT (Mosquitto) configurado na Raspberry Pi.
- Sensor recebido: ESP32-C3 com sensor de distância VL53L0X e bateria.

### Não concluído

- Sensor conectado à mesma rede Wi-Fi da Raspberry.

### Problemas ou impedimentos

- Sensor configurado em outra rede Wi-Fi.

### Decisões técnicas da semana

- Comunicação dos sensores por MQTT (porta 1883), com um tópico por sensor.

### Testes realizados

| Teste | Resultado |
|---|---|
| Fluxo completo com sensores simulados por MQTT | Funcionando |

### Próximas ações

- Colocar sensor e Raspberry na mesma rede e testar a leitura real.

---

## Semana 10 — 14/11/2026 a 20/11/2026

### Planejado

- Testar o sensor real com a câmera no dashboard.

### Concluído

- Sensor publicando a distância no Node-RED (tópico distancia).
- Câmera do celular aparecendo no dashboard.
- Detecção da passagem pela queda da distância.

### Não concluído

- Identificação automática do carro (o sensor só mede distância).

### Problemas ou impedimentos

- A câmera não aparecia na tela; corrigido na página.
- O sensor manda só 1 leitura por segundo.

### Decisões técnicas da semana

- Carro na pista escolhido no painel da tela enquanto não há identificação automática.

### Testes realizados

| Teste | Resultado |
|---|---|
| Câmera no dashboard | Funcionando após correção |
| Sensor de distância | Detecção funcionando |

### Próximas ações

- Cadastrar os carros reais e estabilizar a detecção.

---

## Semana 12 — 28/11/2026 a 04/12/2026

### Planejado

- Estabilizar a detecção do sensor e cadastrar os carros.

### Concluído

- Cadastro dos 13 carros (BMZ, VC, MC, AK, NEXUS, SLU, RPM, RST, GPS, IFPAR, TUNI, V32, PPL).
- Detecção com limite fixo de distância e destrave automático.

### Não concluído

- Nada pendente nesta semana.

### Problemas ou impedimentos

- Sensor travava em "carro detectado" quando a leitura da pista vazia mudava.

### Decisões técnicas da semana

- Limite fixo de distância no lugar da calibração automática.

### Testes realizados

| Teste | Resultado |
|---|---|
| Voltas com o sensor real | Funcionando |

### Próximas ações

- Integrar os três checkpoints.

---

## Semana 13 — 05/12/2026 a 11/12/2026

### Planejado

- Integrar os três checkpoints e a lógica do outro grupo.

### Concluído

- Raspberry em nova rede (IP 192.168.0.102), com Mosquitto reinstalado.
- Três checkpoints por MQTT: largada (corrida/checkpoint/1), pitstop (/2) e chegada (/3).
- Tempo de pitstop: entrada e saída do box.
- Mesma lógica de DETECTADO / NAO DETECTADO usada pelo grupo da manhã.
- Identificação automática do carro pelo volante (car_id) e por corrida/grupo_atual.
- Resultado publicado em corrida/resultado para os outros grupos.

### Não concluído

- Nada pendente nesta semana.

### Problemas ou impedimentos

- Fluxos parados por nós de dashboard antigos ausentes; removidos.
- Dashboard em branco por conflito de WebSocket com versões antigas; endereço trocado para /ws/prova.

### Decisões técnicas da semana

- Checkpoint 2 usado como pitstop; pitstop opcional.

### Testes realizados

| Teste | Resultado |
|---|---|
| Largada com o sensor real | Funcionando |
| Largada, pitstop e chegada com mensagens simuladas | Funcionando |
| Leitura do car_id do volante | Funcionando |

### Próximas ações

- Finalizar a transmissão e a documentação.

---

## Semana 14 — 12/12/2026 a 18/12/2026 (semana de entrega)

### Planejado

- Finalizar a transmissão (som e ajustes do dashboard).
- Atualizar o repositório com o código e a documentação.
- Montar a estrutura final da pista e fixar sensores e celulares.
- Ensaiar a prova completa e entregar o projeto em 18/12/2026.

### Concluído

- Música de fundo e som de motor nas trocas de câmera (gerados com ElevenLabs).
- Repositório atualizado com o fluxo do Node-RED, código, versões, rede, testes, planejamento e README.

### Não concluído

- Pendentes até 18/12: montagem final da pista, fixação dos sensores e celulares e ensaio geral.

### Problemas ou impedimentos

- O navegador só toca som depois do primeiro clique na página.

### Decisões técnicas da semana

- Áudios guardados dentro do próprio fluxo do Node-RED, sem depender de arquivos externos.

### Testes realizados

| Teste | Resultado |
|---|---|
| Som no navegador e no OBS | Funcionando |

### Próximas ações

- 15/12 e 16/12: montagem da pista e fixação dos sensores e celulares.
- 17/12: ensaio geral com os 3 checkpoints, câmeras, volante e transmissão no OBS.
- 18/12: entrega final do projeto.

---

## Modelo para semanas posteriores

Copiar o bloco abaixo sempre que uma nova semana for iniciada.

```markdown
# Semana X — DD/MM/AAAA a DD/MM/AAAA

## Planejado

- ...

## Concluído

- ...

## Não concluído

- ...

## Problemas ou impedimentos

- ...

## Decisões técnicas da semana

- ...

## Testes realizados

| Teste | Resultado |
|---|---|
| ... | ... |

## Próximas ações

- ...
```
