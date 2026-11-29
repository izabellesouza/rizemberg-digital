# Rizemberg Digital — Site e Portfólio Profissional

Site profissional do fotógrafo **Rizemberg Felipe** (João Pessoa – PB), desenvolvido por **Izabelle Souza** como projeto extensionista individual (PUCPR).

## Estrutura do projeto

```
rizemberg-digital/
├── index.html      → estrutura e textos do site (seções, menu, SEO)
├── css/
│   └── style.css   → visual: cores, fontes, layout, responsividade
├── js/
│   ├── dados.js    → CONTEÚDO EDITÁVEL: fotos, foto de perfil, link do Rizemberg Atende
│   └── main.js     → interações: abertura WebGL, mundo 3D, trilha sonora, lightbox, contato
├── img/            → pasta para as fotos otimizadas (ver "Próximos passos")
├── robots.txt      → instruções para o Google
├── sitemap.xml     → mapa do site para o Google
└── README.md       → este guia
```

## Como abrir no VS Code

1. Abra a pasta `rizemberg-digital` no VS Code (Arquivo → Abrir Pasta).
2. Instale a extensão **Live Server** (o VS Code vai sugerir automaticamente).
3. Clique com o botão direito em `index.html` → **Open with Live Server**.

> Use o Live Server em vez de abrir o arquivo com dois cliques: assim o efeito 3D da abertura funciona com todas as fotos, como no site publicado.

## Guia de atualização (para o Rizemberg ou quem for manter o site)

| Quero…                                   | Onde mexer |
|------------------------------------------|-----------|
| Colocar o link do Rizemberg Atende       | `js/dados.js` → `const CHATBOT_URL='https://...';` |
| Trocar, incluir ou remover fotos         | `js/dados.js` → lista `BLOG` (cada foto tem título, legenda e categoria) |
| Criar um novo filtro no mundo 3D         | `js/dados.js` → use uma nova categoria no campo `c` |
| Trocar a foto da Trajetória              | `js/dados.js` → `PERFIL` |
| Mudar textos, cursos, prêmios, trajetória| `index.html` (os textos estão escritos direto no HTML) |
| Mudar telefone/WhatsApp                  | `index.html` (seção Contato e dados para o Google) e `js/main.js` (busque `wa.me`) |
| Mudar cores ou fontes                    | `css/style.css` → variáveis no início (`--bg`, `--ink`, `--acc`) |

## Tecnologias

HTML, CSS e JavaScript puros, sem banco de dados e sem login (escopo do MVP).

- **WebGL**: abertura com distorção líquida e transição entre fotos.
- **CSS 3D**: mundo de fotos que se atravessa rolando a página.
- **Web Audio API**: trilha de blues gerada no navegador e som de obturador (sem arquivos de áudio, sem direitos autorais).
- **Google Fonts**: Bodoni Moda (títulos) e Manrope (textos), mesma identidade do Rizemberg Atende.

## SEO, acessibilidade e desempenho

- Título e descrição para o Google, Open Graph (prévia ao compartilhar) e dados estruturados de profissional local (Schema.org).
- Conteúdo de trajetória, prêmios e cursos escrito direto no HTML.
- Link "Pular para o conteúdo", textos alternativos nas fotos, foco visível, botão para pausar a troca de fotos, respeito à configuração "reduzir movimento" do sistema (WCAG 2.2).
- Contato: o formulário apenas monta a mensagem e abre o WhatsApp oficial; nenhum dado é armazenado (LGPD).

## Próximos passos antes de publicar

- [ ] Colocar o link do Rizemberg Atende em `js/dados.js`.
- [ ] Baixar as fotos autorizadas, comprimir (WebP ou JPG ~1600 px) e salvar em `img/`; depois trocar os endereços em `js/dados.js`.
- [ ] Publicar (GitHub Pages, Netlify ou Cloudflare Pages).
- [ ] Trocar `SEU-ENDERECO` pelo endereço final em `robots.txt` e `sitemap.xml`.
- [ ] Cadastrar o site no Google Search Console e enviar o sitemap.
- [ ] Gerar o cartão digital com QR Code apontando para o site.
- [ ] Testar no PageSpeed Insights e registrar o resultado como evidência.
