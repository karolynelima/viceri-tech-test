## Arquitetura do MFE Agenda

Este micro front-end (MFE) segue uma organização para facilitar manutenção, escalabilidade e reutilização entre outros MFEs.

### Estrutura de Pastas

```
src/
  app/
    pages/              // Feature pages (Schedule)
      schedule/
        components/     // Componentes específicos da feature
        schedule.component.*
    shared/             // Código compartilhado (models, services, utils)
      classes/
      services/
      utils/
      index.ts          // Barrel de exportações
```

### Convenções
- Usamos aliases definidos em `tsconfig.json`:
  - `@app/*` -> `src/app/*`
  - `@shared/*` -> `src/app/shared/*`
  - `@pages/*` -> `src/app/pages/*`
- Cada feature possui um diretório em `pages` com seus componentes internos.
- Modelos (classes/interfaces) ficam em `shared/classes`.
- Serviços singleton ou compartilháveis em `shared/services`.
- Funções utilitárias puras em `shared/utils`.

### Barrels
`shared/index.ts` agrega exportações para reduzir caminhos complexos e facilitar refatorações.

### Próximos Passos Sugeridos
1. Adicionar ESLint + Prettier para padronização.
2. Criar testes unitários para `AgendaSharedService` e `DateUtils`.
3. Considerar dividir `AgendaEvento.map` em função pura para tornar imutável.
4. Implementar armazenamento e recuperação inicial do `localStorage` no bootstrap.

### Contato
Em caso de dúvidas sobre a arquitetura, documente novas decisões diretamente neste arquivo.
