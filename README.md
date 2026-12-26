# cereall-site

Site da Cereall, de Panambi (RS): captação de pó para moegas, secadores e silos.

HTML, CSS e JavaScript, sem etapa de build. Para ver no computador, abra `index.html` ou rode `python3 -m http.server`.

- `config.js`: número do WhatsApp e links de vídeo do YouTube por produto
- `index.html`: textos e seções
- `explica.js`, `cenas.js`, `filtro.js`, `acao.js`: animações explicadas
- `app.js`: diagnóstico em três passos
- `produtos.js`, `secoes.js`: janela do produto, menu, sinais e galeria
- `servicos.html`, `servicos.js`, `caso.js`: página dos serviços feitos
- `painel.html`, `painel.js`: painel para a equipe cadastrar serviços
- `dados.js`: conversa com o banco (Supabase); a estrutura está em `banco/servicos.sql`
- `img/` e `fontes/`: fotos e letras (Archivo e Source Sans 3, licença SIL OFL)
