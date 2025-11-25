import { Code } from "lucide-react"

export const subjects = [
  {
    id: 1,
    slug: "python-basico",
    title: "Python Básico",
    description: "Curso completo de Python do zero",
    icon: Code,
    category: "Programação",
    roadmap: [
      {
        title: "Aula 1: Introdução ao Python",
        description: "Por que aprender programação e conhecer o Python",
        items: [
          {
            title: "História da Programação",
            slug: "historia-programacao",
            type: "article",
            content: `# História da Programação

A programação surgiu muito antes dos computadores modernos. Desde os cartões perfurados até a inteligência artificial, a programação evoluiu drasticamente.

## Principais Marcos

- **1843**: Ada Lovelace cria o primeiro algoritmo
- **1950s**: Surgimento das primeiras linguagens de programação
- **1991**: Guido van Rossum cria Python
- **Hoje**: Python é uma das linguagens mais populares do mundo

A programação hoje é essencial em praticamente todas as áreas do conhecimento.`,
          },
          {
            title: "Por que aprender programação?",
            slug: "por-que-programacao",
            type: "article",
            content: `# Por que aprender programação?

Aprender programação é como aprender um novo idioma que permite você se comunicar com computadores.

## Benefícios

1. **Pensamento Lógico**: Desenvolve raciocínio analítico
2. **Resolução de Problemas**: Aprende a dividir problemas complexos
3. **Oportunidades**: Mercado em alta demanda
4. **Criatividade**: Crie suas próprias soluções

Programar é o futuro, e o futuro é agora!`,
          },
          {
            title: "Aplicações do Python",
            slug: "aplicacoes-python",
            type: "article",
            content: `# Aplicações do Python

Python é extremamente versátil e pode ser usado em diversas áreas.

## Onde Python é usado?

- **Web Development**: Django, Flask
- **Data Science**: Pandas, NumPy
- **Machine Learning**: TensorFlow, Scikit-learn
- **Automação**: Scripts e ferramentas
- **Jogos**: Pygame
- **IoT**: Raspberry Pi

A flexibilidade do Python o torna ideal para iniciantes e profissionais.`,
          },
          {
            title: "Poder de escolha da área",
            slug: "poder-escolha",
            type: "article",
            content: `# Poder de escolha da área

Com Python, você pode trabalhar em praticamente qualquer área da tecnologia.

## Áreas Populares

### Backend Development
Criar servidores e APIs robustas

### Data Science
Analisar dados e gerar insights

### Machine Learning
Criar sistemas inteligentes

### Automação
Tornar processos mais eficientes

O importante é começar e descobrir o que você mais gosta!`,
          },
          {
            title: 'Python como um novo "idioma"',
            slug: "python-idioma",
            type: "article",
            content: `# Python como um novo "idioma"

Python é considerado uma das linguagens de programação mais legíveis e próximas da linguagem humana.

## Sintaxe Clara

\`\`\`python
# Python é quase inglês!
if usuario_esta_logado:
    mostrar_dashboard()
else:
    redirecionar_para_login()
\`\`\`

## Filosofia do Python

- Bonito é melhor que feio
- Explícito é melhor que implícito
- Simples é melhor que complexo
- Legibilidade conta

Python foi projetado para ser fácil de ler e escrever.`,
          },
          {
            title: "Principais características do Python",
            slug: "caracteristicas-python",
            type: "article",
            content: `# Principais características do Python

Python possui características únicas que o tornam especial.

## Características

### 1. Interpretado
Não precisa compilar antes de executar

### 2. Tipagem Dinâmica
Não precisa declarar tipos de variáveis

### 3. Orientado a Objetos
Suporta programação OO completamente

### 4. Multiplataforma
Roda em Windows, Mac, Linux

### 5. Comunidade Gigante
Milhares de bibliotecas disponíveis

### 6. Open Source
Totalmente gratuito e de código aberto`,
          },
          {
            title: "Empresas que usam Python",
            slug: "empresas-python",
            type: "article",
            content: `# Empresas que usam Python

Grandes empresas confiam em Python para suas operações.

## Gigantes da Tecnologia

- **Google**: Usa Python extensivamente
- **Netflix**: Análise de dados e recomendações
- **Instagram**: Backend do aplicativo
- **Spotify**: Análise de dados e recomendações
- **NASA**: Análise científica
- **Dropbox**: Desktop client

Python não é apenas para estudantes, é usado em produção por empresas bilionárias!`,
          },
          {
            title: "⚠️ Não pule etapas - Aviso importante",
            slug: "nao-pule-etapas",
            type: "article",
            content: `# ⚠️ Não pule etapas - Aviso importante

## Mensagem do Professor

Cada aula foi cuidadosamente planejada para construir seu conhecimento gradualmente.

### Por que não pular?

1. **Base Sólida**: Conceitos anteriores são fundamentais
2. **Evita Frustração**: Pular pode gerar confusão
3. **Aprendizado Real**: Conhecimento profundo vs superficial
4. **Economia de Tempo**: Voltar é mais trabalhoso

### Dica de Ouro

Se algo não ficou claro, revise antes de avançar. É melhor gastar 10 minutos revisando do que 2 horas tentando entender algo que depende do conteúdo anterior.

**Lembre-se**: A pressa é inimiga da perfeição!`,
          },
        ],
      },
      {
        title: "Aula 2: Instalação do Python e IDE",
        description: "Configurando seu ambiente de desenvolvimento",
        items: [
          {
            title: "O que é um compilador?",
            slug: "o-que-e-compilador",
            type: "article",
            content: `# O que é um compilador?

Um compilador é uma ferramenta que traduz código que escrevemos para código que o computador entende.

## Compilador vs Interpretador

### Compilador
Traduz todo o código de uma vez antes de executar (C, C++, Java)

### Interpretador
Traduz e executa linha por linha (Python, JavaScript)

Python é uma linguagem interpretada, o que facilita testar código rapidamente!`,
          },
          {
            title: "Instalação do Python - Passo a passo",
            slug: "instalacao-python",
            type: "article",
            content: `# Instalação do Python - Passo a passo

## Passos para Instalação

1. Acesse [python.org](https://www.python.org)
2. Baixe a versão mais recente para seu sistema
3. Execute o instalador
4. **IMPORTANTE**: Marque "Add Python to PATH"
5. Clique em "Install Now"

## Verificando a Instalação

Abra o terminal e digite:

\`\`\`bash
python --version
\`\`\`

Deve aparecer a versão instalada!

Para mais detalhes visite: [https://juao.blog](https://juao.blog)`,
          },
          {
            title: "Verificando instalação do Python (py --list)",
            slug: "verificar-instalacao",
            type: "article",
            content: `# Verificando instalação do Python

Após instalar, é importante verificar se tudo está correto.

## Comandos Úteis

### Ver versão instalada
\`\`\`bash
python --version
\`\`\`

### Listar todas as versões (Windows)
\`\`\`bash
py --list
\`\`\`

### Abrir o interpretador Python
\`\`\`bash
python
\`\`\`

Se tudo estiver correto, você verá o prompt \`>>>\` onde pode digitar código Python diretamente!`,
          },
          {
            title: "Download do Python oficial",
            slug: "download-python",
            type: "article",
            content: `# Download do Python oficial

## Site Oficial

Sempre baixe Python do site oficial para garantir segurança:
**[https://www.python.org](https://www.python.org)**

## Escolhendo a Versão

- **Python 3.x**: Versão atual (use esta!)
- **Python 2.x**: Descontinuada (não use)

## Para diferentes sistemas

- **Windows**: Executável .exe
- **macOS**: Instalador .pkg ou Homebrew
- **Linux**: Geralmente já vem instalado ou via apt/yum

Sempre escolha a versão estável mais recente!`,
          },
          {
            title: "Instalação do Visual Studio Code",
            slug: "instalacao-vscode",
            type: "article",
            content: `# Instalação do Visual Studio Code

VS Code é o editor de código mais popular para Python.

## Download

Acesse: **[https://code.visualstudio.com](https://code.visualstudio.com)**

## Instalação

1. Baixe para seu sistema operacional
2. Execute o instalador
3. Aceite os termos
4. Instale com as opções padrão

## Extensões Essenciais para Python

1. **Python** (Microsoft) - Suporte oficial
2. **Pylance** - IntelliSense avançado
3. **Python Indent** - Auto-indentação

Após instalar, você terá o melhor ambiente para programar em Python!`,
          },
          {
            title: "Explicando as ferramentas do compilador",
            slug: "ferramentas-compilador",
            type: "article",
            content: `# Explicando as ferramentas do compilador

Quando instalamos Python, várias ferramentas vêm junto.

## Principais Ferramentas

### Python Interpreter
Executa seu código Python

### pip
Gerenciador de pacotes - instala bibliotecas externas

\`\`\`bash
pip install nome-do-pacote
\`\`\`

### IDLE
Editor simples que vem com Python

### Python Shell
Ambiente interativo para testar código

## Na Prática

Você usará principalmente:
- **VS Code** para escrever código
- **Terminal** para executar scripts
- **pip** para instalar bibliotecas`,
          },
          {
            title: "Criando seu primeiro código",
            slug: "primeiro-codigo",
            type: "article",
            content: `# Criando seu primeiro código

Hora de colocar a mão na massa!

## Passo a Passo

1. Abra o VS Code
2. Crie uma nova pasta para seus projetos
3. Crie um arquivo chamado \`primeiro_programa.py\`
4. Digite o seguinte código:

\`\`\`python
print("Olá, mundo!")
print("Meu primeiro programa em Python!")
\`\`\`

5. Salve o arquivo (Ctrl+S ou Cmd+S)
6. Abra o terminal no VS Code
7. Execute: \`python primeiro_programa.py\`

## Resultado

Você verá:
\`\`\`
Olá, mundo!
Meu primeiro programa em Python!
\`\`\`

🎉 **Parabéns! Você é oficialmente um programador Python!**`,
          },
        ],
      },
    ],
  },
]
