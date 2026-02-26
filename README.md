<div align="center">

# 🏓 PongIA

*Um agente de Q-Learning que aprende a jogar Pong do zero*

[![Language](https://img.shields.io/badge/Language-Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white)](https://processing.org)
[![Framework](https://img.shields.io/badge/Interface-Processing-FF6B6B?style=flat-square)](https://processing.org)
[![Algorithm](https://img.shields.io/badge/IA-Q--Learning-00d4aa?style=flat-square)](https://github.com/neuxxkk/PongIA)

</div>

---

IA em **Java** capaz de jogar o jogo clássico Pong, utilizando **Q-Learning** (Aprendizado por Reforço).

O **Processing** é usado **apenas como interface gráfica** para visualizar o modelo em ação — toda a lógica da IA está implementada em Java (arquivos `.pde`).

---

## 📂 Estrutura do Repositório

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

## 🧠 Como Funciona o Sistema

### 1. Fase de Treinamento

Ao iniciar o `randyIA`, o programa executa **1.000.000 de partidas simuladas** em uma thread separada, sem renderização gráfica, para treinar o agente o mais rápido possível.

Durante esse processo, uma tela de carregamento exibe:
- Barra de progresso colorida (vermelho → amarelo → verde)
- Porcentagem concluída
- Mini-jogo de Pong jogável com o mouse (para o usuário se entreter enquanto espera)

Ao final das simulações, o agente já aprendeu uma política e começa a jogar em tempo real.

---

### 2. O Algoritmo: Q-Learning Tabular

O agente usa **Q-Learning**, um algoritmo de aprendizado por reforço livre de modelo (*model-free*). Ele mantém uma tabela Q — um dicionário `HashMap<String, Float>` — que associa cada par `(estado, ação)` a um valor esperado de recompensa acumulada.

**Fórmula de atualização:**

```
Q(s, a) ← Q(s, a) + α · [ r + γ · max Q(s', a') − Q(s, a) ]
```

| Símbolo | Significado | Valor |
|:-------:|-------------|:-----:|
| `α` | Taxa de aprendizagem | `0.1` |
| `γ` | Fator de desconto (importância do futuro) | `0.99` |
| `r` | Recompensa recebida | ver abaixo |
| `s` | Estado atual | ver abaixo |
| `s'` | Próximo estado | — |

---

### 3. Representação do Estado

A cada quadro, o estado do jogo é codificado como uma string de dois valores discretizados:

- **`ballX`** — posição horizontal da bola, mapeada para um inteiro de `0` a `10`
- **`aberturaErro`** — distância vertical entre a bola e o centro da raquete, mapeada de `0` a `20`

> Exemplo: `"7,3"` → bola na região 7, erro vertical 3

Essa discretização reduz o espaço de estados, tornando a tabela Q tratável.

---

### 4. Ações Disponíveis

| Código | Ação |
|:------:|------|
| `0` | Parar (`vel = 0`) |
| `1` | Mover para cima |
| `2` | Mover para baixo |

---

### 5. Função de Recompensa

| Situação | Recompensa |
|----------|:----------:|
| Perdeu (bola passou pela raquete) | `-100` |
| Acertou a bola | `+50` |
| Durante o jogo | Proximidade bola↔raquete (`0` a `1`) |

> A recompensa intermediária incentiva o agente a manter a raquete próxima da bola mesmo sem colisão imediata.

---

### 6. Política de Exploração (ε-greedy)

No início do treinamento, o agente age aleatoriamente com alta frequência para explorar o espaço de estados. Com o tempo, passa a explorar menos e a confiar mais no conhecimento acumulado.

```
ε = max(εmin, ε0 · exp(−decaimento · episodios))
```

| Parâmetro | Valor |
|-----------|:-----:|
| `ε0` — exploração inicial | `1.0` (100% aleatório) |
| `εmin` — exploração mínima | `0.01` (1% aleatório) |
| `decaimento` | `0.001` |

---

### 7. Física do Jogo

- A bola começa no centro e se move em direção à raquete (esquerda)
- Rebate nas paredes superior e inferior invertendo a velocidade vertical
- Ao colidir com a raquete, a velocidade horizontal é invertida e a vertical é ajustada com base na posição de impacto (bater na ponta aumenta o ângulo)
- O jogo termina quando a bola ultrapassa a raquete pela esquerda

---

### 8. Visualização Após o Treinamento

Após as simulações, o agente joga em tempo real. A tela exibe:
- A raquete e a bola animadas
- Pontuação da partida atual
- Média de pontos por partida ao longo de todo o treinamento
- *(Opcional)* Gráfico de evolução das pontuações por episódio

---

## ⌨️ Atalhos de Teclado (`randyIA`)

| Tecla | Ação |
|:-----:|------|
| `g` | Exibir/ocultar gráfico de desempenho |
| `r` | Resetar e re-treinar do zero |
| `a` | Reiniciar a partida atual |
| `b` | Aleatorizar a velocidade da bola |
| `←` / `→` | Navegar no gráfico de desempenho |

---

## 🧪 fakePongIA

Versão simplificada sem aprendizado, usada como protótipo para validar a física do jogo.

- A raquete acompanha automaticamente a bola quando `auto = true`
- O jogador pode assumir o controle com as teclas `↑` / `↓`
- Pressione `q` para devolver o controle ao modo automático

---

## 🚀 Como Executar

**1. Instale o Processing**

Faça o download em [processing.org/download](https://processing.org/download).

**2. Abra o projeto**

Abra a pasta `randyIA/` diretamente no Processing IDE.

**3. Execute**

Clique em **Run** e aguarde o treinamento — a barra de progresso indica o avanço. O agente entra em ação automaticamente ao final.

---

<div align="center">
<sub>Feito com ☕, muito `Q(s,a)` e infinitas tentativas e erros</sub>
</div>
