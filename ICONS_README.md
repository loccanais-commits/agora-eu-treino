# Instruções para Gerar Ícones do PWA

## Opção 1: Gerador Online (Mais Fácil)

### PWA Asset Generator
1. Acesse: https://www.pwabuilder.com/imageGenerator
2. Faça upload de uma logo quadrada (mínimo 512x512)
3. Baixe o pacote completo
4. Substitua os arquivos em `public/`:
   - `icon-192.png`
   - `icon-512.png`
   - `favicon.ico`

### RealFaviconGenerator
1. Acesse: https://realfavicongenerator.net/
2. Faça upload da logo
3. Ajuste as opções para iOS e Android
4. Baixe o pacote
5. Extraia para `public/`

## Opção 2: Canva (Design Próprio)

1. Crie um design 512x512px no Canva
2. Use:
   - Fundo: #FF6B35 (laranja do app)
   - Ícone: emoji 💪 ou símbolo de halter
   - Texto: "AET" ou logo
3. Exporte como PNG (512x512)
4. Use um redimensionador online:
   - https://www.iloveimg.com/resize-image
   - Gere 192x192 e 512x512

## Opção 3: Figma (Profissional)

1. Crie artboard 512x512
2. Design o ícone
3. Export as PNG @1x, @2x
4. Gere favicon.ico com: https://favicon.io/

## Arquivos Necessários

```
public/
├── icon-192.png   (192x192)
├── icon-512.png   (512x512)
└── favicon.ico    (32x32)
```

## Dica Rápida

Enquanto não tem ícone customizado, use este emoji como placeholder:
- Emoji: 💪
- Fundo: #FF6B35
- Exporta como PNG 512x512

Qualquer ferramenta de design funciona!
