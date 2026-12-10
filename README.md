# movly.saúde — Portal do parceiro

Frontend Vite/React para clínicas e consultórios da vertical **saúde** (`movlyVertical: health` na rede). Usa a mesma **acaf-api** e login de parceiro que o portal academia (`acaf-partner`), com filtro `?vertical=health` em todas as requisições autenticadas.

## Desenvolvimento

```bash
cd acaf-saude-partner
npm install
# API local (ex.: acaf-api na porta 8787)
npm run dev
```

- URL padrão: `http://127.0.0.1:5177`
- Variáveis: `VITE_API_PROXY_TARGET` (proxy `/api`), `VITE_MOVLY_VERTICAL=health` (default implícito no build deste app)

## Operação (MVP)

1. No **acaf-adm**, crie ou edite uma rede com vertical **Saúde (movly.saúde)** e cadastre unidades (sem UI de planos de assinatura).
2. No portal: **Agenda** (grade semanal + exceções) → **Diárias** (preço por janela/dia/especialidade) → **Atendimento** (check-in de diária, igual academia).
3. Horários com vaga na agenda alimentam, na fase 2 do app, `GET /units/:unitId/modality-availability` e reservas.

## Deploy

- Subdomínio próprio (ex. `parceiro-saude…`) apontando para o build estático deste app.
- Garantir `api-config.js` / `VITE_API_URL` para a mesma API de produção do parceiro academia.
- Redes saúde devem ter `movlyVertical: health`; usuários só veem unidades dessa vertical.

## Smoke manual

| Passo | Esperado |
|-------|----------|
| Login com usuário de rede `health` | Bootstrap/portal só com unidades saúde |
| Agenda: criar slot semanal + exceção | Persiste via API `modality-slots` / overrides |
| Diárias: faixa por horário + especialidade | Salva `dailyPassPricingRules` |
| Atendimento: validar código diária | Mesmo fluxo `check-ins/validate` da academia |
| Rede fitness no portal academia (`vertical=fitness`) | Regressão: planos e unidades gym intactos |

## Spec automatizada (API)

```bash
cd ../acaf-api && npm test -- movly-vertical
```