# Dados do site

Depois de editar qualquer arquivo daqui, rode `node scripts/build.mjs` e faça commit dos arquivos gerados (index.html, trabalhos/, politica-de-privacidade/, en/, es/, sitemap.xml, robots.txt, assets/site.js).

## Idiomas

O site sai em português (raiz), inglês (`/en/`) e espanhol (`/es/`), com seletor de bandeira no cabeçalho e `hreflang` ligando as três versões.

- Texto dos dados: o português fica no próprio item; a tradução fica nos blocos `"en"` e `"es"` do item (ex.: `"en": {"descricao": "..."}`). Em `cases.json` os campos traduzíveis são nicho, etiqueta, frase, descricao, depoimento (e cidade, opcional). Em `equipe.json`, descricao. Em `faq.json`, q e a.
- Se você escrever um texto em português e esquecer a tradução, o build para e diz qual campo falta. Nada sai meio traduzido.
- Textos fixos do site (menu, seções, botões, política de privacidade): `scripts/i18n.mjs`. Textos criados por JavaScript (erros do formulário, mensagem do WhatsApp): objeto `I18N` no início de `src/site.js`.

- `empresa.json`: razaoSocial, cnpj, email. Vazio = a linha não aparece (rodapé, política e JSON-LD).
- `cases.json`: só entra no site o case com `visible: true` (e `autorizado` diferente de false). Para publicar a SC Advocacia, troque `visible` para `true`.
  - `linkExterno: false` esconde o link "Abrir site". `etiqueta`, `frase` e `depoimento` vazios não renderizam.
  - Mídia é detectada por arquivo: `assets/trabalhos/<slug>/poster.webp`, `tela-N.webp`, `videos/trabalhos/<slug>.mp4` + `.webm`, logo em `assets/clientes/<slug>.*`.
  - `_obs` é só anotação interna.
- `equipe.json`: foto aparece se existir `assets/equipe/<slug>.jpg`.
- `faq.json`: alimenta o FAQ visível e o FAQPage do JSON-LD (sempre iguais).

Prévias novas: `node scripts/make-previews.mjs <slug>` (precisa de Playwright e ffmpeg).
Varredura de aceite: `node scripts/varredura.mjs`.

Mídia da entrada e do hero: `assets/media/` (intro-waxlo-1080.*, intro-poster.jpg, hero-loop-1280.*, hero-poster.jpg, hero-static.jpg, waxlo-wordmark-transparente.png). Arquivo ausente = recurso desligado. Para ver a entrada de novo: `?intro=1` na URL.
