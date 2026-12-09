# Site RSETTE Psicologia e Desenvolvimento Humano

Site estático em HTML, CSS e um pouco de JavaScript. Não precisa de servidor nem de etapa de compilação. É publicado pelo GitHub Pages (ramo `main`, pasta raiz).

## Páginas
`index.html` (Início), `sobre.html`, `para-empresas.html`, `para-pessoas.html`, `palestras.html`, `em-pauta.html`, `contato.html` e `404.html`.

## Onde mexer
- Textos: direto nos arquivos `.html`.
- Cores, fontes e espaçamentos: `assets/css/style.css` (as cores da marca estão no início do arquivo).
- Logo, monogramas, ondas e padronagem: `assets/img/`, arquivos originais do kit da marca, sem alteração.
- Fontes: `assets/fonts/` (Cormorant Garamond e Quicksand, licença SIL Open Font License).

## Nova matéria na página Em pauta
1. Em `em-pauta.html`, copie um bloco `<li class="materia" ...>...</li>` inteiro e cole no ano certo, na posição da data (da mais recente para a mais antiga).
2. Troque o endereço, a data (no texto e no `datetime`, no formato ano-mês-dia), o título, a linha do veículo e o `data-veiculo`.
3. O filtro por veículo se atualiza sozinho a partir do `data-veiculo`. Use sempre o mesmo nome para o mesmo veículo.
4. Se quiser que ela apareça no Início, troque também uma das três matérias de `index.html`.

## Depois de mudar o CSS ou o JavaScript
Troque o número depois de `?v=` em `style.css?v=...` e `main.js?v=...` em todas as páginas (qualquer número novo serve). Assim o celular baixa a versão nova e não mostra o site com estilo antigo.

## Endereço do site
`python3 definir-endereco.py https://NOVO-ENDERECO/` troca o endereço em todos os arquivos (canonical, Open Graph, sitemap e dados estruturados). Use quando o site ganhar domínio próprio. Depois, no repositório, em Settings, Pages, preencha "Custom domain" e marque "Enforce HTTPS".
