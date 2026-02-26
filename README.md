# PongIA

IA em **Java** capaz de jogar o jogo clássico Pong, utilizando Q-Learning (Aprendizado por Reforço).

O **Processing** é usado **apenas como interface gráfica** para visualizar o modelo em ação — toda a lógica da IA está implementada em Java (arquivos `.pde`).

## Estrutura

- `randyIA/` — agente de Q-Learning que aprende a rebater a bola via simulações
- `fakePongIA/` — versão simplificada para testes

## Como executar

1. Instale o [Processing](https://processing.org/download)
2. Abra a pasta `randyIA/` ou `fakePongIA/` no Processing IDE
3. Clique em **Run**

O modelo simula partidas em segundo plano antes de exibir o agente jogando em tempo real.
