# Planejamento e Cronograma — Sistema de Pista e Checkpoints

- **Equipe:** Resenha sem Tamanho
- **Turma:** MECA3V
- **Professor técnico:** Felipe Lins
- **Prazo final:** 18/12/2026

O registro do que foi feito em cada semana está em [Progresso.md](Progresso.md).

## Cronograma

| Semana | Período | Planejado | Área | Situação |
|---|---|---|---|---|
| 1 | 16/09 a 22/09 | Arquitetura da pista e dos 3 checkpoints; Node-RED na Raspberry Pi 3; repositório | Projeto, Hardware e Rede | Concluído |
| 2 | 23/09 a 29/09 | Início do código de leitura da passagem dos carros | Software | Concluído |
| 3 | 30/09 a 06/10 | Testes do fluxo com valores simulados | Software | Concluído |
| 4 | 07/10 a 13/10 | Alinhamento da equipe e início do dashboard | Equipe | Concluído |
| 5 | 14/10 a 16/10 | Demonstração da AP1: dashboard com as câmeras dos celulares | Dashboard e Câmeras | Concluído |
| 6 | 17/10 a 23/10 | Apresentação do sistema ao professor; acesso à Raspberry pela rede | Dashboard e Rede | Concluído |
| 9 | 07/11 a 13/11 | Prova de tempo (um carro por vez); dashboard no estilo F1; MQTT para os sensores | Dashboard e Software | Concluído |
| 10 | 14/11 a 20/11 | Sensor real (ESP32 + VL53L0X) e câmera no dashboard | Software e Câmeras | Concluído |
| 12 | 28/11 a 04/12 | Cadastro dos 13 carros e estabilização da detecção | Software | Concluído |
| 13 | 05/12 a 11/12 | Três checkpoints com pitstop, integração com o volante e com os outros grupos | Software e Dashboard | Concluído |
| 14 | 12/12 a 14/12 | Som da transmissão, documentação final e repositório | Dashboard e Documentação | Concluído |
| 14 | 15/12 a 16/12 | Montagem final da pista; fixação dos 3 sensores e dos 3 celulares nos suportes | Pista, Hardware e Câmeras | Pendente |
| 14 | 17/12 | Ensaio geral: 3 checkpoints, câmeras, volante, dashboard e transmissão no OBS | Equipe | Pendente |
| 14 | 18/12 | **Entrega final do projeto** | Equipe | Prazo final |

## Reta final (15/12 a 18/12)

| Dia | Tarefa | Área |
|---|---|---|
| 15/12 | Montar a estrutura da pista e marcar a posição dos 3 checkpoints | Pista |
| 15/12 | Fixar os suportes dos 3 celulares e ajustar os ângulos das câmeras | Câmeras |
| 16/12 | Fixar os 3 sensores e conferir a leitura de cada um (`mosquitto_sub -v -t 'corrida/#'`) | Hardware e Rede |
| 16/12 | Conferir os IPs da Raspberry, dos celulares e do volante na rede da pista | Hardware e Rede |
| 17/12 | Ensaio geral com os carros reais: tempo, pitstop, troca de câmera, volante e som | Equipe |
| 17/12 | Revisar o README, o Progresso e os prints finais | Documentação |
| 18/12 | Entrega e apresentação | Equipe |

## Entregas

| Entrega | Situação |
|---|---|
| Raspberry Pi 3 com Node-RED e Mosquitto | Concluída |
| Rede com IPs fixos para Raspberry e celulares | Concluída |
| 3 câmeras (celulares com IP Webcam) | Concluída |
| 3 checkpoints por MQTT (largada, pitstop e chegada) | Concluída |
| Dashboard da transmissão no estilo F1 | Concluída |
| Integração com o volante e publicação do resultado | Concluída |
| Documentação técnica (docs/) | Concluída |
| Estrutura física da pista | Em andamento (prazo 16/12) |
| Ensaio geral | Pendente (17/12) |
| **Entrega final** | **18/12/2026** |
