# TreeFin

Aplicação Angular para planejamento financeiro mensal.

## Funcionalidades

- **Calcular custos essenciais** (moradia, alimentação, etc.)
- **Distribuir o restante da receita** entre investimento, gastos não-essenciais e reserva para imprevistos
- **Salvar planejamentos** e visualizar histórico
- Interface intuitiva e responsiva

## Estrutura do Projeto

- **Entrypoint:** [`src/main.ts`](src/main.ts)
- **HTML/CSS base:** [`src/index.html`](src/index.html), [`src/styles.css`](src/styles.css)
- **Módulos e Rotas:** [`AppModule`](src/app/app.module.ts), [`AppRoutingModule`](src/app/app-routing.module.ts)
- **Componentes:**
  - [`PanelComponent`](src/app/components/panel/panel.component.ts) — painel principal
  - [`PanelEssentialsComponent`](src/app/components/panel-essentials/panel-essentials.component.ts) — custos essenciais
  - [`PlanejamentoComponent`](src/app/components/planejamento/planejamento.component.ts) — formulário de planejamento
  - [`PlanejamentosTableComponent`](src/app/components/planejamentos-table/planejamentos-table.component.ts) — histórico
  - [`HeaderComponent`](src/app/components/header/header.component.ts), [`FooterComponent`](src/app/components/footer/footer.component.ts)
  - [`AboutComponent`](src/app/components/about/about.component.ts) — sobre o app
- **Serviços:**
  - [`PlanejamentosService`](src/app/services/planejamentos.service.ts) — comunicação com API REST (`http://localhost:3000/planejamentos`)
  - [`EssencialService`](src/app/services/essencial.service.ts) — compartilhamento de dados essenciais via BehaviorSubject
- **Modelo:** [`Planejamento`](src/app/classes/planejamento.ts)
- **Configuração:** [`package.json`](package.json), [`angular.json`](angular.json), [`tsconfig.json`](tsconfig.json)
- **Dados para API fake:** [`db.json`](db.json), [`dados/db.json`](dados/db.json)
- **Imagens/Assets:** `src/assets/images/` (exemplo: `src/assets/images/logos/logotreefin.png`)

## Requisitos

- [Node.js](https://nodejs.org/) (>= 18 recomendado)
- npm
- [Angular CLI](https://angular.io/cli) (opcional, para usar comandos `ng`)
- [json-server](https://github.com/typicode/json-server) (API REST fake, pode usar via npx)

## Instalação e Execução

1. **Instale as dependências:**

   ```sh
   npm install
   ```

2. **Inicie o backend fake (json-server):**

   ```sh
   npx json-server --watch dados/db.json --port 3000
   ```

   - O serviço [`PlanejamentosService`](src/app/services/planejamentos.service.ts) utiliza `http://localhost:3000/planejamentos`.
   - Se não existir a coleção `planejamentos` em [`db.json`](db.json), adicione manualmente:

     Exemplo mínimo:

     ```json
     {
       "planejamentos": []
     }
     ```

3. **Inicie o frontend Angular:**
   ```sh
   npm start
   ```
   ou, se usar Angular CLI:
   ```sh
   ng serve
   ```

## Observações

- O projeto utiliza [json-server](https://github.com/typicode/json-server) apenas para simular uma API REST local.
- Para dúvidas sobre estrutura, consulte os comentários nos arquivos principais.
- Imagens e logos estão em `src/assets/images/`.

---

**TreeFin** — Planeje seu mês, invista
