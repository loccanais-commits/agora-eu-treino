# 📋 CHANGELOG v3.0 - AGORA EU TREINO

**Data:** Janeiro 2026  
**Versão:** 3.0.0 (Major Update)

---

## 🚀 NOVAS FUNCIONALIDADES

### 1. Sistema de Frequência de Treinos
- **Treinos por frequência:** O app agora adapta os treinos automaticamente baseado na frequência escolhida pelo usuário (3x, 4x, 5x ou 6x por semana)
- **Estruturas de treino:**
  - 3x/semana: ABC (Push/Pull/Legs)
  - 4x/semana: ABCD (Peito+Tríceps / Costas+Bíceps / Pernas / Ombros+Core)
  - 5x/semana: ABCDE (isolado por grupo muscular)
  - 6x/semana: PPL x2 (Push/Pull/Legs repetido)
- **Edição de frequência:** Usuário pode alterar sua frequência diretamente no perfil
- Nova migration SQL: `006_workout_frequency.sql`

### 2. Cache Inteligente com SWR
- Implementação de **SWR** para cache de dados
- **Benefícios:**
  - Dados persistem entre navegações
  - Menos requisições ao servidor
  - Feedback instantâneo para o usuário
  - Revalidação automática em background
- Hooks criados:
  - `useProfile()` - Cache do perfil
  - `useWorkouts()` - Cache dos treinos
  - `useWeekStats()` - Stats da semana com refresh a cada 30s
  - `useStreak()` - Cache do streak
  - `useMeasurements()` - Cache das medições

### 3. Gráficos de Evolução
- **Biblioteca:** Recharts
- **Gráficos implementados:**
  - Evolução de peso corporal
  - Evolução de cintura
  - Evolução de peito
  - Evolução de braços
- **Filtros de período:** 1 mês, 3 meses, 6 meses, 1 ano, Tudo
- **Indicador de tendência:** Mostra se a métrica está subindo, descendo ou estável

### 4. Botão Instalar PWA
- Componente `PWAInstallButton` que detecta plataforma
- **Android/Chrome:** Prompt nativo de instalação
- **iOS/Safari:** Guia visual passo-a-passo para adicionar à tela inicial
- Feedback visual quando app já está instalado

### 5. Componentes Animados
Novos componentes em `/components/animated/`:

| Componente | Descrição |
|------------|-----------|
| `AnimatedCounter` | Números que animam ao mudar |
| `AnimatedFraction` | Frações animadas (ex: 2/5) |
| `GlowCard` | Cards com efeito de brilho |
| `NeonBorderCard` | Cards com borda neon animada |
| `Confetti` | Efeito de confete para celebrações |
| `Celebration` | Modal de celebração com confete |
| `EvolutionChart` | Gráfico de evolução com filtros |
| `MiniChart` | Gráfico compacto para cards |
| `Skeleton` | Loading states melhorados |

### 6. UX do Perfil Melhorada
- **Botão Salvar Fixo:** Aparece apenas quando há mudanças não salvas
- **Edição inline de nome:** Clique no ícone de editar para alterar
- **Seletor de frequência:** Expandível com cards visuais
- **Aviso de mudanças não salvas:** Indicador visual + confirmação ao sair
- **Tema salvo em localStorage:** Persiste entre sessões

---

## 🎨 MELHORIAS DE UI/UX

### Dark Mode Aprimorado
- Paleta de cores otimizada para dark mode
- Cores específicas:
  ```css
  --background: #0F172A (slate-900)
  --card: #1E293B (slate-800)
  --muted: #334155 (slate-700)
  --muted-foreground: #94A3B8 (slate-400)
  ```
- Script de tema inline para evitar flash de tema errado

### Animações
- Framer Motion em toda a interface
- Transições suaves entre estados
- Loading states com Skeleton shimmer
- Animações de entrada escalonadas

### Responsividade
- Tabs na página de progresso adaptam texto em mobile
- Calendário com scroll horizontal
- Cards adaptáveis

---

## 📁 NOVOS ARQUIVOS

```
agora-eu-treino/
├── components/
│   └── animated/
│       ├── index.ts              # Export barrel
│       ├── AnimatedCounter.tsx   # Contadores animados
│       ├── GlowCard.tsx          # Cards com glow
│       ├── Confetti.tsx          # Efeito confete
│       ├── EvolutionChart.tsx    # Gráficos Recharts
│       ├── PWAInstallButton.tsx  # Botão instalar PWA
│       └── Skeleton.tsx          # Skeletons melhorados
├── lib/
│   └── hooks/
│       └── useSWRConfig.ts       # Hooks de cache SWR
└── supabase/
    └── migrations/
        └── 006_workout_frequency.sql  # Treinos por frequência
```

---

## 📦 NOVAS DEPENDÊNCIAS

```json
{
  "recharts": "^2.15.3",
  "swr": "^2.3.3"
}
```

**Instalação:**
```bash
npm install recharts swr
```

---

## 🗄️ MIGRATIONS

### 006_workout_frequency.sql
Esta migration adiciona suporte a treinos por frequência:

1. **Novas colunas em `workouts`:**
   - `frequency` (int) - 3, 4, 5 ou 6
   - `order_index` (int) - Ordem do treino na semana

2. **Treinos pré-configurados:**
   - 3 treinos para 3x/semana
   - 4 treinos para 4x/semana
   - 5 treinos para 5x/semana
   - 6 treinos para 6x/semana

3. **Function `get_next_workout(user_id)`:**
   - Retorna o próximo treino do usuário baseado no histórico

**Para aplicar:**
```sql
-- Execute no Supabase SQL Editor
-- Cole o conteúdo de 006_workout_frequency.sql
```

---

## ⚙️ CONFIGURAÇÃO

### 1. Instalar dependências
```bash
cd agora-eu-treino
npm install
```

### 2. Aplicar migration
Execute a migration `006_workout_frequency.sql` no Supabase.

### 3. Popular treinos (opcional)
Se já tiver treinos, adicione a coluna `frequency` manualmente:
```sql
UPDATE workouts SET frequency = 3 WHERE name LIKE 'Treino A%';
UPDATE workouts SET frequency = 3 WHERE name LIKE 'Treino B%';
UPDATE workouts SET frequency = 3 WHERE name LIKE 'Treino C%';
```

---

## 🐛 CORREÇÕES

- Fix: Tema não persistia entre sessões
- Fix: Calendário não alinhava corretamente os dias
- Fix: Streak contava dias duplicados
- Fix: Stats da home não atualizavam após completar treino

---

## 📱 COMPATIBILIDADE

- ✅ iOS Safari 15+
- ✅ Android Chrome 90+
- ✅ Desktop Chrome/Firefox/Edge
- ✅ PWA instalável em todas as plataformas

---

## 🔜 PRÓXIMAS VERSÕES

### v3.1 (Planejado)
- [ ] Notificações push
- [ ] Modo offline completo
- [ ] Sincronização em background

### v3.2 (Planejado)
- [ ] Gamificação (badges, conquistas)
- [ ] Comparação com amigos
- [ ] Desafios semanais

---

**Desenvolvido com 💪 para ajudar iniciantes a criar o hábito de treinar!**
