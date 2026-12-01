# Hub Conversão Itacaré - Demo + CRM

Stack leve: **Vite (static multi-page) + Bootstrap 5 via CDN**. Sem backend. Pronto para GitHub/Vercel.

## O que tem

- `/index.html` — home com links.
- `/turista.html` — demo fluxo turista (QR → horário → dados → confirmação).
- `/parceiro.html` — demo painel parceiro (KPIs, reservas, QR dinâmico).
- `/qr.html` — mock de QR físico/placement.
- `/crm.html` — CRM Itacaré reaproveitado (localStorage) para gestão de leads/pre-venda.

## Rodar local

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Deploy GitHub + Vercel

1. Criar repo no GitHub e subir a pasta `app/` (ou a raiz do projeto).
2. Na Vercel: **Add New Project** → importar repo.
3. Se subir só `app/`, framework detecta Vite. Build: `npm run build`. Output: `dist`.
4. Se subir a raiz, configure Root Directory para `app`.

## CRM

- O CRM usa `localStorage` no navegador (dados ficam no dispositivo/browser).
- Importa `prospeccao-itacare-leads.csv` manualmente pela tela de Importar, ou use backup JSON.
- Para pré-venda do Hub, use o campo **Abordagem/Notas/Status** e importe a lista `../data/leads-p1-p2-pre-venda.csv` quando quiser trabalhar só P1/P2.

## Observação

Demo é para validação comercial. Não tem auth real de produção, pagamento real, calendário real ou backend multiusuário.