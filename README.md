# 🏋️ Agora Eu Treino

Aplicativo fitness PWA para iniciantes na academia, focado em retenção nas primeiras 8 semanas.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ecf8e)

## ✨ Features

- 📱 **PWA** - Instale como app no celular
- 🎨 **Tema Dark/Light** - Suporte completo a temas
- 🏃 **Treinos Guiados** - Vídeos e instruções passo a passo
- 📊 **Progresso** - Calendário, streak e estatísticas
- 📏 **Medições** - Acompanhe peso, medidas e evolução
- 👥 **Social** - Adicione amigos e veja atividades
- 🔄 **Frequência Flexível** - 3x, 4x, 5x ou 6x por semana
- 📝 **Treinos Manuais** - Registre treinos feitos antes do app

## 🚀 Deploy Rápido (Vercel)

### 1. Fork ou Clone o Repositório

```bash
git clone https://github.com/seu-usuario/agora-eu-treino.git
cd agora-eu-treino
```

### 2. Configure o Supabase

1. Crie um projeto em [supabase.com](https://supabase.com)
2. Vá em **SQL Editor** e execute todas as migrações em ordem:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_seed_data.sql`
   - `supabase/migrations/003_fix_rls_and_trigger.sql`
   - `supabase/migrations/004_weight_measurements_achievements.sql`
   - `supabase/migrations/005_friends_system.sql`
   - `supabase/migrations/006_workout_frequency.sql`
   - `supabase/migrations/007_avatar_and_manual_workouts.sql`

3. Crie o bucket de Storage para avatares:
   - Vá em **Storage** > **New bucket**
   - Nome: `avatars`
   - Marque **Public bucket**
   - Adicione as policies (no SQL Editor):
   ```sql
   CREATE POLICY "Users can upload avatar" 
     ON storage.objects FOR INSERT 
     TO authenticated 
     WITH CHECK (bucket_id = 'avatars');

   CREATE POLICY "Avatars are public" 
     ON storage.objects FOR SELECT 
     TO public 
     USING (bucket_id = 'avatars');
   ```

4. Copie suas credenciais em **Settings** > **API**:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Deploy na Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/seu-usuario/agora-eu-treino)

**Ou manualmente:**

1. Acesse [vercel.com](https://vercel.com) e faça login com GitHub
2. Clique em **Add New** > **Project**
3. Importe seu repositório
4. Adicione as **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Clique em **Deploy**

## 💻 Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Criar arquivo de ambiente
cp .env.example .env.local
# Edite .env.local com suas credenciais do Supabase

# Rodar em desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
agora-eu-treino/
├── app/
│   ├── (auth)/          # Login, signup, recuperação
│   ├── (main)/          # App principal (home, treinos, perfil)
│   ├── globals.css      # Estilos globais + tema
│   └── layout.tsx       # Layout raiz
├── components/
│   ├── ui/              # Componentes base (shadcn/ui)
│   ├── animated/        # Componentes com animação
│   └── *.tsx            # Componentes do app
├── lib/
│   ├── hooks/           # Custom hooks
│   └── supabase/        # Cliente Supabase
├── supabase/
│   └── migrations/      # Scripts SQL
└── types/               # Tipos TypeScript
```

## 🎨 Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Primary (Coral) | `#FF6B6B` | CTAs, destaques |
| Secondary (Roxo) | `#9B59B6` | Secundário |
| Accent (Turquesa) | `#4ECDC4` | Sucesso, checks |
| Background | `#FAFAFA` / `#0A0A0A` | Fundo light/dark |

## 📱 Screenshots

| Home | Treinos | Progresso |
|------|---------|-----------|
| Dashboard com streak e próximo treino | Lista de treinos disponíveis | Calendário e estatísticas |

## 🛠️ Stack

- **Framework**: Next.js 15 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS + shadcn/ui
- **Banco**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Animações**: Framer Motion
- **Ícones**: Lucide React

## 📝 Comandos Úteis

```bash
# Build de produção
npm run build

# Verificar tipos
npm run typecheck

# Lint
npm run lint
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie sua branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

Feito com ❤️ para ajudar iniciantes a não desistirem da academia!
