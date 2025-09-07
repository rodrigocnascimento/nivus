perfeito — segue o **PROMPT único e definitivo** para gerar o **Módulo de Exames Médicos** com **todas as funcionalidades** que sugeri no primeiro desenho (sem nada “opcional”). **Tudo listado é obrigatório**. Não inclua relatórios agora (trataremos depois).

---

# PROMPT — Módulo **Exames Médicos** (completo, sem relatórios)

## Contexto do projeto (já existente)

* Monorepo com **apps/frontend (Vue 3 + Vite + TS + Tailwind + shadcn-vue)** e **apps/backend (NestJS + Prisma + PostgreSQL)**.
* **TypeScript** em toda a stack, **Biome** para lint/format.
* **Docker Compose** com Postgres; **backend em 8081**, **frontend em 8082** (**não alterar**).
* Clean Architecture / Clean Code. Cada módulo é isolado e pode ser removido apagando a pasta e o import no `app.module.ts` sem quebrar o build.

---

## Objetivo deste prompt

Criar o **Módulo de Exames Médicos** completo (sem relatórios), com:

1. **Cadastro manual** de tipos de exame, faixas de referência e resultados.
2. **Avaliação de status** (Normal ✅ / Limite 🚦 / Alterado ⚠️) baseada em faixas.
3. **Tendências/Histórico** por indicador e **painéis** (ex.: Lipídico).
4. **Métricas derivadas** (eAG, não-HDL, AIP, eGFR CKD-EPI 2021) exibidas e calculadas.
5. **Metas do usuário** por indicador (alvos personalizados).
6. **Regras de sinalização (FlagRule)** para padrões clínicos agregados.
7. **Anexos** (PDF/JPG/PNG) por resultado, com armazenamento (dev: local; prod-ready: provider configurável).
8. **Importação de dados** (CSV) com mapeamento de colunas.
9. **OCR básico de PDFs** para extrair valores; fluxo de revisão humana no front.
10. **Integrações preparadas** (hooks) para Apple Health/Google Fit e laboratórios (sem chaves reais, apenas conectores e mapeamentos).
11. **Notificações** quando novo resultado viola meta do usuário (canal interno do app; sem e-mail).
12. **Exportação** de histórico (CSV).
13. **Privacidade e avisos** (mensagens no front).

> **Relatórios (PDF/dashboards clínicos)** ficam fora deste prompt e serão feitos depois.

---

## Backend (NestJS) — `apps/backend`

### 1) Estrutura do módulo (obrigatória)

```
apps/backend/src/modules/exams/
  domain/
    entities/                # TestType, ReferenceRange, ExamResult, ExamPanel, PanelItem, DerivedMetric, UserGoal, FlagRule, ResultAttachment
    value-objects/           # Status, Condition, Sex, RangeSelector
  application/
    use-cases/
      create-test-type.usecase.ts
      list-test-types.usecase.ts
      create-reference-range.usecase.ts
      list-reference-ranges.usecase.ts
      create-exam-result.usecase.ts
      list-exam-results.usecase.ts
      get-trend-by-test-type.usecase.ts
      list-latest-by-panel.usecase.ts
      upsert-goal.usecase.ts
      list-goals.usecase.ts
      evaluate-flags.usecase.ts
      import-csv.usecase.ts
      ocr-parse-pdf.usecase.ts
      export-csv.usecase.ts
    services/
      evaluate-result-status.service.ts        # regra de status (5% margem para Limite)
      derived-metrics.service.ts               # eAG, non-HDL, AIP, eGFR
      range-selector.service.ts                # escolha de referência por sexo/idade/condição
      attachments.service.ts                   # storage (local em dev, provider interface)
      integrations.service.ts                  # hooks Apple Health/Google Fit/Labs (stubs)
      notifications.service.ts                 # eventos internos (resultado vs meta)
  infrastructure/
    prisma/
      exams.repository.ts                      # repositórios (tipos, ranges, resultados, painéis, metas, flags, anexos)
    storage/
      local.storage.adapter.ts                 # dev
      provider.interface.ts
    ocr/
      tesseract.adapter.ts                     # OCR básico
    parsers/
      pdf-lab-parser.ts                        # heurísticas simples
    mappers/
    dtos/
  presentation/
    controllers/
      exams-types.controller.ts                # /exams/types*
      exams-ranges.controller.ts               # /exams/types/:code/reference-ranges*
      exams-results.controller.ts              # /exams/results*, /exams/trends/:code
      exams-panels.controller.ts               # /exams/panels*, /exams/panels/:id/latest
      exams-goals.controller.ts                # /exams/goals*
      exams-flags.controller.ts                # /exams/flags/evaluate
      exams-import.controller.ts               # /exams/import/csv, /exams/import/ocr
      exams-export.controller.ts               # /exams/export/csv
    http/
      pipes-validators.ts
      interceptors.ts
      guards.ts                                 # placeholders compatíveis com o auth do app
  exams.module.ts
```

