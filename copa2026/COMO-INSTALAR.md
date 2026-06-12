# 🏆 Copa Tempo Real 2026 — Guia de Instalação

Este guia te leva do zero ao site no ar, **de graça e atualizando sozinho**. Não precisa saber programar. Siga na ordem.

---

## ✅ O que você vai ter no final

- Site da Copa 2026 no ar, com endereço próprio (ex: `copa2026.vercel.app`)
- **Atualização automática a cada 30 segundos** — sem gastar crédito do Claude
- Partidas ao vivo, grupos, seleções (com elenco), artilharia, estádios e simulador

---

## 🎯 Passo 1 — Criar conta no GitHub (guarda o código)

1. Acesse **https://github.com/signup**
2. Crie uma conta gratuita (email + senha)
3. Confirme o email

---

## 🎯 Passo 2 — Subir o projeto no GitHub

**Opção mais fácil (pelo site, sem instalar nada):**

1. No GitHub, clique no **+** (canto superior direito) → **New repository**
2. Nome: `copa-2026` → deixe **Public** → clique **Create repository**
3. Na página seguinte, clique em **"uploading an existing file"**
4. **Arraste TODOS os arquivos e pastas** desta entrega para a área de upload
   - Importante: mantenha a estrutura de pastas (app/, lib/, etc.)
5. Clique em **Commit changes**

---

## 🎯 Passo 3 — Publicar no Vercel (coloca no ar de graça)

1. Acesse **https://vercel.com/signup**
2. Clique em **"Continue with GitHub"** (conecta sua conta)
3. No painel, clique em **Add New… → Project**
4. Encontre o repositório **copa-2026** → clique em **Import**
5. **ANTES de clicar em Deploy**, abra **"Environment Variables"** e adicione as 3 chaves:

   | Name | Value |
   |------|-------|
   | `FOOTBALL_DATA_KEY` | `fb2c2734abde4296bd1b089b43e7d96e` |
   | `RAPIDAPI_KEY` | `59e1eccd8fmshaf267cff10bffc7p1efd38jsnc47ae4efe240` |
   | `RAPIDAPI_HOST` | `free-api-live-football-data.p.rapidapi.com` |

6. Clique em **Deploy** e aguarde ~1 minuto
7. Pronto! O Vercel mostra o link do seu site 🎉

---

## 🎯 Passo 4 — Usar

- Abra o link que o Vercel gerou (funciona no celular e no computador)
- O site **atualiza sozinho** a cada 30 segundos nas telas de Partidas e Grupos
- Pode adicionar à tela inicial do celular como um app

---

## 💰 Quanto custa?

**R$ 0.** Tudo gratuito:
- GitHub: grátis
- Vercel: grátis (plano Hobby)
- football-data.org: grátis (10 requisições/min)
- RapidAPI: grátis (plano Free)

E o melhor: **não gasta nenhum crédito do Claude** — o site funciona sozinho.

---

## ❓ Problemas comuns

**"Os dados não aparecem"**
→ Confira se as 3 Environment Variables foram coladas certas no Vercel. Depois vá em Deployments → clique nos 3 pontinhos → Redeploy.

**"Quero mudar algo no site"**
→ Edite o arquivo no GitHub. O Vercel republica sozinho em segundos.

**"Os grupos aparecem mas sem pontos"**
→ Normal antes dos jogos. A classificação preenche automaticamente quando as partidas começam.

---

## 📁 Estrutura do projeto

```
copa-2026/
├── app/
│   ├── api/data/route.js   ← busca dados reais (servidor)
│   ├── globals.css         ← estilos
│   ├── layout.js           ← estrutura base
│   └── page.js             ← todas as telas
├── lib/
│   └── data.js             ← grupos, estádios, helpers
├── package.json
├── next.config.js
├── .env.example            ← modelo das chaves
└── .gitignore
```

Qualquer dúvida, é só perguntar! 🚀
