# 🏆 Copa Tempo Real 2026

Aplicativo web para acompanhar a Copa do Mundo FIFA 2026 em tempo real, com atualização automática e dados oficiais.

## ✨ Funcionalidades

- **⚽ Partidas** — placares ao vivo com atualização automática a cada 30s
- **🗂 Grupos** — classificação dos 12 grupos em tempo real
- **🛡 Seleções** — perfil completo: elenco por posição, jogos e informações
- **👟 Artilharia** — ranking oficial de goleadores
- **🏟 Estádios** — 16 estádios oficiais
- **🎲 Simulador** — simule qualquer grupo (A a L)

## 🔧 Stack

- Next.js 14 (App Router)
- React 18
- API Routes (server-side, sem CORS)
- football-data.org + RapidAPI (fallback)

## 🚀 Rodar localmente

```bash
npm install
# copie .env.example para .env.local e preencha as chaves
npm run dev
```

Abra http://localhost:3000

## ☁️ Deploy

Veja **COMO-INSTALAR.md** para o passo a passo completo de publicação no Vercel.

## 🔑 Variáveis de ambiente

```
FOOTBALL_DATA_KEY=sua_chave
RAPIDAPI_KEY=sua_chave
RAPIDAPI_HOST=free-api-live-football-data.p.rapidapi.com
```

## 📊 Princípio

"Dado não verificado não existe." Todos os dados vêm de APIs oficiais. O simulador é claramente isolado e marcado como simulação.