### 2) Prisma — modelos obrigatórios

Adicionar **todos** os modelos abaixo (sem remover nenhum):

* **TestType**: `id (cuid)`, `code (@unique)`, `name`, `unit`, `category`, `sampleType`, `method?`, `isCalculated (Bool @default(false))`, `notes?`, timestamps.
* **ReferenceRange**: `id`, `testTypeId (FK)`, `sex (enum: MALE|FEMALE|UNISEX)`, `ageMin (Int)`, `ageMax (Int)`, `condition (String)`, `low (Float)`, `high (Float)`, `source (String)`, timestamps.
* **ExamResult**: `id`, `userId (String)`, `testTypeId (FK)`, `value (Float)`, `unitSnapshot (String)`, `collectedAt (DateTime)`, `releasedAt (DateTime?)`, `labName (String?)`, `methodOverride (String?)`, `fasting (Boolean?)`, `notes (String?)`, timestamps.
* **ResultAttachment**: `id`, `examResultId (FK)`, `url (String)`, `mime (String)`, `size (Int)`, timestamps.
* **ExamPanel**: `id`, `name (String)`, `description (String?)`, timestamps.
* **PanelItem**: `id`, `panelId (FK)`, `testTypeId (FK)`, `order (Int)`.
* **UserGoal**: `id`, `userId (String)`, `testTypeId (FK)`, `targetLow (Float?)`, `targetHigh (Float?)`, `source (String)`, `active (Bool @default(true))`, timestamps.
* **FlagRule**: `id`, `name (String)`, `description (String?)`, `dsl (String)` (regra declarativa), `severity (enum: INFO|WARN|ALERT)`, `active (Bool @default(true))`, timestamps.

### 3) Regras e serviços obrigatórios

* **Range Selector**: escolher a `ReferenceRange` por `testType`, `sex`, `age`, `condition` (default “Geral”), priorizando a que melhor se encaixa.
* **Status** (`evaluate-result-status.service.ts`):

  * `NORMAL` se `low <= value <= high`
  * `LIMIT` se dentro de ±5% dos limites (sem ser NORMAL)
  * `ABNORMAL` caso contrário
    Retornar `{ status, rangeUsed }`.
* **Métricas Derivadas** (`derived-metrics.service.ts`):

  * **eAG** a partir de HbA1c: `eAG(mg/dL) = 28.7 * HbA1c - 46.7`
  * **não-HDL**: `Total - HDL`
  * **AIP**: `log10( (TG/88.57) / (HDL/38.67) )`  (conversões mg/dL→mmol/L)
  * **eGFR (CKD-EPI 2021)**: implementar fórmula para creatinina considerando sexo e idade (parâmetros vindo do perfil do usuário; até o módulo de perfil existir, aceitar `sex`/`age` por parâmetro).
* **Regras de Sinalização (FlagRule)** (`evaluate-flags.usecase.ts`): interpretar `dsl` simples (ex.: `TG>=200 && HDL<40`) e emitir flags por severidade.
* **Attachments**: salvar metadados no DB e o arquivo no **storage local** (dev). Expor interface para trocar provider (ex.: S3) sem mudar caso de uso.
* **Import CSV**: endpoint recebe CSV, tela de mapeamento de colunas no front, salva `ExamResult`.
* **OCR de PDF**: usar Tesseract adapter para extrair texto; parser heurístico identifica pares (exame, valor, unidade, datas). Exibir no front tela de **revisão/edição** antes de persistir.
* **Integrações (hooks)**: criar service com métodos stubs para Apple Health/Google Fit/Labs (sem chaves reais), e DTOs de mapeamento.
* **Notificações internas**: quando `ExamResult` salvo, comparar com `UserGoal`; se fora de meta, registrar **Notification** em memória ou tabela leve (`notifications` simples) e expor em endpoint `/exams/notifications` (listar não lidas).
* **Export CSV**: exportar resultados de um usuário por intervalo e/ou por `testType`.

### 4) Endpoints REST (obrigatórios)

**Tipos de Exame**

