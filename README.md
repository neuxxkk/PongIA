# PongIA

IA em **Java** capaz de jogar o jogo clássico Pong, utilizando Q-Learning (Aprendizado por Reforço).

O **Processing** é usado **apenas como interface gráfica** para visualizar o modelo em ação — toda a lógica da IA está implementada em Java (arquivos `.pde`).

---

## Estrutura do repositório

```
PongIA/
├── randyIA/          # Agente de Q-Learning completo
│   ├── AgenteRL.pde  # Implementação do algoritmo Q-Learning
│   ├── Jogo.pde      # Lógica do jogo e integração com o agente
│   ├── ball.pde      # Física e colisão da bola
│   ├── platform.pde  # Raquete controlada pelo agente
│   └── randyIA.pde   # Sketch principal (setup, draw, simulações)
└── fakePongIA/       # Protótipo simples sem aprendizado
    ├── fakePongIA.pde # Sketch principal
    ├── ball.pde       # Física da bola
    └── platform.pde   # Raquete (automática ou controlada pelo teclado)
```

---

## Como funciona o sistema

### 1. Fase de treinamento (simulações em segundo plano)

Ao iniciar o `randyIA`, o programa executa **1.000.000 de partidas simuladas** em uma thread separada, sem renderização gráfica, para treinar o agente o mais rápido possível.

Durante esse processo, uma tela de carregamento exibe:
- Barra de progresso colorida (vermelho → amarelo → verde)
- Porcentagem concluída
- Mini-jogo de Pong jogável com o mouse (para o usuário se entreter enquanto espera)

Ao final das simulações, o agente já aprendeu uma política e começa a jogar em tempo real.

---

### 2. O algoritmo: Q-Learning tabular

O agente usa **Q-Learning**, um algoritmo de aprendizado por reforço livre de modelo (*model-free*). Ele mantém uma tabela Q — um dicionário `HashMap<String, Float>` — que associa cada par `(estado, ação)` a um valor esperado de recompensa acumulada.

**Fórmula de atualização:**

```
Q(s, a) ← Q(s, a) + α · [ r + γ · max Q(s', a') − Q(s, a) ]
```

| Símbolo | Significado | Valor usado |
|---------|-------------|-------------|
| `α`     | Taxa de aprendizagem | `0.1` |
| `γ`     | Fator de desconto (importância do futuro) | `0.99` |
| `r`     | Recompensa recebida | ver abaixo |
| `s`     | Estado atual | ver abaixo |
| `s'`    | Próximo estado | — |

---

### 3. Representação do estado

A cada quadro, o estado do jogo é codificado como uma string de dois valores discretizados:

- **`ballX`** — posição horizontal da bola, mapeada para um inteiro de `0` a `10`
- **`aberturaErro`** — distância vertical (erro) entre a bola e o centro da raquete, mapeada para um inteiro de `0` a `20` (quanto maior, mais distante a raquete está da bola)

Exemplo de estado: `"7,3"` (bola na região 7, erro vertical 3)

Essa discretização reduz o espaço de estados, tornando a tabela Q tratável.

---

### 4. Ações disponíveis

O agente escolhe uma entre três ações a cada quadro:

| Código | Ação |
|--------|------|
| `0` | Parar (vel = 0) |
| `1` | Mover para cima |
| `2` | Mover para baixo |

---

### 5. Função de recompensa

| Situação | Recompensa |
|----------|-----------|
| Perdeu (bola passou pela raquete) | `-100` |
| Acertou a bola | `+50` |
| Durante o jogo | Razão de proximidade entre bola e raquete (valor entre 0 e 1) |

A recompensa intermediária incentiva o agente a manter a raquete próxima da bola mesmo quando não há colisão imediata.

---

### 6. Política de exploração (ε-greedy com decaimento exponencial)

No início do treinamento, o agente age aleatoriamente com frequência alta para explorar o espaço de estados. Com o tempo, passa a explorar menos e a utilizar mais o conhecimento acumulado na tabela Q.

```
ε = max(εmin, ε0 · exp(−decaimento · episodios))
```

| Parâmetro | Valor |
|-----------|-------|
| `ε0` (exploração inicial) | `1.0` (100% aleatório) |
| `εmin` (exploração mínima) | `0.01` (1% aleatório) |
| `decaimento` | `0.001` |

---

### 7. Física do jogo

- A bola começa no centro e se move em direção à raquete (esquerda)
- Ela rebate nas paredes superior e inferior invertendo a velocidade vertical
- Ao colidir com a raquete, a velocidade horizontal é invertida e a velocidade vertical é ajustada com base na posição de impacto (bater na ponta da raquete aumenta o ângulo)
- O jogo termina quando a bola ultrapassa a raquete pela esquerda

---

### 8. Visualização após o treinamento

Após as simulações, o agente joga em tempo real. A tela exibe:
- A raquete e a bola animadas
- Pontuação da partida atual
- Média de pontos por partida ao longo de todo o treinamento
- (Opcional) Gráfico de evolução das pontuações por episódio

---

## Atalhos de teclado (randyIA)

| Tecla | Ação |
|-------|------|
| `g` | Exibir/ocultar gráfico de desempenho |
| `r` | Resetar e re-treinar do zero |
| `a` | Reiniciar a partida atual |
| `b` | Aleatorizar a velocidade da bola |
| `←` / `→` | Navegar no gráfico de desempenho |

---

## fakePongIA

Versão simplificada sem aprendizado, usada como protótipo para validar a física do jogo.

- A raquete acompanha automaticamente a bola quando `auto = true`
- O jogador pode assumir o controle com as teclas `↑` / `↓`
- Pressione `q` para devolver o controle ao modo automático

---

## Como executar

1. Instale o [Processing](https://processing.org/download)
2. Abra a pasta `randyIA/` no Processing IDE
3. Clique em **Run**
4. Aguarde o treinamento (barra de progresso) — o agente entra em ação automaticamente ao final
