# 🆘 TROUBLESHOOTING - SOLUÇÕES RÁPIDAS

## ❌ Erro: "For security purposes, you can only request this after 39 seconds"

**Causa:** Rate limit do Supabase (você tentou criar muitas contas seguidas)

**Solução:**

### Opção 1: Aguardar (mais fácil)
- Aguarde 5-10 minutos
- Tente criar conta novamente

### Opção 2: Limpar usuários de teste
1. Vá em https://supabase.com/dashboard
2. Abra seu projeto
3. Authentication > Users
4. Delete todos os usuários de teste
5. Tente novamente

---

## ❌ Erro: "Erro ao criar perfil" / Status 401

**Causa:** Row Level Security (RLS) bloqueando criação de perfil

**Solução:**

### 1. Rode a migration de correção:
No Supabase SQL Editor, rode:
```
supabase/migrations/003_fix_rls_and_trigger.sql
```

### 2. Ou copie e cole este SQL direto:

```sql
-- Remove policies antigas
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

-- Cria policy correta
CREATE POLICY "Enable insert for authenticated users" 
  ON profiles 
  FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Trigger automático
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, onboarding_completed)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    false
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW 
  EXECUTE FUNCTION public.handle_new_user();
```

---

## ❌ Erro: "Failed to load resource: icon-192.png (404)"

**Causa:** Ícones do PWA não foram gerados ainda

**Solução:** Isso é só um aviso, não afeta o funcionamento. Para corrigir:

1. Gere ícones em https://www.pwabuilder.com/imageGenerator
2. Salve como `icon-192.png` e `icon-512.png`
3. Coloque em `public/`

Ou ignore por enquanto - não afeta nada.

---

## ❌ Erro: "Cannot connect to Supabase"

**Causa:** `.env.local` incorreto ou Supabase fora do ar

**Solução:**

### 1. Verifique o `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

### 2. Teste a conexão:
1. Abra: https://SEU_PROJETO.supabase.co
2. Se abrir o painel, Supabase está online
3. Se der erro, aguarde alguns minutos

### 3. Reinicie o servidor:
```bash
# Ctrl+C para parar
npm run dev
```

---

## ❌ App abre mas não carrega nada / Tela branca

**Causa:** Erro no JavaScript ou CSS

**Solução:**

### 1. Abra o Console do navegador:
- Chrome/Edge: F12 > Console
- Procure erros em vermelho

### 2. Limpe cache:
```bash
# Delete pastas
rm -rf .next node_modules

# Reinstale
npm install

# Rode novamente
npm run dev
```

### 3. Verifique se rodou as migrations:
- `001_initial_schema.sql` ✅
- `002_seed_data.sql` ✅
- `003_fix_rls_and_trigger.sql` ✅

---

## ❌ Vídeos não aparecem / Player não funciona

**Causa:** IDs dos vídeos do YouTube incorretos

**Solução:**

### Vídeos precisam ser "Unlisted":
1. No YouTube, vá em seus vídeos
2. Clique em "Visibilidade"
3. Selecione **"Não listado"** (Unlisted)
4. ❌ NÃO use "Privado" (Private) - não funciona

### Pegue o ID correto:
- URL: `https://youtube.com/watch?v=dQw4w9WgXcQ`
- ID: `dQw4w9WgXcQ` (últimos 11 caracteres)

### Atualize no banco:
1. Supabase > Table Editor > `exercises`
2. Edite coluna `video_url`
3. Cole apenas o ID (não a URL completa)

---

## ❌ Login funciona mas redireciona para login novamente

**Causa:** Middleware ou onboarding_completed incorreto

**Solução:**

### 1. Verifique no Supabase Table Editor:
- Tabela: `profiles`
- Coluna: `onboarding_completed`
- Valor deve ser: `true` (depois de completar onboarding)

### 2. Se estiver `false`:
```sql
UPDATE profiles 
SET onboarding_completed = true 
WHERE email = 'seu@email.com';
```

---

## ❌ Progresso não aparece / Treinos não salvam

**Causa:** Problemas no banco de dados

**Solução:**

### Verifique se as tabelas existem:
1. Supabase > Table Editor
2. Procure por:
   - ✅ `profiles`
   - ✅ `exercises`
   - ✅ `workouts`
   - ✅ `workout_exercises`
   - ✅ `completed_workouts`
   - ✅ `workout_sets`

### Se alguma faltar, rode a migration:
```sql
-- Cole o conteúdo de 001_initial_schema.sql
```

---

## 🔥 SOLUÇÃO UNIVERSAL (último recurso)

Se nada funcionar:

### 1. Delete tudo e recomece:
```bash
# Delete pastas
rm -rf .next node_modules

# Reinstale
npm install
```

### 2. No Supabase, rode TODAS as migrations em ordem:
1. `001_initial_schema.sql`
2. `002_seed_data.sql`
3. `003_fix_rls_and_trigger.sql`

### 3. Delete todos os usuários de teste:
- Authentication > Users > Delete all

### 4. Aguarde 10 minutos (rate limit)

### 5. Tente criar conta novamente

---

## 📞 Ainda com problemas?

Se nenhuma dessas soluções funcionou:

1. **Copie o erro exato** do console do navegador (F12 > Console)
2. **Tire screenshot** do erro
3. **Me envie** - vou resolver na hora!

**Não desista! Todo erro tem solução! 💪**
