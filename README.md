## Sobre o projeto

O **Simulador do Modelo SIR** é uma ferramenta educacional interativa que permite visualizar como epidemias se propagam em uma população. Através de parâmetros ajustáveis é possível observar o comportamento da curva epidêmica e entender conceitos fundamentais da epidemiologia matemática.

## Funcionalidades

### Parâmetros ajustáveis em tempo real
A simulação oferece controle total sobre cinco parâmetros: população total (N), número de infectados iniciais (I₀), taxa de transmissão (β), taxa de recuperação (γ) e duração da simulação em dias. Cada parâmetro pode ser ajustado através de sliders.

### Visualização gráfica
O coração do simulador é um gráfico dinâmico que exibe as curvas de suscetíveis, infectados e recuperados ao longo do tempo.

### Métricas em destaque
Quatro métricas são calculadas e exibidas em tempo real: o número básico de reprodução (R₀), que indica o potencial de propagação da doença; o pico de infectados, mostrando o momento mais crítico da epidemia; o dia em que esse pico ocorre; e o total de indivíduos recuperados ao final da simulação.

## Tecnologias utilizadas

- **[React](https://reactjs.org/)**
- **[Recharts](https://recharts.org/)**
- **[TailwindCSS](https://tailwindcss.com/)**
- **[Lucide React](https://lucide.dev/)**

## Passos para instalação

### 1. Clone o repositório
```bash
git clone https://github.com/mathmota14/modelo-epidemiologico-sir.git
cd modelo-epidemiologico-sir
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Execute a aplicação
```bash
npm run dev
```

### 4. Acesse a aplicação
Abra seu navegador e acesse o link mostrado no terminal