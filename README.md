# Outsera desafio Pior Filme Front-end

Aplicação em Angular que mostra os indicados e vencedores do Golden Raspberry Awards (categoria Pior Filme), com os dados da API `https://challenge.outsera.tech/api/movies`.

## Telas

- **Dashboard**: anos com mais de um vencedor, os três estúdios com mais vitórias, produtores com maior e menor intervalo entre vitórias e busca de vencedores por ano

- **List**: lista de filmes com paginação e filtros por ano e vencedor

## Requisitos

- Node.js 16.10 ou superior (desenvolvido com a versão 22)
- Google Chrome, usado para rodar os testes

## Como executar

```
npm install
npm start
```

Acesse `http://localhost:4200`.

## Como rodar os testes unitários

```
npm test
```

Se não tiver o Chrome pode usar o Edge. Antes dos testes, copie e cole no terminal e execute:

```
$env:CHROME_BIN = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
```

## Estrutura

- `src/app/dashboard`: tela do dashboard, com um componente para cada painel
- `src/app/lista-filmes`: tela da lista de filmes
- `src/app/filmes`: modelos e serviço que consulta a API
- `src/environments`: URL da API