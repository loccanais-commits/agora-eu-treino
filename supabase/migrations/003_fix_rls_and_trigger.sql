-- ============================================
-- AGORA EU TREINO - CORREÇÕES DE SEGURANÇA
-- ============================================
-- Execute este arquivo APÓS rodar os migrations iniciais
-- Isso corrige os problemas de RLS e adiciona trigger automático

-- ============================================
-- 1. CORREÇÃO DAS POLICIES (RLS)
-- ============================================

-- Remove policies antigas problemáticas
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;

-- Recria policies corretas
CREATE POLICY "Enable read access for users" 
  ON profiles 
  FOR SELECT 
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Enable insert for authenticated users" 
  ON profiles 
  FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Enable update for users" 
  ON profiles 
  FOR UPDATE 
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ============================================
-- 2. TRIGGER AUTOMÁTICO DE CRIAÇÃO DE PERFIL
-- ============================================

-- Função que cria perfil automaticamente quando usuário se registra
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

-- Remove trigger antigo se existir
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Cria trigger que chama a função
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW 
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- 3. PERMISSÕES NECESSÁRIAS
-- ============================================

-- Garante que todas as roles têm acesso necessário
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO postgres, anon, authenticated, service_role;

-- ============================================
-- 4. VERIFICAÇÃO
-- ============================================

-- Se você ver "0 rows" abaixo, está tudo certo!
-- Se aparecer algum erro, é porque alguma policy ou trigger ainda não foi criado

SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE tablename = 'profiles'
ORDER BY policyname;

-- Verifica se o trigger foi criado
SELECT 
  trigger_name,
  event_manipulation,
  event_object_table,
  action_statement
FROM information_schema.triggers
WHERE trigger_name = 'on_auth_user_created';

-- ============================================
-- SUCESSO!
-- ============================================
-- Se chegou até aqui sem erros, está tudo configurado!
-- Agora você pode criar contas no app normalmente.