* `POST /exams/types`
* `GET  /exams/types?search=&category=&page=&pageSize=`

**Faixas de Referência**

* `POST /exams/types/:code/reference-ranges`
* `GET  /exams/types/:code/reference-ranges`

**Resultados**

* `POST /exams/results`
* `GET  /exams/results?userId=&testType=&from=&to=&limit=`
* `GET  /exams/trends/:code?userId=&from=&to=&limit=&sex=&age=&condition=`

**Painéis**

* `POST /exams/panels`
* `GET  /exams/panels`
* `POST /exams/panels/:id/items` (adicionar testType a painel)
* `GET  /exams/panels/:id/latest?userId=&sex=&age=&condition=`  (último valor por item + status, métricas derivadas aplicáveis)

**Metas**

* `PUT  /exams/goals/:testTypeCode`  (upsert meta do usuário)
* `GET  /exams/goals?userId=`

**Flags**

* `POST /exams/flags/evaluate`  (enviar último snapshot de indicadores → receber lista de flags)

**Anexos**

* `POST /exams/results/:id/attachments`  (upload e metadados)
* `GET  /exams/results/:id/attachments`

**Importação**

* `POST /exams/import/csv`   (recebe arquivo → retorna prévia parseada)
* `POST /exams/import/ocr`   (recebe PDF → retorna prévia parseada)

**Exportação**

* `GET  /exams/export/csv?userId=&from=&to=&testType=`

**Notificações**

* `GET  /exams/notifications?userId=&onlyUnread=1`
* `POST /exams/notifications/:id/read`

Validação via DTOs (`class-validator`) e pagination simples.

---

## Frontend (Vue 3 + Tailwind + shadcn-vue) — `apps/frontend`

### 1) Rotas (obrigatórias)

```
/exams                         -> ExamsHome.vue               (cards por painel; busca tipos; último valor + status)
/exams/new                     -> ExamResultForm.vue          (cadastro manual)
/exams/types                   -> TestTypeList.vue            (listar tipos)
/exams/types/new               -> TestTypeForm.vue            (criar tipo)
/exams/types/:code             -> TestTypeDetail.vue          (listar/criar ReferenceRanges)
/exams/:code                   -> ExamDetail.vue              (tendência, métricas derivadas, tabela histórica)
/exams/panels                  -> PanelList.vue               (listar painéis)
/exams/panels/new              -> PanelForm.vue               (criar painel)
/exams/panels/:id              -> PanelDetail.vue             (últimos valores por item; flags)
/exams/goals                   -> GoalList.vue                (minhas metas por indicador)
/exams/import                  -> ImportWizard.vue            (CSV/OCR com preview e mapeamento)
/exams/export                  -> ExportPage.vue              (baixar CSV por filtro)
/exams/notifications           -> NotificationsPage.vue       (listar alertas gerados)
```

### 2) Componentes (obrigatórios)

* `ExamCard.vue` — nome, último valor, unidade, data, **badge de status**.
* `ExamStatusBadge.vue` — cores pastel (dark mode compatível).
* `ExamTrendChart.vue` — gráfico de linha (biblioteca leve), **banda de referência** e **linhas de meta**.
* `DerivedMetricPills.vue` — exibir eAG, não-HDL, AIP, eGFR com tooltips explicativos.
* `ResultForm.vue` — campos do POST `/exams/results`; seleção de `TestType` com autocomplete; upload de anexos.
* `RangeBadge.vue` — exibe `low–high`, `sex/age/condition`, fonte.
* `PanelItemList.vue` — itens do painel com quick-status.
* `GoalEditor.vue` — definir metas por indicador (low/high).
* `FlagList.vue` — exibir flags avaliadas (INFO/WARN/ALERT).
* `ImportMapper.vue` — mapeamento CSV/OCR (coluna → campo).
* `NotificationBell.vue` + `NotificationList.vue`.

### 3) UX/Estilo (obrigatório)

* **Mobile-first**, respeitando **dark mode** (estratégia `class`).
* **Bottom Nav** com links para `/`, `/exams`, `/dashboard` (dashboard geral do app pode ser placeholder).
* **Toasts** de sucesso/erro (shadcn-vue).
* **Acessibilidade**: ícones + rótulos; não depender só de cor.

### 4) Integração com API

Criar `src/lib/api/exams.ts` com funções tipadas para **todos** os endpoints listados (types/ ranges/ results/ trends/ panels/ goals/ flags/ import/ export/ notifications).
Configurar `VITE_API_BASE_URL=http://localhost:8081`.

