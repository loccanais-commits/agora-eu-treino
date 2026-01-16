# 🚀 GUIA DE INSTALAÇÃO v3.0

## Pré-requisitos

- Node.js 18+ 
- NPM ou Yarn
- Conta no Supabase (gratuita)
- Conta na Vercel (gratuita) para deploy

---

## 1️⃣ Configurar Supabase

### 1.1 Criar Projeto
1. Acesse [supabase.com](https://supabase.com)
2. Crie um novo projeto
3. Anote a **URL** e **anon key** (Settings > API)

### 1.2 Executar Migrations

Execute as migrations na ordem no **SQL Editor** do Supabase:

```
1. 001_initial_schema.sql
2. 002_seed_data.sql
3. 003_fix_rls_and_trigger.sql
4. 004_weight_measurements_achievements.sql
5. 005_friends_system.sql
6. 006_workout_frequency.sql  ← NOVA!
```

### 1.3 Configurar Auth
1. Vá em Authentication > Providers
2. Habilite **Email** (já vem habilitado)
3. Em URL Configuration, configure:
   - Site URL: `https://seu-dominio.vercel.app`
   - Redirect URLs: `https://seu-dominio.vercel.app/**`

---

## 2️⃣ Configurar Projeto Local

### 2.1 Extrair e Instalar

```bash
# Extrair ZIP
unzip agora-eu-treino-v3.0.zip
cd agora-eu-treino

# Instalar dependências (inclui SWR e Recharts)
npm install
```

### 2.2 Configurar Variáveis de Ambiente

Copie o arquivo de exemplo:
```bash
cp .env.example .env.local
```

Edite `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 2.3 Rodar Localmente

```bash
npm run dev
```

Acesse: http://localhost:3000

---

## 3️⃣ Deploy na Vercel

### 3.1 Via CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Seguir prompts e adicionar variáveis de ambiente
```

### 3.2 Via Dashboard

1. Acesse [vercel.com](https://vercel.com)
2. Import Git Repository ou Upload Folder
3. Configure Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

---

## 4️⃣ Configurar Treinos por Frequência

A v3.0 introduz treinos dinâmicos por frequência. Você tem duas opções:

### Opção A: Usar Treinos Padrão

A migration `006_workout_frequency.sql` já cria treinos básicos para cada frequência.

### Opção B: Configurar Seus Próprios Treinos

```sql
-- Exemplo: Criar treino para 4x/semana
INSERT INTO workouts (
  name, 
  description, 
  workout_type, 
  frequency, 
  order_index, 
  estimated_duration, 
  is_active
) VALUES (
  'Treino A - Peito/Tríceps',
  'Supino, crucifixo, tríceps',
  'push',
  4,        -- Frequência: 4x/semana
  1,        -- Ordem: primeiro treino
  45,       -- Duração estimada
  true
);
```

### Estrutura Recomendada

| Frequência | Divisão |
|------------|---------|
| 3x/semana | ABC: Push / Pull / Legs |
| 4x/semana | ABCD: Peito+Tri / Costas+Bi / Pernas / Ombros+Core |
| 5x/semana | ABCDE: Um grupo por dia |
| 6x/semana | PPL x2: Push/Pull/Legs repetido |

---

## 5️⃣ Testar Funcionalidades v3.0

### ✅ Checklist de Testes

- [ ] **Tema:** Alterne entre Claro/Escuro/Sistema no perfil
- [ ] **Frequência:** Altere a frequência e veja o treino mudar na home
- [ ] **Gráficos:** Adicione medidas e veja os gráficos na aba Medidas (Progresso)
- [ ] **PWA:** Teste o botão "Instalar App" no perfil
- [ ] **Animações:** Verifique os counters animados nas stats
- [ ] **Botão Salvar:** Altere algo no perfil e veja o botão fixo aparecer

---

## 6️⃣ Personalização

### Cores (globals.css)

```css
/* Light Mode */
:root {
  --primary: #FF6B6B;    /* Coral - altere aqui */
  --secondary: #8B5CF6;  /* Roxo */
  --accent: #10B981;     /* Verde */
}

/* Dark Mode */
.dark {
  --primary: #FF6B6B;
  --secondary: #A78BFA;
  --accent: #34D399;
}
```

### Logo/Ícones

Substitua os arquivos em `/public/`:
- `icon-192.png` (192x192)
- `icon-512.png` (512x512)
- `favicon.ico`

### Nome do App

Edite `manifest.json`:
```json
{
  "name": "Seu Nome Aqui",
  "short_name": "SeuApp"
}
```

---

## 7️⃣ Troubleshooting

### Erro: "Module not found: recharts"
```bash
npm install recharts swr
```

### Erro: "Cannot read property 'frequency' of undefined"
Execute a migration `006_workout_frequency.sql` no Supabase.

### Tema não persiste
Verifique se o localStorage está funcionando:
```javascript
// No console do navegador
localStorage.setItem('test', '1');
localStorage.getItem('test'); // Deve retornar '1'
```

### Gráficos não aparecem
Adicione pelo menos 2 medidas no perfil para os gráficos renderizarem.

---

## 📱 PWA no iOS

Para instalar no iPhone/iPad:
1. Abra o app no Safari
2. Toque no botão Compartilhar (quadrado com seta)
3. Role e toque em "Adicionar à Tela de Início"
4. Confirme tocando em "Adicionar"

---

## 🆘 Suporte

Problemas? Abra uma issue ou entre em contato!

---

**Versão:** 3.0.0  
**Última atualização:** Janeiro 2026
