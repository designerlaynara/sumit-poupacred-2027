# Summit Poupacred 2027 — Site do cronograma

Site estático (HTML, CSS e JavaScript puros, sem etapa de build) do Summit Poupacred 2027.

## Páginas
- `index.html`: início
- `cronograma.html`: cronograma com abas Dia 1 / Dia 2 (`cronograma.html#dia-2` abre direto no Dia 2)
- `informacoes.html`: data, local, formato e parceiros
- `404.html`: página de erro

## Como atualizar o cronograma
Edite **somente** `assets/js/cronograma-dados.js`. Cada linha tem `hora`, `pauta`, `responsavel` e `tipo`:

| tipo | uso |
|---|---|
| `destaque` | apresentação (fundo vermelho) |
| `padrao` | pauta comum |
| `intervalo` | coffee break / almoço |
| `definir` | pauta a definir |

Troque também a data em `atualizadoEm`. Ao fazer o commit no GitHub, o Netlify publica sozinho.

## Rodar localmente
```bash
python3 -m http.server 8000
```
Depois abra http://localhost:8000.

## Deploy
O Netlify lê o `netlify.toml` (pasta publicada: raiz, sem comando de build).
O site está marcado como `noindex` (não aparece no Google), por ser um evento interno.
