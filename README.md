# Viceri Tech Test — Microfrontends Angular 18

Projeto monorepo com uma aplicação Host (Shell) e múltiplos Microfrontends (MFEs) em Angular 18, integrados via Module Federation. Inclui páginas de Agenda, Pessoas, Planos e componentes compartilhados (biblioteca visual).

## Sumário
- Visão geral e arquitetura
- Estrutura do repositório
- Tecnologias utilizadas
- Pré-requisitos
- Como instalar e rodar (local)
- Portas e endpoints
- Build e produção
- Testes, Lint e Formatação
- Componentes compartilhados (mfe-shared)
- Dicas de desenvolvimento e troubleshooting

---

## Visão geral e arquitetura
O projeto é composto por:
- host-shell (porta 4200): Aplicação container que orquestra e carrega os MFEs.
- mfe-home (4201): Página inicial com integrações e widgets.
- mfe-pessoas (4202): Cadastros e listagens de pessoas.
- mfe-agenda (4203): Agenda com visões de mês/semana/dia, criação de eventos.
- mfe-planos (4204): Planos e objetivos (WIP).
- mfe-shared (4300): Biblioteca de UI compartilhada (DataTable, PageHeader, Snackbar etc.), exposta via Module Federation.

Comunicação entre os apps é feita pela rede local do navegador usando remoteEntry.js de cada MFE, configurado no manifest do Shell (`host-shell/public/mf.manifest.json`).

## Estrutura do repositório
```
/ (raiz)
├─ host-shell/
├─ mfe-home/
├─ mfe-pessoas/
├─ mfe-agenda/
├─ mfe-planos/
├─ mfe-shared/
└─ package.json (scripts utilitários para instalar/rodar tudo)
```

## Tecnologias utilizadas
- Angular 18 (standalone components)
- @angular-architects/module-federation 18 (Webpack Module Federation)
- PrimeNG 18 e @primeng/themes, PrimeIcons
- RxJS 7.8
- TailwindCSS (no host-shell)
- TypeScript 5.5

Extras implementados durante o desenvolvimento:
- reCAPTCHA (renderização explícita via script) no fluxo de login do mfe-home
- Fluxos fake de MFA (OTP) e recuperação de senha (mfe-home)
- Componentes compartilhados remotos: DataTable, Snackbar, PageHeader

## Pré-requisitos
- Node.js 18 LTS (recomendado) ou superior
- npm 9+
- Navegador moderno (Chrome/Edge/Firefox)

Verifique a versão instalada:
```cmd
node -v
npm -v
```

## Como instalar e rodar (local)
Há duas formas: via scripts da raiz (recomendado) ou iniciando cada projeto separadamente.

### 1) Rodar tudo pela raiz
Na pasta do repositório:
```cmd
npm install
npm run install-all
npm run serve-all
```
Isso abrirá os serviços nas portas padrão (veja tabela mais abaixo). A aplicação Host ficará disponível em:
- http://localhost:4200

Observação: se preferir, você também pode iniciar tudo a partir do Shell com o agregador de MFEs:
```cmd
cd host-shell
npm run run:all
```

### 2) Rodar cada app manualmente
Em terminais separados (ordem sugerida):
```cmd
cd host-shell && npm install && npm start
cd mfe-home && npm install && npm start
cd mfe-pessoas && npm install && npm start
cd mfe-agenda && npm install && npm start
cd mfe-planos && npm install && npm start
cd mfe-shared && npm install && npm start
```

Para Tailwind no Shell (opcional em dev, útil ao editar estilos):
```cmd
cd host-shell
npm run dev:tailwind
```

## Portas e endpoints
- host-shell: http://localhost:4200
- mfe-home: http://localhost:4201
- mfe-pessoas: http://localhost:4202
- mfe-agenda: http://localhost:4203
- mfe-planos: http://localhost:4204
- mfe-shared: http://localhost:4300

O manifest que mapeia os remotes fica em `host-shell/public/mf.manifest.json`.

## Build e produção
Para gerar build de um app específico:
```cmd
cd mfe-agenda
npm run build
```
Repita para cada MFE e para o Shell conforme necessário.

Geração do CSS do Tailwind do Shell (produção):
```cmd
cd host-shell
npm run build:tailwind
```

Os artefatos de build serão gerados em `dist/` de cada projeto. A estratégia de deploy pode hospedar o Shell e servir os MFEs por domínios/subcaminhos distintos, bastando publicar os `remoteEntry.js` acessíveis pelas URLs configuradas no manifest.

## Testes, Lint e Formatação
- Testes unitários:
```cmd
cd mfe-agenda
npm test
```
- Lint (onde disponível):
```cmd
cd mfe-agenda
npm run lint
```
- Formatação (Prettier, onde disponível):
```cmd
cd mfe-agenda
npm run format
```

## Componentes compartilhados (mfe-shared)
O projeto `mfe-shared` expõe componentes via Module Federation. Principais exposições:
- `./DataTableComponent`
- `./SharedSnackbarHostComponent` e `./SharedSnackbarService`
- `./PageHeaderComponent` (título, subtítulo, busca e botão primário)

Exemplo de consumo remoto (padrão):
```ts
import { loadRemoteModule } from '@angular-architects/module-federation';

const m = await loadRemoteModule({
  type: 'module',
  remoteEntry: 'http://localhost:4300/remoteEntry.js',
  exposedModule: './PageHeaderComponent',
});
const ref = viewContainer.createComponent(m.PageHeaderComponent).instance;
ref.title = 'Pessoas';
ref.subtitle = 'Cadastro e controle';
ref.searchChange.subscribe((term: string) => { /* ... */ });
ref.primary.subscribe(() => { /* ... */ });
```

Dica: você também pode criar um “host wrapper” local (standalone component) que encapsula o carregamento remoto e expõe Inputs/Outputs idênticos ao componente compartilhado. Isso simplifica o uso no template.

## Dicas de desenvolvimento e troubleshooting
- Conflito de portas: altere as portas nos scripts `serve:*` da raiz ou rode um app por vez.
- Remote não carrega: confirme o `remoteEntry.js` no navegador e o `mf.manifest.json` do Shell.
- CSS/Tailwind no Shell: se editar `host-shell/src/tailwind.css`, rode `npm run dev:tailwind` para rebuildar o CSS.
- PrimeNG/Angular versões: todos os pacotes estão alinhados com Angular 18; evite instalar libs com peer deps incompatíveis.
- reCAPTCHA (mfe-home): o widget é renderizado via script explícito. Caso não apareça, verifique o carregamento do script no console e o atributo `data-sitekey`.

## Próximos passos
- Padronizar o consumo do `PageHeaderComponent` em todas as MFEs (ex.: Pessoas, Planos, Agenda)
- Unificar notificações com o `SharedSnackbarService`
- Melhorias de acessibilidade e testes e2e
- Automatizar build e deploy por app (CI/CD)

---

Qualquer dúvida ou sugestão, abra uma issue ou entre em contato.
