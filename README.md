## Tradutor – Aplicação Web de Tradução de Texto

Aplicação web desenvolvida em React para tradução de textos entre diferentes idiomas, utilizando a API pública **MyMemory**.  
O projeto é leve, responsivo e já está preparado para deploy no **GitHub Pages**.

---

## Tecnologias utilizadas

- **React** (Vite)
- **Tailwind CSS 4**
- **i18next** e **react-i18next** (i18n da interface)
- **MyMemory Translation API** (tradução de textos do usuário)
- **GitHub Actions** (fluxo de deploy para GitHub Pages)

---

## Funcionalidades

- Seleção de **idioma de origem** e **idioma de destino**.
- Área de texto para digitar o conteúdo a ser traduzido.
- Botão **“Traduzir”** com:
  - Estado de **carregamento** (spinner + mensagem).
  - Tratamento de **erros** com mensagem amigável.
- Exibição da **tradução** com mensagens de estado (“A tradução aparecerá aqui”, etc.).
- Botão para **inverter idiomas** (swap) com bloqueio durante o loading.
- Interface preparada para **i18n** (português e inglês já configurados para a UI).

---

## Estrutura do projeto (resumo)

- `src/App.jsx` – Componente raiz da aplicação.
- `src/main.jsx` – Ponto de entrada, inicializa React e i18n.
- `src/components/Header.jsx` – Cabeçalho com o título (i18n).
- `src/components/TextTranslate.jsx` – Componente principal de tradução.
- `src/components/Footer.jsx` – Rodapé com créditos (i18n).
- `src/hooks/useTranslator.js` – Hook que concentra a lógica de tradução.
- `src/services/translateApi.js` – Serviço responsável pela chamada à API MyMemory.
- `src/i18n.js` – Configuração do i18next / react-i18next.
- `src/index.css` – Configuração do Tailwind 4 e estilos globais.

---

## Como rodar o projeto localmente

### Pré-requisitos

- **Node.js** (versão LTS recomendada)
- **npm** (ou outro gerenciador de pacotes compatível)

### Passos

1. Clonar o repositório:

   ```bash
   git clone https://github.com/<seu-usuario>/tradutor.git
   cd tradutor
   ```

2. Instalar as dependências:

   ```bash
   npm install
   ```

3. Rodar em ambiente de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Acessar no navegador:

   - Normalmente em `http://localhost:5173` (ou porta exibida pelo Vite).

---

## Build para produção

Para gerar a versão otimizada para produção:

```bash
npm run build
```

Os arquivos finais ficarão na pasta `dist/`.

Você pode testar o build localmente com:

```bash
npm run preview
```

---

## Deploy no GitHub Pages

O projeto já está configurado para ser publicado no **GitHub Pages** usando **GitHub Actions**.

> **Importante:** este README assume que o repositório no GitHub se chama `tradutor`.  
> Se você usar outro nome de repositório, ajuste o campo `base` no `vite.config.js`.

### 1. Subir o código para o GitHub

1. Criar o repositório no GitHub (ex.: `tradutor`).
2. Adicionar o repositório remoto e enviar o código:

   ```bash
   git init
   git remote add origin https://github.com/<seu-usuario>/tradutor.git
   git add .
   git commit -m "feat: primeira versão do tradutor"
   git push -u origin main
   ```

> Ajuste o nome da branch (`main`/`master`) se necessário.

### 2. Configuração do Vite para GitHub Pages

No arquivo `vite.config.js`, o campo `base` já está configurado como:

```js
base: '/tradutor/',
```

Se o seu repositório tiver outro nome (por exemplo, `meu-tradutor`), altere para:

```js
base: '/meu-tradutor/',
```

### 3. Workflow de deploy (GitHub Actions)

Foi criado um workflow em `.github/workflows/deploy.yml` que:

- Roda em cada push na branch `main`.
- Instala as dependências.
- Executa `npm run build`.
- Publica o conteúdo de `dist/` no GitHub Pages.

Você só precisa:

1. Ir em **Settings → Pages** no repositório.
2. Em **Build and deployment**, selecionar:
   - **Source**: “GitHub Actions”.
3. Salvar.

Após o próximo push na branch configurada, o GitHub Actions vai rodar o workflow e publicar o site.

O endereço final será:

- `https://<seu-usuario>.github.io/tradutor/`

Ou, se o repositório tiver outro nome:

- `https://<seu-usuario>.github.io/<nome-do-repositorio>/`

---

## Personalização

- **Idiomas da interface (i18n)**  
  - Os textos da interface estão definidos em `src/i18n.js`.  
  - Você pode adicionar mais idiomas e chaves conforme necessário.

- **Idiomas de tradução**  
  - A lista de idiomas usados na tradução está no componente `TextTranslate` (array `languages`).  
  - É possível adicionar/remover idiomas facilmente.

- **Estilos e tema**  
  - As cores e fonte base estão definidas em `src/index.css` via `@theme` (Tailwind 4).  
  - Ajuste as variáveis (`--color-*`, `--font-sans`) para personalizar o visual.

---

## Licença

Defina aqui a licença do seu projeto (por exemplo, MIT) ou ajuste conforme sua necessidade.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
