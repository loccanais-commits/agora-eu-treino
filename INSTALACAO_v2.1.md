# 🚀 GUIA DE INSTALAÇÃO - AGORA EU TREINO v2.1

## 📋 **PRÉ-REQUISITOS:**

- Node.js 18+ instalado
- Conta no Supabase (grátis)
- Editor de código (VS Code recomendado)

---

## 🎯 **PASSO A PASSO COMPLETO:**

### **1. EXTRAIR O PROJETO**

```bash
# Extraia o ZIP
unzip agora-eu-treino.zip
cd agora-eu-treino
```

---

### **2. CONFIGURAR SUPABASE**

1. Acesse [supabase.com](https://supabase.com)
2. Crie um novo projeto (escolha uma senha forte)
3. Aguarde ~2 minutos até o projeto estar pronto

---

### **3. RODAR AS MIGRATIONS (IMPORTANTE!)**

No Supabase Dashboard:

1. Vá em **SQL Editor** (ícone de banco de dados)
2. Clique em **+ New Query**
3. Cole o conteúdo de cada arquivo na ordem:

#### **Migration 001** - Schema inicial
```bash
# Copie todo conteúdo de:
supabase/migrations/001_initial_schema.sql
```
Clique em **Run** (Ctrl/Cmd + Enter)

#### **Migration 002** - Dados de exemplo
```bash
# Copie todo conteúdo de:
supabase/migrations/002_seed_data.sql
```
Clique em **Run**

#### **Migration 003** - Correções de segurança
```bash
# Copie todo conteúdo de:
supabase/migrations/003_fix_rls_and_trigger.sql
```
Clique em **Run**

✅ **Deve mostrar 3 policies no final!**

#### **Migration 004** - Peso e medidas
```bash
# Copie todo conteúdo de:
supabase/migrations/004_weight_measurements_achievements.sql
```
Clique em **Run**

#### **Migration 005** - Sistema de amigos
```bash
# Copie todo conteúdo de:
supabase/migrations/005_friends_system.sql
```
Clique em **Run**

---

### **4. CONFIGURAR .ENV.LOCAL**

1. Copie o arquivo de exemplo:
```bash
cp .env.example .env.local
```

2. No Supabase Dashboard, vá em **Settings** > **API**

3. Copie as credenciais:

```env
# .env.local

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-publica-aqui
```

**⚠️ IMPORTANTE:**
- Use a **anon/public key**, NÃO a service_role key
- Não adicione aspas ou espaços

---

### **5. INSTALAR DEPENDÊNCIAS**

```bash
npm install
```

Aguarde ~2 minutos para instalar tudo.

---

### **6. RODAR O PROJETO**

```bash
npm run dev
```

Acesse: **http://localhost:3000**

✅ Se aparecer a tela de login, está funcionando!

---

## 🧪 **TESTAR O APP:**

### **1. Criar Conta**
1. Clique em "Criar Conta"
2. Preencha: nome, email, senha
3. Clique em "Criar Conta"

⚠️ **Se der erro 429 (rate limit):**
- Aguarde 10 minutos
- OU delete usuários de teste em **Authentication > Users**

### **2. Onboarding**
1. Escolha seu objetivo (emagrecer, ganhar massa, condicionamento)
2. Escolha dias por semana (3, 4, 5)
3. Clique em "Começar"

### **3. Home**
- Veja seu treino do dia
- Stats de streak e progresso
- Calendário da semana

### **4. Treinos**
- Lista de treinos (A, B, C)
- Clique em um treino
- Veja preview com todos exercícios
- Clique "Iniciar Treino"

### **5. Executar Treino**
- Timer no topo
- Preencha peso e reps de cada série
- Clique "Próximo Exercício"
- Ao final: celebração com peso total!

### **6. Progresso**
- Navegue pelos meses (setas < >)
- Veja calendário com dias treinados
- Histórico de últimos treinos

### **7. Amigos** ⭐
- Copie seu código de convite
- Adicione amigos pelo código deles
- Veja feed de atividades dos amigos

### **8. Perfil**
- Adicione peso e medidas
- Mude o tema (claro/escuro)
- FAQ e contato WhatsApp

---

## 🎨 **CUSTOMIZAÇÕES:**

### **Mudar Paleta de Cores:**

Edite `app/globals.css`:

```css
@theme inline {
  --color-primary: 255 107 107; /* Coral */
  --color-secondary: 139 92 246; /* Roxo */
  --color-accent: 16 185 129; /* Verde */
}
```

### **Mudar Número WhatsApp:**

Edite `app/(main)/perfil/page.tsx`:

```typescript
function openWhatsApp() {
  const phone = '5518997667880'; // ⬅️ MUDE AQUI
  // ...
}
```

### **Mudar Timer de Descanso:**

Edite `components/RestTimer.tsx`:

```typescript
defaultDuration = 120 // ⬅️ MUDE AQUI (em segundos)
```

---

## 🚨 **TROUBLESHOOTING:**

### **Erro: "Failed to fetch"**
✅ Verifique se o Supabase está online
✅ Confira as credenciais no .env.local
✅ Rode as migrations

### **Erro: "Policy violation"**
✅ Rode a migration 003 novamente
✅ Verifique se o trigger foi criado

### **Erro 429: "Rate limit"**
✅ Delete usuários de teste no Supabase
✅ Aguarde 10 minutos
✅ Tente criar conta novamente

### **Página em branco**
✅ Abra DevTools (F12)
✅ Veja erros no Console
✅ Verifique se rodou `npm install`

### **Vídeos não carregam**
✅ Os vídeos são exemplos do YouTube
✅ Substitua os IDs em `002_seed_data.sql`

---

## 📦 **DEPLOY (OPCIONAL):**

### **Vercel (Recomendado):**

1. Crie conta em [vercel.com](https://vercel.com)
2. Conecte seu repositório GitHub
3. Configure variáveis de ambiente:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy automático!

### **Netlify:**

1. Instale Netlify CLI: `npm i -g netlify-cli`
2. Rode: `netlify deploy`
3. Configure .env no dashboard

---

## 🎯 **PRÓXIMOS PASSOS:**

### **Essencial:**
- [ ] Trocar vídeos de exemplo por vídeos reais
- [ ] Customizar paleta de cores
- [ ] Adicionar logo/ícone personalizado
- [ ] Configurar domínio próprio

### **Features:**
- [ ] Notificações push (PWA)
- [ ] Gráficos de evolução
- [ ] Fotos de progresso
- [ ] Modo offline completo

### **Marketing:**
- [ ] Página de landing
- [ ] App stores (iOS/Android)
- [ ] Campanhas de divulgação

---

## 📞 **SUPORTE:**

- **Documentação completa:** Ver `CHANGELOG_v2.1.md`
- **Troubleshooting:** Ver `TROUBLESHOOTING.md`
- **Features:** Ver `PROJETO_FITNESS_APP.md`

---

## ✅ **CHECKLIST FINAL:**

Antes de considerar concluído:

- [ ] Todas as 5 migrations rodaram sem erro
- [ ] Consegue criar conta
- [ ] Consegue completar onboarding
- [ ] Consegue ver treinos
- [ ] Consegue iniciar e completar um treino
- [ ] Consegue adicionar amigos
- [ ] Consegue mudar tema
- [ ] Consegue adicionar peso/medidas

---

**🎉 PARABÉNS! SEU APP ESTÁ FUNCIONANDO!**

**Versão:** 2.1.0  
**Data:** Janeiro 2026  
**Status:** ✅ Pronto para uso
