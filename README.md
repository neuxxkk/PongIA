# 🎮 PongIA - Reinforcement Learning

<div align="center">

![PongIA Banner](https://img.shields.io/badge/PongIA-Q--Learning-00d9ff?style=for-the-badge&logo=ai&logoColor=white)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?style=for-the-badge&logo=github&logoColor=white)](https://yourusername.github.io/PongIA)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](script.js)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](index.html)

**🚀 Implementação web interativa de Aprendizado por Reforço (Q-Learning) aplicado ao clássico jogo Pong**

[🎮 Jogar Agora](#como-usar) | [📖 Documentação](#features) | [🧠 Como Funciona](#como-funciona-o-q-learning)

</div>

---

## 🌟 Sobre o Projeto

**PongIA** é uma aplicação web moderna que demonstra como uma Inteligência Artificial pode aprender a jogar Pong completamente do zero, usando apenas **Aprendizado por Reforço (Reinforcement Learning)** através do algoritmo **Q-Learning**. 

✨ **Sem programação explícita de estratégias** - apenas recompensas e punições!

### 💎 Destaques

- 🤖 **IA que Aprende Sozinha**: Veja a IA melhorar em tempo real através de milhares de simulações
- 🎨 **Design Neon Moderno**: Interface futurista com animações suaves e efeitos visuais impressionantes
- 📊 **Visualização em Tempo Real**: Gráficos dinâmicos mostrando o progresso do aprendizado
- 🎮 **Modo Jogável**: Desafie a IA treinada em partidas emocionantes
- ⚡ **Performance Otimizada**: Simule até 100x mais rápido que tempo real
- 🌐 **100% Web**: Funciona direto no navegador, sem instalação

---

## 🎯 Features

### 🏠 **Página Home**
- Dashboard com estatísticas gerais de treinamento
- Menu interativo com 3 modos principais
- Visualização de métricas globais em tempo real

### 🤖 **Modo Treinamento**
- Configure o número de simulações (100 a 1.000.000)
- Ajuste a velocidade de simulação (1x a 100x)
- Visualização em tempo real do treinamento
- Gráfico de evolução da pontuação
- Barra de progresso colorida e animada

### 🎮 **Modo Jogo**
- Jogue contra a IA treinada
- Controles: ↑↓ ou W/S
- Placar dinâmico em tempo real
- Visual neon com efeitos de luz e sombras

### 📚 **Sobre o Projeto**
- Explicação detalhada do Q-Learning
- Parâmetros do algoritmo
- Tecnologias utilizadas
- Documentação completa

---

## 🧠 Como Funciona o Q-Learning

O **Q-Learning** é um algoritmo de aprendizado por reforço que permite que um agente aprenda a tomar decisões ótimas através da experiência:


### Componentes Principais

1. **Estados (States)**: Representação da situação atual
   - Posição X da bola (discretizada em 10 níveis)
   - Diferença Y entre bola e raquete (discretizada em 20 níveis)

2. **Ações (Actions)**: Decisões que o agente pode tomar
   - `0`: Ficar parado
   - `1`: Mover para cima
   - `2`: Mover para baixo

3. **Recompensas (Rewards)**:
   - `+50`: Acertar a bola
   - `-100`: Perder (bola sair pela esquerda)
   - Proporcional à distância da bola

4. **Tabela Q**: Armazena o valor esperado de cada ação em cada estado

### Parâmetros do Algoritmo

```javascript
Taxa de Aprendizagem (α): 0.1
// Controla quanto o agente aprende com novas experiências

Fator de Desconto (γ): 0.99
// Define a importância de recompensas futuras vs imediatas

Taxa de Exploração: 1.0 → 0.01
// Diminui gradualmente (exploration vs exploitation)

Decaimento de Exploração: 0.001
// Velocidade de redução da exploração
```

### Equação de Atualização

```
Q(s,a) = Q(s,a) + α * [R + γ * max(Q(s',a')) - Q(s,a)]
```

Onde:
- `Q(s,a)`: Valor Q do estado `s` e ação `a`
- `α`: Taxa de aprendizagem
- `R`: Recompensa recebida
- `γ`: Fator de desconto
- `s'`: Próximo estado
- `max(Q(s',a'))`: Melhor ação possível no próximo estado

---

## 🚀 Como Usar

### Opção 1: GitHub Pages (Recomendado)

Acesse diretamente: **[Jogar PongIA Online](https://yourusername.github.io/PongIA)**

### Opção 2: Executar Localmente

```bash
# Clone o repositório
git clone https://github.com/yourusername/PongIA.git

# Entre na pasta
cd PongIA

# Abra o index.html no navegador
# Ou use um servidor local:
python -m http.server 8000
# Acesse: http://localhost:8000
```

---

## 🎮 Tutorial Rápido

### 1️⃣ Treinar a IA

1. Na página inicial, clique em **"🤖 Treinar IA"**
2. Configure o número de simulações (recomendado: 10.000+)
3. Ajuste a velocidade de simulação (100x para treinamento rápido)
4. Clique em **"🚀 Iniciar Treinamento"**
5. Observe a IA aprendendo em tempo real!

### 2️⃣ Jogar contra a IA

1. Após treinar, volte ao menu e clique em **"🎮 Jogar contra IA"**
2. Clique em **"🎮 Começar Jogo"**
3. Use **↑ ↓** ou **W S** para controlar sua raquete
4. Tente vencer a IA! 🏆

---

## 🛠️ Tecnologias Utilizadas

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Canvas API](https://img.shields.io/badge/Canvas_API-FF6B6B?style=for-the-badge)
![Q-Learning](https://img.shields.io/badge/Q--Learning-00d9ff?style=for-the-badge)

</div>

### Stack Técnica

- **Frontend**: HTML5, CSS3 (Grid, Flexbox, Animations)
- **Renderização**: Canvas API para gráficos 2D de alta performance
- **IA**: Q-Learning implementado em JavaScript puro (ES6+)
- **Design**: CSS Neon com gradientes, sombras e animações
- **Performance**: RequestAnimationFrame para 60 FPS suaves

---

## 📊 Resultados do Treinamento

Após 10.000 simulações, a IA tipicamente alcança:

| Métrica | Valor |
|---------|-------|
| **Pontuação Média** | 60-80 pontos |
| **Melhor Pontuação** | 100+ pontos |
| **Taxa de Acerto** | ~85% |
| **Tempo de Treinamento** | 30-60 segundos (100x) |

---

## 📁 Estrutura do Projeto

```
PongIA/
│
├── index.html          # 🌐 Página principal com todas as seções
├── styles.css          # 🎨 Estilos modernos com tema neon
├── script.js           # 🧠 Lógica do jogo e Q-Learning
├── README.md           # 📚 Documentação completa
│
├── randyIA/            # 🔧 Código original em Processing
│   ├── randyIA.pde
│   ├── AgenteRL.pde
│   ├── Jogo.pde
│   ├── ball.pde
│   └── platform.pde
│
└── fakePongIA/         # 🧪 Versão de teste
    ├── fakePongIA.pde
    ├── ball.pde
    └── platform.pde
```

---

## 🔧 Personalização

### Ajustar Parâmetros da IA

Em `script.js`, modifique os parâmetros do construtor:

```javascript
class QLearningAgent {
    constructor() {
        this.learningRate = 0.1;        // Taxa de aprendizagem
        this.discountFactor = 0.99;     // Fator de desconto
        this.explorationRate = 1.0;     // Taxa inicial de exploração
        this.minExplorationRate = 0.01; // Taxa mínima de exploração
        this.explorationDecay = 0.001;  // Decaimento da exploração
    }
}
```

### Mudar Cores do Tema

Em `styles.css`, ajuste as variáveis CSS:

```css
:root {
    --neon-blue: #00d9ff;
    --neon-pink: #ff006e;
    --neon-purple: #8b5cf6;
    --neon-green: #00ff88;
}
```

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. 🍴 Fork o projeto
2. 🔨 Criar uma branch (`git checkout -b feature/NovaFeature`)
3. 💾 Commit suas mudanças (`git commit -m 'Add: Nova feature incrível'`)
4. 📤 Push para a branch (`git push origin feature/NovaFeature`)
5. 🎉 Abrir um Pull Request

### 💡 Ideias para Contribuir

- [ ] Adicionar modo multiplayer online
- [ ] Implementar diferentes algoritmos de RL (DQN, A3C)
- [ ] Criar níveis de dificuldade
- [ ] Adicionar power-ups e modificadores
- [ ] Melhorar visualização dos estados da IA
- [ ] Implementar save/load da tabela Q
- [ ] Adicionar sons e efeitos sonoros
- [ ] Criar modo treino assistido

---

## 🎓 Aprenda Mais

### Recursos sobre Q-Learning

- 📖 [Sutton & Barto - Reinforcement Learning](http://incompleteideas.net/book/the-book.html)
- 🎥 [DeepMind x UCL RL Course](https://www.deepmind.com/learning-resources/reinforcement-learning-lecture-series-2021)
- 📝 [Introduction to Q-Learning](https://www.geeksforgeeks.org/q-learning-in-python/)

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Créditos

**Projeto Original**: Processing (Java)  
**Conversão Web**: HTML5 + JavaScript + Canvas API  
**Design**: CSS3 Neon/Cyberpunk Theme  
**Algoritmo**: Q-Learning (Reinforcement Learning)

---

## 🙏 Agradecimentos

- Inspirado nos clássicos jogos Arcade dos anos 70/80
- Algoritmo Q-Learning baseado em Sutton & Barto
- Design inspirado em temas cyberpunk e synthwave
- Comunidade de Machine Learning e RL

---

## 📞 Contato

Tem alguma dúvida ou sugestão? Abra uma [issue](https://github.com/yourusername/PongIA/issues) ou entre em contato!

---

<div align="center">

### ⭐ Se você gostou deste projeto, dê uma estrela no GitHub!

**Made with 💙 and lots of ☕**

**[⬆ Voltar ao topo](#-pongia---reinforcement-learning)**

</div>

**2. Abra o projeto**

Abra a pasta `randyIA/` diretamente no Processing IDE.

**3. Execute**

Clique em **Run** e aguarde o treinamento — a barra de progresso indica o avanço. O agente entra em ação automaticamente ao final.

---

<div align="center">
<sub>Feito com ☕, muito `Q(s,a)` e infinitas tentativas e erros</sub>
</div>
