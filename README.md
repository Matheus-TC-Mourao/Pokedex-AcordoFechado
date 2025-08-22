# Pokédex – Next.js + PokéAPI

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![PokéAPI](https://img.shields.io/badge/API-PokéAPI-FD1D1D?style=for-the-badge&logo=pokemon&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/UI-shadcn/ui-000000?style=for-the-badge)

---

## Objetivo do Projeto
O objetivo deste projeto é construir uma **Pokédex** utilizando **Next.js**, integrando a **PokéAPI** para listar, detalhar os pokémons.


---

## Descrição
A aplicação consiste em:
- **Página inicial** com listagem dos pokémons.
- **Busca por nome**.
- **Página de detalhes** de cada pokémon (com nome, tipos, habilidades e estatísticas).
- **Skeletons de carregamento** para lista e página de detalhes.

---

## Backend dentro do Next.js
O backend foi implementado no **próprio Next.js**.

Foi pensado dessa forma por ser um projeto simples, no entanto para algo mais robusto é viável a separação do backend, principalmente pela transformação e tratamento de dados.

---

## Como Executar o Projeto

### Pré-requisitos
- **Node.js** versão 18+
- **npm** ou **yarn**

### 🔧 Passos
1. Clone o repositório:
   ```bash
   git clone https://github.com/Matheus-TC-Mourao/Pokedex-AcordoFechado.git
   cd Pokedex-AcordoFechado

2. Instale as dependências:
   ```bash
   npm install
   # ou
   yarn install

3. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   # ou
   yarn dev

4. Acesse a aplicação no navegador:
   ```bash
   http://localhost:3000

---

## Acessando o Backend

Você pode testar os endpoints diretamente no **Thunder Client**, **Postman** ou qualquer cliente HTTP.

### Endpoints Principais

1. **Listar Pokémons**
   ```bash
   GET http://localhost:3000/api/pokemons

2. **Detalhes de um Pokémon**
   ```bash
    GET http://localhost:3000/api/pokemons/:nameOrId

- Substitua `:nameOrId` pelo **nome** ou **ID** do pokémon.
- Retorna dados padronizados com informações como: nome, tipos, habilidades, stats e imagem oficial.

---

## Ideias de Melhorias

- **Tempo de carregamento**.
- **Filtro por tipo**.
- **Paginação completa** da PokéAPI (carregar todos os pokémons com paginação).
- **Favoritar pokémons**:
  - Botão de estrela para marcar favoritos.
  - Página dedicada para visualizar somente os favoritos.
- **Cache de dados** para reduzir chamadas repetidas à PokéAPI.

## Preview

### Página Inicial
![Pokédex Lista](/public/pokedex-laptop.png)

### Página de Detalhes
![Pokédex Detalhe](/public/pokedex-details.png)
