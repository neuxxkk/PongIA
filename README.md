<div align="center">

# 🏓 PongIA — Reinforcement Learning

*Um agente de Q-Learning que aprende a jogar Pong do zero, rodando no navegador*

[![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)]()
[![Web](https://img.shields.io/badge/Interface-HTML%2FCanvas-E34F26?style=flat-square&logo=html5&logoColor=white)]()
[![Algorithm](https://img.shields.io/badge/IA-Q--Learning-00d4aa?style=flat-square)]()
[![Deploy](https://img.shields.io/badge/GitHub-Pages-181717?style=flat-square&logo=github&logoColor=white)](https://neuxxkk.github.io/PongIA)

</div>

---

Implementação web interativa de **Aprendizado por Reforço (Q-Learning)** aplicada ao clássico Pong. A IA aprende do zero — sem estratégias programadas, apenas recompensas e punições — e o processo inteiro acontece no navegador, sem instalação.

Conversão do projeto original em **Processing/Java** para **HTML5 + JavaScript + Canvas API**.

---

## 📐 Visão Geral

| Modo | Descrição |
|------|-----------|
| 🤖 **Treinamento** | Configure simulações (100 a 1.000.000) e velocidade (1x a 100x); acompanhe o aprendizado em tempo real |
| 🎮 **Jogo** | Jogue contra a IA treinada usando `↑ ↓` ou `W S` |
| 📚 **Sobre** | Explicação do algoritmo, parâmetros e documentação |

---

## 🧠 Como Funciona o Q-Learning

O agente mantém uma **tabela Q** — um `Map` que associa cada par `(estado, ação)` a um valor esperado de recompensa acumulada.

**Fórmula de atualização:**

```
Q(s, a) ← Q(s, a) + α · [ r + γ · max Q(s', a') − Q(s, a) ]
```

| Símbolo | Significado | Valor |
|:-------:|-------------|:-----:|
| `α` | Taxa de aprendizagem | `0.1` |
| `γ` | Fator de desconto | `0.99` |
| `ε` | Taxa de exploração inicial | `1.0` → `0.01` |
| `decaimento` | Velocidade de redução da exploração | `0.001` |

### Estados, Ações e Recompensas

**Estado** — string com dois valores discretizados a cada frame:
- Posição X da bola → inteiro `0` a `10`
- Erro vertical bola↔raquete → inteiro `0` a `20`

**Ações disponíveis:**

| Código | Ação |
|:------:|------|
| `0` | Parar |
| `1` | Mover para cima |
| `2` | Mover para baixo |

**Recompensas:**

| Situação | Recompensa |
|----------|:----------:|
| Acertou a bola | `+50` |
| Perdeu (bola saiu) | `-100` |
| Durante o jogo | Proximidade bola↔raquete (`0` a `1`) |

---

## 🚀 Como Usar

**Online (recomendado)**

Acesse diretamente: [neuxxkk.github.io/PongIA](https://neuxxkk.github.io/PongIA)

**Localmente**

```bash
git clone https://github.com/neuxxkk/PongIA.git
cd PongIA

# Abra index.html diretamente no navegador, ou sirva localmente:
python -m http.server 8000
# Acesse: http://localhost:8000
```

**Tutorial rápido:**

1. Clique em **Treinar IA** → configure 10.000+ simulações a 100x → **Iniciar Treinamento**
2. Após o treino, clique em **Jogar contra IA** e tente vencer 🏆

---

## ⚙️ Personalização

### Parâmetros da IA (`script.js`)

```javascript
class QLearningAgent {
    constructor() {
        this.learningRate       = 0.1;
        this.discountFactor     = 0.99;
        this.explorationRate    = 1.0;
        this.minExplorationRate = 0.01;
        this.explorationDecay   = 0.001;
    }
}
```

### Tema de cores (`styles.css`)

```css
:root {
    --neon-blue:   #00d9ff;
    --neon-pink:   #ff006e;
    --neon-purple: #8b5cf6;
    --neon-green:  #00ff88;
}
```

---

## 📊 Resultados Esperados

Após ~10.000 simulações a 100x de velocidade (~30–60 segundos):

| Métrica | Valor |
|---------|:-----:|
| Pontuação média | 60–80 pontos |
| Melhor pontuação | 100+ pontos |
| Taxa de acerto | ~85% |

---

## 📂 Estrutura de Arquivos

```
PongIA/
├── index.html          # Página principal com todas as seções
├── styles.css          # Tema neon / cyberpunk
├── script.js           # Lógica do jogo e Q-Learning
├── randyIA/            # Código original em Processing
│   ├── randyIA.pde
│   ├── AgenteRL.pde
│   ├── Jogo.pde
│   ├── ball.pde
│   └── platform.pde
└── fakePongIA/         # Protótipo sem aprendizado
    ├── fakePongIA.pde
    ├── ball.pde
    └── platform.pde
```

---

<div align="center">
<sub>Feito com ☕, muito `Q(s,a)` e infinitas tentativas e erros</sub>
</div>