### 5) Privacidade & Avisos (obrigatório)

* Exibir banner/nota em páginas do módulo:
  “Informações educativas; não substituem consulta médica. Dados sensíveis tratados com cuidado.”

---

## Seeds (obrigatórios)

Criar seed inicial com:

* **TestTypes**: HbA1c, Glicose, Colesterol Total, LDL, HDL, Triglicerídeos, ALT, AST, Ureia, Creatinina, **eGFR (marcado como `isCalculated: true`)**, Albumina/Creatinina urinária, Ferritina, Vitamina D, Vitamina B12, Testosterona Total, Amilase, Lipase.
* **ReferenceRanges** adequadas (sexo/idade/condição “Geral”), usando valores de referência apresentados nos exames que discutimos (ajustar unidades).
* **ExamPanels**: “Perfil Lipídico” (Total, LDL, HDL, TG), “Glicemia” (Glicose, HbA1c, eAG derivada), “Função Renal” (Creatinina, eGFR, Ureia), “Hepático” (ALT, AST), “Vitaminas” (D, B12).
* **FlagRules**:

  * `name: "Dislipidemia aterogênica"`, `dsl: "TG>=200 && HDL<40"`, `severity: "WARN"`
  * `name: "Fígado sobrecarregado"`, `dsl: "ALT>=49 && TG>=200"`, `severity: "INFO"`
  * `name: "LDL acima da meta diabético"`, `dsl: "LDL>=100"`, `severity: "ALERT"`

---

## Definition of Done (obrigatório)

* **Backend**

  * `ExamsModule` isolado e importado no `app.module.ts`.
  * Prisma com **todos** os modelos descritos e migração aplicada.
  * Todos os **endpoints** funcionam (200), com validação (`class-validator`).
  * Serviços de **status**, **métricas derivadas**, **flags**, **attachments**, **import CSV**, **OCR PDF**, **integrações (stubs)**, **notificações** e **export CSV** implementados.
* **Frontend**

  * Todas as **rotas** listadas existem e são navegáveis.
  * `ExamsHome` mostra painéis, busca por tipos, últimos valores + status.
  * `ExamDetail` mostra **gráfico com banda de referência**, **metas** e **pílulas de métricas derivadas**.
  * `ImportWizard` permite upload CSV/PDF, mapeia campos, exibe preview e confirma criação de resultados.
  * `PanelDetail` exibe últimos valores por item + **flags**.
  * `GoalList/GoalEditor` permitem definir/alistar metas.
  * `NotificationsPage` lista alertas quando resultado viola meta.
  * `ExportPage` baixa CSV conforme filtros.
* **Qualidade/DevOps**

  * Biome `lint`/`format` passando.
  * Remover `modules/exams` + retirar import **não** quebra build.
  * `docker compose up` continua subindo Postgres + Backend:8081 + Frontend:8082.

---

## Exemplos de payloads (para guiar)

**Criar Tipo de Exame**

```json
POST /exams/types
{
  "code": "HB_A1C",
  "name": "Hemoglobina Glicada (HbA1c)",
  "unit": "%",
  "category": "Glicemia",
  "sampleType": "Sangue total",
  "method": "HPLC",
  "isCalculated": false,
  "notes": "NGSP certificado"
}
```

**Adicionar Faixa**

```json
POST /exams/types/HB_A1C/reference-ranges
{
  "sex": "UNISEX",
  "ageMin": 18,
  "ageMax": 120,
  "condition": "Geral",
  "low": 0.0,
  "high": 5.6,
  "source": "SBD 2024"
}
```

**Cadastrar Resultado**

```json
POST /exams/results
{
  "testTypeCode": "HB_A1C",
  "userId": "user-123",
  "value": 8.4,
  "unit": "%",
  "collectedAt": "2025-09-04T07:37:00-03:00",
  "releasedAt": "2025-09-04T13:08:00-03:00",
  "labName": "Laboratório X",
  "methodOverride": "HPLC",
  "fasting": true,
  "notes": "Cadastro manual"
}
```

**Avaliar Flags**

```json
POST /exams/flags/evaluate
{
  "userId": "user-123",
  "snapshot": {
    "LDL": 129,
    "HDL": 31,
    "TG": 293,
    "ALT": 49,
    "HB_A1C": 8.4
  }
}
```

---

> **Instruções finais:** implemente **exatamente** tudo acima, sem relatórios. Sem recursos fora do escopo. Mantenha portas **8081/8082**, TypeScript estrito e Biome ativo.
