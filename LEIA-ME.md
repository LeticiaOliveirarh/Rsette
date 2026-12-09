# Site Rsette Psicologia e Desenvolvimento Humano

Site estático (HTML, CSS e um pouco de JavaScript). Não precisa de servidor nem de etapa de compilação.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub e envie todos os arquivos desta pasta para a raiz dele.
2. Em Settings, Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. Aguarde alguns minutos. O endereço será `https://CONTA.github.io/NOME-DO-REPOSITORIO/`.
4. Rode `python3 definir-endereco.py https://CONTA.github.io/NOME-DO-REPOSITORIO/` e envie de novo os arquivos alterados. Isso ajusta canonical, Open Graph, sitemap e dados estruturados.

## Colocar um domínio próprio depois
1. Registre o domínio (por exemplo, no Registro.br).
2. No repositório, em Settings, Pages, preencha "Custom domain" e marque "Enforce HTTPS".
3. No provedor do domínio, crie os registros DNS: para domínio raiz, quatro registros A (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153); para `www`, um CNAME apontando para `CONTA.github.io`. Confira os valores atuais na documentação do GitHub Pages.
4. Rode `python3 definir-endereco.py https://www.seudominio.com.br/` e envie os arquivos de novo.
5. Cadastre o site no Google Search Console e envie o `sitemap.xml`. Crie também o perfil da empresa no Google Meu Negócio.

## Onde mexer
- Textos: arquivos `.html` na raiz.
- Cores e tipografia: `assets/css/style.css` (variáveis no início).
- Logo, monogramas e fontes: pasta `assets/`, arquivos originais do kit de marca.
