# HyFilms (Portal de Filmes)

Portal de filmes em português que consome a API do [The Movie Database (TMDB)](https://www.themoviedb.org/): o que está em cartaz no Brasil, populares, mais bem avaliados, ficha completa de cada filme e onde assistir.

🔗 **Demo:** https://hyfilms.vercel.app

Nasceu como trabalho da disciplina de **Desenvolvimento de Interfaces Web** (HTML, CSS e JavaScript puro) e foi reescrito em Next.js.

## Funcionalidades
- Letreiro com os filmes em cartaz no Brasil, além de populares, mais bem avaliados e próximas estreias
- Busca por título
- Página do filme com sinopse, nota, classificação indicativa, direção, elenco, trailer e onde assistir (assinatura, aluguel e compra)
- **Minha lista:** guarde filmes para ver depois (salva no navegador)
- **Sua avaliação:** estrelas e comentário por filme (salvos no navegador)
- Cards com inclinação 3D e reflexo no hover, trilhos com setas, letreiro com vitrine de pôster que acompanha o título em foco e trailer num player dentro da página
- Transição em que o pôster clicado viaja até a ficha do filme (View Transitions API)
- A chave do TMDB fica só no servidor; as respostas da API são guardadas em cache

## Stack
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · API do TMDB

## Como rodar
```bash
npm install
cp .env.example .env.local   # preencha TMDB_API_KEY com a sua chave v3 do TMDB
npm run dev
```

Sem a chave o projeto compila, mas a home só mostra o aviso de configuração. Em produção, defina `TMDB_API_KEY` nas variáveis de ambiente antes do build.

Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.
