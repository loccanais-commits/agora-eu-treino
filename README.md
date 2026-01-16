# 🏋️ Agora Eu Treino

**O melhor app para iniciantes na academia.** Treinos simples, rápidos e eficazes para as primeiras 8 semanas.

---

## 🎯 Features

- ✅ **Autenticação** com Supabase (cadastro aberto)
- ✅ **Onboarding** personalizado (objetivo + frequência)
- ✅ **Treino ABC** com 30 exercícios pré-cadastrados
- ✅ **Timer de treino** em tempo real
- ✅ **Registro de séries** (peso + reps)
- ✅ **Vídeos tutoriais** (YouTube unlisted)
- ✅ **Regulagem de equipamentos** (8 vídeos)
- ✅ **Progresso semanal** com streak counter
- ✅ **Peso total levantado** com celebração (feature especial!)
- ✅ **PWA** (instala como app nativo)
- ✅ **Dark Mode Premium** (paleta laranja + azul escuro)

---

## 🚀 Setup Local

### 1. Instale dependências
```bash
npm install
```

### 2. Configure o Supabase

#### 2.1. Crie um projeto
1. Acesse https://supabase.com
2. Crie um novo projeto
3. Aguarde ~2 minutos

#### 2.2. Configure o banco
1. Vá em SQL Editor
2. Rode `supabase/migrations/001_initial_schema.sql`
3. Rode `supabase/migrations/002_seed_data.sql`

#### 2.3. Obtenha as credenciais
1. Settings > API
2. Copie URL e anon key
3. Cole no `.env.local`

### 3. Rode o projeto
```bash
npm run dev
```

---

## 🚢 Deploy na Vercel

1. Suba para GitHub
2. Conecte na Vercel
3. Configure env vars
4. Deploy!

---

## 📝 Documentação Completa

Veja instruções detalhadas no arquivo `PROJETO_FITNESS_APP.md`

**Bora treinar! 💪**
