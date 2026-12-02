# Sistema de Gerenciamento Acadêmico – React (Aula 12)

Primeira versão em React + Vite do Sistema de Gerenciamento Acadêmico.
Disciplina: Programação Web I – UNIVEST.

## Como executar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/
```

## Respostas da atividade

**2.** Node.js: `node --version` (registrar a versão instalada na sua máquina).
1. Para executar o Vite, o npm e as ferramentas de desenvolvimento (servidor local e build).
2. Não. Aqui o Node.js é apenas o ambiente de ferramentas; o React roda no navegador.

**3.** O npm instala e gerencia as dependências (React, Vite) e executa os scripts do projeto.

**9.** 1) `scripts` define comandos executáveis com `npm run`. 2) Em `dependencies` (produção) e `devDependencies` (desenvolvimento).

**10.** `npm run dev` procura o script `dev` no package.json, que é `vite`; então inicia o servidor de desenvolvimento do Vite.

**11.** O `root` é o ponto de montagem: o React renderiza toda a aplicação dentro dele.

**12.** O `main.jsx` pega o `<div id="root">` do index.html e renderiza o `App` nele com `createRoot`.

**13.** Componentes React começam com maiúscula para o React distingui-los de tags HTML (`<App />` vs `<div>`).

**16.** O Vite (Hot Module Replacement).

**19.** As chaves `{ }` inserem expressões JavaScript dentro do JSX.

**21.** O Fragment agrupa elementos sem criar uma tag extra no DOM.

**22.** Envolver em um único elemento pai ou Fragment:
```jsx
return (
  <>
    <h1>Sistema</h1>
    <p>Acadêmico</p>
  </>
);
```

**23.** `class` é palavra reservada do JavaScript; no JSX usa-se `className`.

**26.** Em React temos uma SPA: há um único `index.html` e as telas são componentes trocados via JavaScript, em vez de vários arquivos HTML (MPA).

**40.** Continuam: mobile-first, media queries, Flexbox/Grid, unidades relativas (`rem`, `fr`), HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`) e CSS.

**47.** 1) `map()` percorre o array e cria um novo array com o resultado de cada item (aqui, elementos `<li>`). 2) Não, o array original não é alterado. 3) Um elemento `<li>` com o nome do aluno.

**48.** A `key` identifica cada item da lista de forma única, ajudando o React a atualizar apenas o que mudou.

**53.** O operador ternário (`condição ? a : b`).

**54.** Na Aula 10 o DOM era manipulado manualmente (imperativo); no React descrevemos a interface (declarativo) e o React atualiza o DOM.

**55.** O DOM exige criar o elemento, definir o texto e inseri-lo passo a passo; o JSX declara diretamente como a interface deve ficar.

**56.** `class` gera alerta no console (usar `className`).
**57.** Em JSX toda tag deve ser fechada: `<input />`.
**58.** `totalAlunos` sem chaves é texto literal; `{totalAlunos}` exibe o valor da variável.

**59.** Componentes usam PascalCase (`App`); minúsculo é tratado como tag HTML.

**61.** No console do navegador (DevTools) e no terminal onde o Vite está rodando.

**63.** 1) `dist` contém a versão otimizada para produção (build). 2) Não; o desenvolvimento é feito em `src/`.
**64.** Alterações em `src/`; `dist/` é regenerada a cada build.

**65.** `npm install`.
**66.** `npm run dev`.

**67.** Dois elementos irmãos sem pai. Solução: Fragment `<>...</>` ou um elemento pai.
**68.** Trocar por `className="card"`.
**69.** Faltam as chaves: `<p>{nome}</p>`.
**70.** Falta a propriedade `key`: `<li key={aluno.id}>`.
**71.** Verificar se o terminal está dentro da pasta do projeto (`cd sistema-academico-react`), onde está o package.json.

### Questões teóricas (72)

1. SPA = Single Page Application (aplicação de página única).
2. MPA carrega uma nova página HTML a cada navegação; SPA carrega uma única página e atualiza o conteúdo dinamicamente.
3. React é uma biblioteca JavaScript para construir interfaces com componentes.
4. Não, React é escrito em JavaScript e depende dele.
5. Uma função que retorna JSX e representa parte reutilizável da interface.
6. Fornecer o ambiente para rodar npm e Vite.
7. Instalar dependências e executar scripts.
8. Descrever o projeto: nome, scripts e dependências.
9. Pasta onde ficam as dependências instaladas.
10. Servidor de desenvolvimento rápido e ferramenta de build.
11. Inicia o servidor de desenvolvimento.
12. É a página HTML única que contém o `root` e carrega o `main.jsx`.
13. É onde o React monta a aplicação.
14. Ponto de entrada: renderiza o `App` no `root`.
15. Componente principal que contém a estrutura da interface.
16. JSX é uma sintaxe que mistura marcação parecida com HTML dentro do JavaScript.
17. Porque `class` é palavra reservada do JavaScript.
18. Agrupar elementos sem adicionar nós extras ao DOM.
19. Usando chaves: `{variavel}`.
20. Identificar cada item de forma única.
21. Transformar o array de alunos/cursos em itens `<li>`.
22. Não, o CSS continua necessário para o visual.
23. Sim, continuam válidos.
24. Porque o estado ainda não foi apresentado; os dados são constantes.
25. Componentização (criar componentes separados e usar props), preparando para estado.

## Estrutura

```
sistema-academico-react/
├── package.json
├── index.html
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx
```
