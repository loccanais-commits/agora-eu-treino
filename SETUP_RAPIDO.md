# ⚡ SETUP RÁPIDO - AGORA EU TREINO

## 🎯 5 Passos para rodar o app

### 1️⃣ Instalar dependências
```bash
npm install
```

### 2️⃣ Criar projeto no Supabase
1. Vá em https://supabase.com/dashboard
2. Clique em "New Project"
3. Nome: "agora-eu-treino"
4. Senha: (escolha uma forte e guarde!)
5. Region: South America (mais próximo)
6. Aguarde 2 minutos

### 3️⃣ Configurar banco de dados
1. No Supabase, vá em **SQL Editor** (menu lateral)
2. Clique em **New Query**
3. Abra o arquivo `supabase/migrations/001_initial_schema.sql`
4. Copie TODO o conteúdo
5. Cole no SQL Editor
6. Clique em **Run** (canto inferior direito)
7. Aguarde aparecer "Success" (~15 segundos)
8. **Repita** o processo com `002_seed_data.sql`

### 4️⃣ Configurar .env.local
1. No Supabase, vá em **Settings** > **API**
2. Copie:
   - Project URL
   - Project API Key (anon/public)
3. Abra o arquivo `.env.local` no projeto
4. Cole as credenciais:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

### 5️⃣ Rodar o projeto
```bash
npm run dev
```

Acesse: http://localhost:3000

---

## ✅ Testando

1. Clique em "Criar conta"
2. Preencha: Nome, Email, Senha
3. Complete o onboarding (objetivo + frequência)
4. Navegue pelas telas:
   - Home (treino do dia)
   - Treino (clique em "Iniciar Treino")
   - Progresso (veja estatísticas)
   - Perfil (suas informações)

---

## 🎬 Próximos passos

### Trocar vídeos placeholder
1. No Supabase, vá em **Table Editor**
2. Abra a tabela `exercises`
3. Edite a coluna `video_url`
4. Cole o ID do seu vídeo do YouTube (unlisted)
5. Repita para todos os exercícios

### Deploy na Vercel
1. Faça push do código para o GitHub
2. Acesse https://vercel.com
3. Clique em "New Project"
4. Importe o repositório
5. Adicione as variáveis de ambiente
6. Deploy!

---

## 🆘 Problemas?

### "Cannot connect to Supabase"
- Verifique se o `.env.local` está correto
- Reinicie o servidor: Ctrl+C e `npm run dev`

### "Table does not exist"
- Rode os migrations novamente no SQL Editor
- Confirme que apareceu "Success"

### Vídeos não carregam
- Vídeos precisam estar como **Unlisted** no YouTube
- Use o ID do vídeo, não a URL completa

---

**Dúvidas? Leia o README.md completo!**
