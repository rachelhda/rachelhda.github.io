# Portfólio Rachel Haddad

Site do portfólio, feito só com HTML, CSS e um pouco de JavaScript, para publicar de graça no GitHub Pages.

## O que tem em cada arquivo

| arquivo | o que faz |
|---|---|
| `index.html` | a capa: aba inicial em tela cheia, com o fundo do portfólio e links para as outras abas |
| `trabalhos.html` | índice dos trabalhos selecionados, com os ícones numerados |
| `projeto-1.html` … `projeto-6.html` | uma página para cada projeto |
| `sobre.html` | foto e experiências profissionais |
| `curriculo.html` | a aba de currículo |
| `style.css` | toda a aparência: cores, fonte, tamanhos, layout no celular |
| `script.js` | visualizador: abre as imagens em alta resolução, com zoom e arraste |
| `imagens/` | fundo da capa, autorretrato, foto e cada desenho dos projetos em versão leve (para a página carregar rápido). Os nomes começam pelo número do projeto: `p1-...`, `p2-...` |
| `imagens/alta/` | os mesmos desenhos na maior resolução disponível no PDF, abertos no zoom |
| `imagens/icones/` | os ícones numerados de cada projeto |
| `curriculo-rachel-haddad.pdf` | o PDF que o botão "baixar PDF" entrega |

## Como publicar no GitHub Pages

1. Crie uma conta em github.com (o nome de usuário vira o endereço do site).
2. Clique em **New repository** e dê o nome exato `SEU-USUARIO.github.io` (por exemplo, `rachelhaddad.github.io`). Deixe como **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**, arraste **todo o conteúdo desta pasta** (os arquivos e a pasta `imagens`, não a pasta de fora) e clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em *Source*, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
5. Em 1 a 3 minutos o site estará em `https://SEU-USUARIO.github.io`.

Para mudar algo depois: abra o arquivo no GitHub, clique no lápis (✏️), edite e clique em **Commit changes**. O site se atualiza sozinho em poucos minutos.

## Ajustes comuns

- **Tamanho do desenho na capa:** no `style.css`, em `.capa-retrato`, mude os valores de `width`.
- **Trocar cores:** no topo do `style.css`, em `:root`, mude os códigos (`--lima`, `--lavanda`, `--verde`, `--roxo`...).
- **Adicionar um projeto:** duplique um `projeto-N.html` (ex.: salve como `projeto-6.html`), troque ícone, textos e imagens. Depois, no `trabalhos.html`, copie um `<a class="cartao">` e aponte para a página nova. Use `class="pagina-projeto verde"` para cartografias e `roxo` para projetos urbanos.
- **Trocar uma imagem:** coloque a versão leve (até ~1600 px) em `imagens/` e a de alta resolução em `imagens/alta/`, com o mesmo nome, e ajuste `src` e `data-full` no HTML.
- **Atualizar o currículo:** edite o `curriculo.html` e substitua o `curriculo-rachel-haddad.pdf` pelo PDF novo, com o mesmo nome.

## Como funciona a diagramação das imagens

Em cada `projeto-N.html`, as imagens ficam dentro de `<div class="galeria">`:

- `<div class="linha">` coloca desenhos lado a lado, todos com a mesma altura. O valor `--r` de cada um é a proporção largura ÷ altura da imagem.
- `<div class="coluna">` empilha desenhos dentro de uma linha.
- Uma `<figure>` fora de qualquer linha ocupa a largura toda.

No celular, tudo fica empilhado automaticamente.
