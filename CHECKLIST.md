# ✅ CHECKLIST ANTES DE TESTAR COM ALUNOS

## 🔧 Setup Técnico

- [ ] Projeto rodando localmente (`npm run dev`)
- [ ] Supabase configurado e rodando
- [ ] Migrations executados (001 e 002)
- [ ] `.env.local` configurado corretamente
- [ ] Consegue fazer cadastro → onboarding → home

## 🎬 Conteúdo

### Vídeos de Exercícios
- [ ] Gravou pelo menos 10-15 exercícios principais
- [ ] Subiu no YouTube como **Unlisted**
- [ ] Substituiu os IDs no banco (tabela `exercises`)
- [ ] Testou que os vídeos carregam no app

### Vídeos de Regulagem
- [ ] Gravou 5-8 vídeos de equipamentos
- [ ] Subiu no YouTube como **Unlisted**
- [ ] Substituiu os IDs no banco (tabela `equipment_videos`)
- [ ] Testou que os vídeos carregam na tela de Equipamentos

### Treinos ABC
- [ ] Revisou os exercícios do Treino A, B, C
- [ ] Ajustou número de séries se necessário
- [ ] Testou completar um treino do início ao fim
- [ ] Verificou que o peso total é calculado corretamente

## 🎨 Visual

- [ ] Gerou ícones customizados (192x192 e 512x512)
- [ ] Substituiu os placeholders em `public/`
- [ ] Testou instalação do PWA no celular
- [ ] Verificou que cores estão conforme esperado

## 🚀 Deploy

- [ ] Fez deploy na Vercel
- [ ] Configurou variáveis de ambiente
- [ ] Testou a versão online (não só local)
- [ ] PWA instala corretamente no mobile
- [ ] HTTPS funcionando (Vercel faz automaticamente)

## 👥 Testes com Alunos

### Antes de liberar:
- [ ] Você (personal) testou TUDO do início ao fim
- [ ] Completou 2-3 treinos completos no app
- [ ] Testou em iOS e Android (ou pelo menos um)
- [ ] Anotou quaisquer bugs encontrados

### Fluxo Beta:
- [ ] Preparou mensagem de convite para WhatsApp
- [ ] Selecionou 5-10 alunos iniciantes
- [ ] Enviou link: `https://seu-dominio.vercel.app`
- [ ] Pediu feedback após primeiro uso
- [ ] Observou métricas no Supabase (quantos cadastraram)

### Mensagem Sugerida WhatsApp:
```
Oi [Nome]! 👋

Criei um app especial pra te ajudar nas primeiras semanas de treino na academia! 

É super simples, com vídeos mostrando cada exercício e como regular os equipamentos.

Quer testar? É de graça pra você como aluno(a)!

🔗 [SEU-LINK-AQUI]

Me conta o que achou! 💪
```

## 📊 Métricas para Observar

### No Supabase (Table Editor):
- [ ] Quantos se cadastraram? (tabela `profiles`)
- [ ] Quantos completaram onboarding?
- [ ] Quantos fizeram pelo menos 1 treino? (tabela `completed_workouts`)
- [ ] Qual exercício mais usado? (tabela `workout_sets`)

### Feedback dos Alunos:
- [ ] App fácil de usar?
- [ ] Vídeos ajudaram?
- [ ] Faltou alguma coisa?
- [ ] Voltariam a usar?

## 🐛 Bugs Comuns

### Se der erro no Supabase:
1. Verifique que rodou os 2 migrations
2. Confirme que as variáveis de ambiente estão corretas
3. Tente fazer logout/login

### Se vídeos não carregarem:
1. Vídeos precisam ser **Unlisted** no YouTube
2. Use o ID do vídeo (11 caracteres), não a URL completa
3. Teste o embed: `https://youtube.com/embed/SEU_ID`

### Se PWA não instalar:
1. Precisa de HTTPS (Vercel faz automaticamente)
2. Ícones precisam existir (192 e 512)
3. Teste no Chrome mobile primeiro

## 🎯 Próximos Passos

Após 1 semana de beta:
- [ ] Analise feedback e métricas
- [ ] Corrija bugs críticos
- [ ] Adicione melhorias solicitadas
- [ ] Escale para mais alunos
- [ ] Considere rodar ads (R$300 teste)

---

**Dica Final:** Não precisa estar 100% perfeito no beta. O importante é testar com usuários reais e iterar rapidamente!

**Boa sorte! 🚀**
