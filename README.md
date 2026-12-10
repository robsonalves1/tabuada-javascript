# Tabuada Completa

Aplicação web simples que gera a tabuada de um número para as quatro operações básicas: adição, subtração, multiplicação e divisão. Feita com HTML e JavaScript puro, sem dependências.

## 🚀 Deploy

A aplicação está publicada na Vercel e pode ser acessada aqui:

**🔗 [tabuada-javascript-pi.vercel.app](https://tabuada-javascript-pi.vercel.app/)**

[![Deploy com Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://crud-javascript-tau.vercel.app/)


## Funcionalidades

- Escolha de qualquer número inteiro não negativo
- Seleção da operação: adição (`+`), subtração (`-`), multiplicação (`*`) ou divisão (`/`)
- Resultado exibido em lista, de 0 a 10 (de 1 a 10 na divisão, para evitar divisão por zero)
- Validação nativa do navegador para campo vazio
- Resultados decimais da divisão formatados com 2 casas

## Tecnologias

- HTML5
- JavaScript (ES6+)

## Estrutura do projeto

```
.
├── index.html    # Estrutura da página e formulário
├── tabuada.js    # Lógica de cálculo e manipulação do DOM
└── README.md
```

## Como executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd seu-repositorio
   ```

3. Abra o arquivo `index.html` no navegador (clique duas vezes nele ou use uma extensão como o Live Server do VS Code).

Não é necessário instalar nada nem rodar um servidor.

## Como usar

1. Digite um número no campo **Número**.
2. Escolha a **Operação** na lista.
3. Clique em **Enviar**.

### Exemplo

Para o número `5` com a operação de multiplicação (`*`):

```
5 * 0 = 0
5 * 1 = 5
5 * 2 = 10
...
5 * 10 = 50
```

Para o número `10` com a operação de divisão (`/`):

```
10 / 1 = 10
10 / 2 = 5
10 / 3 = 3.33
...
10 / 10 = 1
```

## Como funciona

O formulário (`<form id="number-form">`) dispara o evento `submit`, que é tratado em `tabuada.js`:

1. `event.preventDefault()` impede o recarregamento da página.
2. O número é lido com `valueAsNumber` e a operação com `select.value`.
3. Um laço `for` percorre de 0 a 10 (ou de 1 a 10 na divisão).
4. Um `switch` calcula o resultado conforme a operação escolhida.
5. Cada linha é adicionada à lista `<ul id="result-list">` com `textContent`.

## Possíveis melhorias

- Permitir que o usuário escolha o intervalo da tabuada (por exemplo, de 1 a 20)
- Exibir os símbolos `×` e `÷` na lista
- Adicionar estilos com CSS
- Adicionar testes para a lógica de cálculo

*Projeto desenvolvido para fins educacionais.*