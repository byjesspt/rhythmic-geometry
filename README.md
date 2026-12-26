# rhythmic-geometry
Interactive audiovisual polyrhythm laboratory

Obra audiovisual interativa: polirritmia, síntese sonora e geometria generativa.

## ▶ [ABRIR A APLICAÇÃO](https://byjesspt.github.io/rhythmic-geometry/)

Abre no navegador, onde podes experimentar a obra e instalar a PWA.

## Desenvolvimento

O sketch.js original pode ser editado diretamente no p5.js Web Editor. Na versão PWA, canvas-runtime.js implementa as funções Canvas 2D utilizadas por este sketch sem depender de bibliotecas externas. Para experimentar localmente, abrir um servidor estático neste diretório (por exemplo, python3 -m http.server 8080) e aceder a http://localhost:8080.

## GitHub Pages

Publicar os ficheiros na raiz do repositório, mantendo a pasta icons/ e o ficheiro .nojekyll. Nas Settings → Pages, escolher Deploy from a branch, main e / (root). O manifesto e o service worker utilizam caminhos relativos compatíveis com o subdiretório do GitHub Pages.

Para instalar no Android, abrir o endereço HTTPS da aplicação no Chrome e escolher a opção de instalação ou Adicionar ao ecrã principal. A primeira visita deve terminar online para preparar a cache de funcionamento offline. Nas atualizações, incrementar a versão CACHE em service-worker.js.

A aplicação não guarda dados pessoais, não tem contas próprias e não faz chamadas a serviços externos.
