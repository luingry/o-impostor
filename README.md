<p align="center">
  <img src="public/icons/icon-192.png" alt="Ícone do jogo: um rosto dividido ao meio, metade inocente, metade impostor" width="112" height="112" />
</p>

<h1 align="center">O Impostor</h1>

<p align="center">
  <strong>Todos recebem a mesma palavra. Menos um.</strong><br />
  Um jogo de festa para um celular só. Passem o aparelho, conversem e descubram quem está fingindo.
</p>

<p align="center">
  <a href="https://github.com/luingry/o-impostor/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/luingry/o-impostor/ci.yml?style=flat-square&label=testes&color=E3141E" alt="Situação dos testes" /></a>
  <img src="https://img.shields.io/badge/PWA-funciona%20offline-E3141E?style=flat-square" alt="PWA, funciona offline" />
  <img src="https://img.shields.io/badge/jogadores-3%20a%2016-0C0506?style=flat-square" alt="3 a 16 jogadores" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-555?style=flat-square" alt="Licença MIT" /></a>
</p>

<p align="center">
  <a href="https://impostor.luingry.com.br"><b>▶ Jogar agora</b></a>
  &nbsp;·&nbsp;
  <a href="#como-jogar">Como jogar</a>
  &nbsp;·&nbsp;
  <a href="#instalar-no-celular">Instalar no celular</a>
  &nbsp;·&nbsp;
  <a href="#para-quem-programa">Para quem programa</a>
</p>

<p align="center">
  <img src="docs/inicio.webp" alt="Tela inicial: uma multidão de rostos iguais e, no meio, o impostor tirando a máscara" width="24%" />
  <img src="docs/inocente.webp" alt="Carta de um inocente, com a palavra Brigadeiro" width="24%" />
  <img src="docs/impostor.webp" alt="Carta do impostor: no lugar da palavra, só uma dica" width="24%" />
  <img src="docs/revelacao.webp" alt="Revelação: Bruno é impostor" width="24%" />
</p>

## Como jogar

Juntem de 3 a 16 pessoas e um celular. Não precisa de conta nem de internet depois da primeira visita.

1. **Passem o celular.** Cada um segura a carta e vê a palavra em segredo. Ao soltar, ela se fecha. O impostor só descobre que é o impostor.
2. **Conversem.** Na sua vez, diga algo ligado à palavra. Claro demais ajuda o impostor; vago demais levanta suspeita.
3. **Acusem.** Quando o tempo acabar, a mesa decide quem está fingindo.
4. **Última chance.** Impostor pego ainda vence se adivinhar a palavra.

| Como a rodada termina | Quem pontua |
| --- | --- |
| A mesa pega todos os impostores, e eles erram a palavra | 1 ponto para cada inocente |
| A mesa pega todos os impostores, mas eles acertam a palavra | 1 ponto para cada impostor |
| Algum impostor escapa | 2 pontos para cada impostor |

## Do jeito da sua turma

<img src="docs/ajustes.webp" alt="Ajustes da partida: dica para o impostor, tempo de conversa e categorias" width="250" align="right" />

- **Tempo:** de 30 segundos a 15 minutos, ou sem limite. Dá para pausar e somar 1 minuto no meio da conversa.
- **Categorias:** 24 temas com mais de 100 palavras cada, de Comida a Terror. As palavras não se repetem até acabarem.
- **Impostores:** até 3, conforme o número de jogadores.
- **Dica para o impostor:** escolha entre a categoria, uma palavra parecida (a palavra é Pizza, ele vê Lasanha) ou nenhuma.
- **Esqueceu a palavra?** Reveja sua carta sem parar a rodada.
- **Placar:** fica salvo entre as rodadas, e a partida continua de onde parou se o app fechar.

Nomes, placar e partidas ficam só no seu aparelho.

<br clear="right" />

## Instalar no celular

Abra **[impostor.luingry.com.br](https://impostor.luingry.com.br)**. O jogo oferece a instalação sozinho. Se você fechou o convite:

- **Android (Chrome):** toque em **Instalar** na tela inicial do jogo.
- **iPhone (Safari):** toque em **Compartilhar** e em **Adicionar à Tela de Início**.

## Para quem programa

Feito com React, TypeScript, Vite e [Motion](https://motion.dev). É um site estático, sem servidor.

```bash
pnpm install
pnpm dev      # http://localhost:5191
pnpm test     # regras do jogo
pnpm build    # gera dist/
```

| Onde | O quê |
| --- | --- |
| [`src/words.ts`](src/words.ts) | Categorias e palavras, agrupadas por semelhança |
| [`src/game.ts`](src/game.ts) | Regras, sorteio, relógio e placar |
| [`src/screens.tsx`](src/screens.tsx), [`src/setup.tsx`](src/setup.tsx) | Telas |
| [`src/sound.ts`](src/sound.ts) | Sons, sintetizados no próprio navegador |
| [`art/`](art) | Prompts e exportação das ilustrações |

Cada push na `main` roda os testes e, se passarem, publica o site pela Cloudflare.

**Quer sugerir palavras?** Edite `src/words.ts` e abra um pull request. Ponha a palavra no grupo das parecidas, porque a dica do impostor sai dali. Uma categoria nova também precisa de um ícone em `public/img/cat/<id>.webp`.

As ilustrações foram geradas com Gemini.

## Licença

[MIT](LICENSE)
