# 📝 CHANGELOG - AGORA EU TREINO

## 🎨 v2.1.0 - MINIMAL DESIGN + FEATURES (Janeiro 2026)

### ✨ **PRINCIPAIS MUDANÇAS:**

#### **1. PALETA MINIMAL (Coral + Roxo)**
- ✅ Background: #F5F6FA (cinza clarinho limpo)
- ✅ Primary: #FF6B6B (coral/laranja suave)
- ✅ Secondary: #8B5CF6 (roxo accent)
- ✅ Cards: Brancos com bordas sutis
- ✅ Sem gradientes vibrantes
- ✅ Design flat e clean

#### **2. PREVIEW DO TREINO**
- ✅ Nova página `/treinos/[id]` mostra todos exercícios
- ✅ Thumbnails dos vídeos
- ✅ Info de séries x reps
- ✅ Badges por músculo
- ✅ Botão "Iniciar Treino" no final
- ✅ Usuário vê tudo antes de começar

#### **3. PROGRESSO OTIMIZADO**
- ✅ Navegação mês a mês (setas < >)
- ✅ Mostra apenas 1 mês por vez
- ✅ Calendário visual com dias marcados
- ✅ Stats cards minimalistas
- ✅ Histórico de últimos 10 treinos
- ✅ Performance melhorada (client-side)

#### **4. PESO E MEDIDAS**
- ✅ Campo de peso atual no perfil
- ✅ Medidas opcionais (cintura, peito, braço, perna)
- ✅ Tabela `user_measurements` para histórico
- ✅ Recomendação de medir a cada 15 dias
- ✅ Migration 004 criada

#### **5. CONFIGURAÇÕES COMPLETAS**
- ✅ Mudança de tema (claro/escuro/sistema)
- ✅ Botão "Perguntas Frequentes" (FAQ)
- ✅ Botão WhatsApp para personal
- ✅ Número configurável no código
- ✅ Toggle de tema funcional

#### **6. TIMER DE DESCANSO (2min)**
- ✅ Componente `RestTimer` criado
- ✅ Modal fullscreen com timer circular
- ✅ Play/pause/reset
- ✅ Botão "pular" descanso
- ✅ 2 minutos padrão (configurável)
- ✅ Animação com Framer Motion

#### **7. SISTEMA DE CONQUISTAS**
- ✅ Tabela `user_achievements` criada
- ✅ Badges automáticos:
  - first_workout (1º treino)
  - workouts_10 (10 treinos)
  - workouts_50 (50 treinos)
- ✅ Trigger automático ao completar treino
- ✅ Sistema extensível

#### **8. RECORDES PESSOAIS**
- ✅ Tabela `personal_records` criada
- ✅ Track por exercício:
  - Max weight (maior peso)
  - Max reps (mais repetições)
  - Max volume (peso x reps)
- ✅ Pronto para implementação futura

#### **9. SISTEMA DE LEMBRETES**
- ✅ Tabela `user_reminders` criada
- ✅ Tipos: workout, measurement, progress_photo
- ✅ Configuração de dias da semana
- ✅ Horário preferido
- ✅ Enable/disable por tipo

---

### 🔧 **CORREÇÕES:**

- ✅ Exports corrigidos (VideoPlayer, WeightCelebration)
- ✅ Paleta menos vibrante (mais profissional)
- ✅ Performance do progresso melhorada
- ✅ Navegação de rotas otimizada

---

### 📦 **ARQUIVOS NOVOS:**

- `app/(main)/treinos/[id]/page.tsx` - Preview do treino
- `components/RestTimer.tsx` - Timer de descanso
- `supabase/migrations/004_weight_measurements_achievements.sql`
- `CHANGELOG_v2.1.md` - Este arquivo

---

### 🎯 **PRÓXIMAS FEATURES (v2.2+):**

#### **Essencial:**
- [ ] Sistema de amigos/grupos de motivação
- [ ] Ver quem treinou hoje
- [ ] Ranking de amigos
- [ ] Convites via WhatsApp

#### **Analytics:**
- [ ] Gráfico de evolução de peso
- [ ] Gráfico de volume semanal
- [ ] Comparação antes/depois (fotos)
- [ ] Relatório mensal PDF

#### **Gamificação:**
- [ ] Modal de badges ao desbloquear
- [ ] Sistema de níveis (XP por treino)
- [ ] Desafios semanais
- [ ] Ranking global

#### **Notificações:**
- [ ] Push notifications (PWA)
- [ ] Lembrete de treinar
- [ ] Lembrete de medir
- [ ] Comemorações automáticas

#### **Social:**
- [ ] Feed de atividades dos amigos
- [ ] Comentários e reações
- [ ] Grupos privados
- [ ] Desafios entre amigos

---

## 🎨 v2.0.0 - REDESIGN INICIAL

[Histórico anterior mantido - veja CHANGELOG.md]

---

## 📊 **COMPARAÇÃO v2.0 vs v2.1:**

| Feature | v2.0 | v2.1 |
|---------|------|------|
| Paleta | Roxo vibrante | Coral minimal |
| Preview treino | ❌ | ✅ |
| Progresso | 5 meses | 1 mês navegável |
| Peso/medidas | ❌ | ✅ |
| Tema claro/escuro | ❌ | ✅ |
| Timer descanso | ❌ | ✅ 2min |
| Conquistas | ❌ | ✅ Backend |
| Recordes pessoais | ❌ | ✅ Backend |

---

## 🚀 **COMO USAR AS NOVAS FEATURES:**

### **Preview do Treino:**
1. Vá em "Treinos"
2. Clique em qualquer treino
3. Veja todos exercícios
4. Clique "Iniciar Treino Agora"

### **Peso e Medidas:**
1. Vá em "Perfil"
2. Seção "Peso e Medidas"
3. Preencha o que quiser
4. Clique "Salvar Alterações"
5. Repita a cada 15 dias

### **Mudança de Tema:**
1. Vá em "Perfil"
2. Seção "Tema"
3. Escolha: Claro, Escuro ou Sistema
4. Clique "Salvar"

### **Timer de Descanso:**
- [Em implementação na tela de treino]
- Aparecerá automaticamente após cada série

### **Contato Personal:**
1. Vá em "Perfil"
2. "Falar com Personal (WhatsApp)"
3. Abre conversa no WhatsApp

---

## 🔒 **MIGRATIONS NECESSÁRIAS:**

Execute no Supabase SQL Editor:

```sql
-- Migration 003 (se ainda não rodou)
-- [Conteúdo em 003_fix_rls_and_trigger.sql]

-- Migration 004 (NOVA)
-- [Conteúdo em 004_weight_measurements_achievements.sql]
```

---

**Versão:** 2.1.0  
**Data:** Janeiro 2026  
**Status:** ✅ Pronto para produção
