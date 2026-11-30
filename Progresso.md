Registro de Progresso — Projeto Integrador

Equipe: Equipe Resenha_Sem_Tamanho
integrantes: Arthur Matos, Any Raquel, José Kadson, Ana Júlia, Luís Philip, Cauã
Turma: MECA3V
Professor técnico: Felipe Lins

Este arquivo deve registrar, de forma objetiva, o andamento semanal do projeto. A equipe não deve apagar registros anteriores. Caso o planejamento mude, a alteração deve ser descrita e justificada.

Semana 1 — 16/09/2026 a 22/09/2026
Planejamento
Definir a arquitetura geral da pista e o posicionamento dos 3 checkpoints de medição.
Configurar a rede local para atribuição de IPs únicos a cada um dos 3 celulares.
Instalar e configurar o ambiente Node-RED na placa Raspberry Pi 3 Model.
Criar a estrutura inicial do repositório de documentação do projeto.
Concluído
Arquitetura do sistema de monitoramento da pista definida.
Servidor Node-RED instalado e em execução na Raspberry Pi 3 Model.
Repositório organizado com a documentação base (README.md, PLANEJAMENTO.md e PROGRESSO.md).
Não concluído
Validação da velocidade de resposta na transmissão do evento entre o celular e o Node-RED.
Roteamento e reserva de endereços IP estáticos concluídos para as 3 câmeras dos celulares.
Decisões técnicas da semana
Definida a Raspberry Pi 3 Model como centralizadora do sistema de checkpoints via Node-RED.
Estabelecido que cada checkpoint usará um celular fixado na pista com IP individual via servidor de câmera IP/webhook.
Testes realizados
Próximas ações
Criar os fluxos no Node-RED para receber o sinal quando o carro passar por cada câmera.
Projetar a estrutura física dos suportes dos celulares ao longo do percurso da pista.
Realizar o primeiro teste de gatilho de passagem em bancada.
Semana 2 — 23/09/2026 a 29/09/2026
Planejado
Iniciar a parte de código responsável pela leitura da passagem dos carros.
Aguardar a chegada dos sensores.
Concluído
Nome da equipe definido.
Código de leitura da passagem dos carros iniciado.
Não concluído
Chegada dos sensores definitivos.
Problemas ou impedimentos
Atraso na entrega dos sensores.
Decisões técnicas da semana
Semana dedicada à espera dos sensores, adiantando apenas a parte de código.
Testes realizados
Teste	Resultado
Nenhum (sem sensores disponíveis)	—
Próximas ações
Montar uma forma de testar o código sem os sensores definitivos.
Semana 3 — 30/09/2026 a 06/10/2026
Planejado
Testar o fluxo de leitura sem os sensores definitivos.
Concluído
Testes realizados com números aleatórios gerados a cada 5 segundos, simulando os valores do sensor.
Não concluído
Chegada dos sensores definitivos.
Estabilização da leitura com o carrinho passando.
Problemas ou impedimentos
Sensores definitivos ainda não chegaram.
Leitura com sensor provisório ainda instável com o carrinho.
Decisões técnicas da semana
Usar valores simulados (aleatórios, a cada 5 segundos) para validar o fluxo enquanto os sensores não chegam.
Testes realizados
Teste	Resultado
Valores aleatórios simulando o sensor, a cada 5 segundos	Fluxo funcionou com os dados simulados
Leitura com sensor provisório	Valor lido corretamente, mas instável com o carrinho
Próximas ações
Estabilizar a leitura do sensor com o carrinho passando.
Validar o resultado na semana seguinte.
Semana 4 — 07/10/2026 a 13/10/2026
Planejado
Realizar reuniões de alinhamento da equipe.
Cobrar a entrega dos sensores de proximidade.
Organizar o planejamento do projeto.
Iniciar a configuração do dashboard com os sensores.
Concluído
Reuniões de alinhamento realizadas.
Cobrança aos responsáveis pelos sensores e pelo planejamento.
Não concluído
Chegada dos sensores de proximidade definitivos.
Estabilização da leitura com o carrinho passando.
Problemas ou impedimentos
Sensores definitivos ainda dependem de entrega.
Decisões técnicas da semana
Detecção de passagem feita por sensores de proximidade; as 3 câmeras IP permanecem no projeto.
Testes realizados
Teste	Resultado
Nenhum teste novo registrado na semana	—
Próximas ações
Finalizar as configurações do dashboard com os sensores.
Preparar a demonstração da AP1.
Semana 5 — 14/10/2026 a 16/10/2026
Planejado
Preparar a demonstração mínima do sistema de checkpoints para a Avaliação de Progresso 1.
Revisar a documentação do repositório.
Comparar o cronograma planejado com o desenvolvimento realizado
Finalizar as configurações do dashboard com os sensores.
Concluído
Configurações do dashboard com os sensores finalizadas.
Reuniões de alinhamento e cobrança das pendências da equipe.
Não concluído
Problemas ou impedimentos
Sensores definitivos e estabilização da leitura ainda pendentes.
Decisões técnicas da semana
Manter a detecção por sensores de proximidade com as 3 câmeras IP no projeto.
Demonstração preparada para a AP1

Descrever qual subsistema ou conjunto de subsistemas da pista/checkpoints será demonstrado na bancada (ex.: envio de evento de 1 celular para o Node-RED na Raspberry Pi ao detectar a passagem do carro).

Situação geral na AP1
Entregas concluídas
Entregas parcialmente concluídas
Entregas não concluídas
Principais alterações em relação ao planejamento original
Alteração do escopo principal: transição do desenvolvimento do veículo para o projeto da pista e sistema de monitoramento/checkpoints via câmeras IP e Raspberry Pi 3.
Justificativas
Reorganização do foco da equipe para viabilizar o sistema de detecção e cronometragem oficial da pista.
Modelo para semanas posteriores

Copiar o bloco abaixo sempre que uma nova semana for iniciada.

markdown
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


