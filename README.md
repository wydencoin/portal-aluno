# portal-aluno — WydenCoin

Portal do Aluno em React + TypeScript (Vite). Responsável: **Felipe Lima e Pablo**.

```bash
cp .env.example .env.local   # preencha; VITE_USAR_MOCK=true roda sem API nem login
npm ci
npm run dev                  # http://localhost:5173
```

## Pastas

```
src/
  App.tsx                 rotas
  main.tsx
  styles/                 identidade visual: tokens.css (cores, fontes…) e global.css
  components/
    ui/                   componentes da identidade (Botao, Cartao, ValorWc…) — veja docs/IDENTIDADE-VISUAL.md
    layout/               LayoutAluno (cabeçalho + menu) e RotaProtegida (exige login)
    dominio/              CartaoBeneficio, ItemExtrato, Voucher (QR code)
  pages/                  uma tela por arquivo + paginas.css
  services/               aluno.ts (chamadas à API) e auth.ts (Supabase)
  mocks/dados.ts          dados de exemplo usados com VITE_USAR_MOCK=true
  contexts/               saldo compartilhado entre o cabeçalho e as telas
  hooks/useCarregar.ts    carregando / erro / recarregar
  lib/                    api, supabase, config, formatar, ciclo, dominio, estilo
  conteudo/               textos das regras em linguagem de aluno
  types/dominio.ts        tipos (espelham o banco em camelCase)
  routes/caminhos.ts      endereços das telas
docs/
  IDENTIDADE-VISUAL.md
  design/                 mock-ups exportados do canvas
public/_redirects         faz o Cloudflare Pages servir o index.html em qualquer rota
```

## Telas

| Rota | Tela | API |
| --- | --- | --- |
| `/login` | Entrar com link no e-mail institucional | Supabase `signInWithOtp` |
| `/` | Início: saldo, atalhos, últimas movimentações | `GET /alunos/me/saldo`, `/alunos/me/extrato`, `/beneficios` |
| `/extrato` | Extrato com filtro | `GET /alunos/me/extrato` |
| `/como-ganhar` | Regras ativas e próximas ações ESG | `GET /regras`*, `GET /acoes-esg`* |
| `/catalogo` | Catálogo com busca e filtros | `GET /beneficios` |
| `/catalogo/:id` | Resgatar (inclui saldo insuficiente) | `POST /resgates` |
| `/resgates` | Vouchers com QR code e cancelamento | `GET /resgates`*, `POST /resgates/:id/cancelar` |

\* Rotas propostas, ainda fora do `openapi.yaml`, assim como `GET /alunos/me` (nome do aluno). Estão marcadas como "(proposta)" em `src/services/aluno.ts`. O formato das respostas segue `src/types/dominio.ts`: combine com a equipe da API.

No 1º acesso, o `LayoutAluno` chama `POST /alunos/me/carteira` (a API deve ignorar se a carteira já existir).

Deploy: Cloudflare Pages ligado a este repositório (build `npm run build`, saída `dist`). Cada pull request ganha uma prévia.
