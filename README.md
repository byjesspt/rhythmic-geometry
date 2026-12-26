# Rhythmic Geometry

**Polirritmia, síntese sonora e geometria generativa — Jéssica Peixoto**

*Obra audiovisual interativa · Investigação artística · 2026*

![Filamentos luminosos resultantes da sobreposição de quatro divisões rítmicas](docs/filamentos.jpg)

**[ABRIR A APLICAÇÃO](https://byjesspt.github.io/rhythmic-geometry/)** · [Descarregar o projeto (ZIP)](https://github.com/byjesspt/rhythmic-geometry/archive/refs/heads/main.zip)

## Conceito

Rhythmic Geometry parte de uma pergunta: **que forma pode assumir a sobreposição de ritmos?**

A obra explora as relações entre a organização temporal do som, as proporções matemáticas e a composição visual. Várias divisões rítmicas coexistem num mesmo ciclo e dão origem a estruturas que se cruzam, se acumulam e se transformam no tempo.

O ritmo deixa de ser apenas um acontecimento audível e torna-se uma entidade visual. A coincidência entre ataques pode produzir pontos de convergência luminosa; a persistência dos rastos permite observar a passagem do tempo na imagem.

A obra não procura ilustrar uma composição musical preexistente. O som e a imagem são gerados a partir de uma estrutura rítmica comum, que o participante modifica em tempo real. O resultado é simultaneamente um instrumento de exploração audiovisual e uma proposta de criação artística generativa.

## Experiência audiovisual

| Modo | Princípio visual |
| --- | --- |
| **Filamentos** | Trajetórias luminosas entrelaçadas, influenciadas pelas proporções das divisões rítmicas. |
| **Interferência** | Linhas de nível de um campo de ondas sobrepostas. |
| **Ressonância** | Ondas que se expandem e se dissipam a partir dos eventos rítmicos. |
| **Fluxo, Órbitas, Geometria e Radial** | Outras abordagens à organização do movimento, da simetria e da forma. |

| Interferência | Ressonância |
| --- | --- |
| ![Campo circular de linhas de interferência](docs/interferencia.jpg) | ![Ondas concêntricas de ressonância](docs/ressonancia.jpg) |

*Registos visuais produzidos pelo motor gráfico original da obra, com as divisões 3:5:7:11. São exemplos de composições generativas, não imagens estáticas utilizadas pela aplicação.*

## Experimentar

1. Abre a [aplicação](https://byjesspt.github.io/rhythmic-geometry/) e escolhe as divisões rítmicas.
2. Carrega em **Iniciar** para iniciar o movimento.
3. Carrega no botão **Som desligado** para ligar a síntese sonora; ajusta o volume conforme necessário.
4. Explora os separadores **Ritmo**, **Som** e **Visual**.
5. Usa **Exposição** para ocultar os controlos e observar a obra sem interferência da interface.

### Ritmo

- Seleção de divisões simultâneas, com possibilidade de adicionar valores personalizados até 10 000.
- Tempo entre 20 e 300 BPM, pulsação de referência e Tap Tempo.
- Combinações predefinidas: números primos, Fibonacci, potências de dois e outras relações rítmicas.

### Som

- Síntese em tempo real com ondas sinusoidais, triangulares ou dente de serra.
- Frequência fundamental ajustável; a frequência de cada camada corresponde à fundamental multiplicada pela sua divisão.
- Articulações Staccato, Sustain e Drone + Rhythm.
- Controlo dos acentos, duração das notas, mistura individual, metrónomo e pedal contínuo.
- As camadas têm limites de síntese sonora (até 4 000 Hz e 40 ataques por segundo para os ataques rítmicos); valores superiores continuam a poder ter representação visual.

### Visual

- Sete modos de representação, com controlos de intensidade luminosa, densidade, espessura, rotação e persistência dos rastos.
- Realce a vermelho das coincidências rítmicas nos modos aplicáveis.
- Exportação de uma composição em PNG.
- Modo de exposição em ecrã inteiro, quando suportado pelo navegador.

## Contextos de criação e apresentação

O projeto foi desenvolvido como uma experiência digital interativa. A sua estrutura permite explorar possibilidades de apresentação em:

- instalações audiovisuais e projeções;
- performances experimentais;
- investigação artística da relação entre som e imagem;
- laboratórios criativos e contextos de educação musical, nomeadamente na exploração da polirritmia.

Estas são possibilidades de desenvolvimento e apresentação, não um registo de exposições já realizadas.

## Instalação e funcionamento

A obra é executada inteiramente no navegador, sem conta nem dependências externas na versão publicada.

### Aplicação web

Abre a aplicação através do GitHub Pages. Num navegador compatível com PWA, seleciona **Instalar** ou **Adicionar ao ecrã principal**. No iPhone, a opção pode estar no menu Partilhar do Safari.

Após o primeiro carregamento online bem-sucedido e a ativação do service worker, os recursos da aplicação podem ser utilizados offline. A disponibilidade da instalação depende do navegador e do dispositivo.

### Execução local

[Descarrega o ZIP do repositório](https://github.com/byjesspt/rhythmic-geometry/archive/refs/heads/main.zip), extrai os ficheiros e, na pasta extraída, inicia um servidor estático com Python 3:

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080`.

### Estrutura técnica

| Ficheiro | Função |
| --- | --- |
| `index.html` | Entrada e carregamento da aplicação. |
| `sketch.js` | Interface, motor rítmico e harmónico, síntese Web Audio e desenho generativo. |
| `canvas-runtime.js` | Implementação Canvas 2D das funções de desenho utilizadas na versão autónoma. |
| `app.js` | Instalação e registo do service worker. |
| `manifest.webmanifest`, `service-worker.js`, `icons/` | Metadados PWA, cache offline e ícones. |
| `docs/` | Documentação visual da obra. |

O sketch original também pode ser editado no [p5.js Web Editor](https://editor.p5js.org/). A versão publicada não depende do carregamento da biblioteca p5.js.

Para republicar no GitHub Pages, mantém os ficheiros na raiz, incluindo `.nojekyll` e `icons/`, e configura **Settings → Pages → Deploy from a branch → main → / (root)**. Em futuras alterações da aplicação, atualiza a versão da cache no service worker.

**Privacidade:** a aplicação não requer microfone, não recolhe dados pessoais, não utiliza contas próprias nem envia áudio para serviços externos.

## Sobre a autora

**Jéssica Peixoto** · Percussionista e artista, com formação em criação artística contemporânea.

Rhythmic Geometry cruza a prática musical e a exploração da linguagem visual generativa, com particular interesse pela relação entre ritmo, estrutura, movimento e perceção.

Projeto relacionado: [Palimpsest — Pintura sonora e memória](https://github.com/byjesspt/palimpsest).

## English summary

Rhythmic Geometry is an interactive audiovisual artwork exploring polyrhythm, sound synthesis and generative geometry. Its visual and sonic structures share a rhythmic engine: participants change simultaneous rhythmic divisions, timbre and visual parameters to explore the relationship between time, sound and form.

## Autoria e direitos de utilização

**© 2026 Jéssica Peixoto. Todos os direitos reservados / All rights reserved.**

A obra encontra-se publicamente disponível para consulta, experimentação pessoal e documentação do projeto. Esta disponibilização não constitui uma licença de código aberto nem uma autorização geral de reprodução, adaptação, redistribuição, exploração comercial ou apresentação pública da obra.

Para reutilizar a obra, o código ou os registos visuais, ou para propostas de exposição, colaboração e integração noutros projetos, solicita autorização prévia à autora, sem prejuízo dos direitos garantidos pela legislação aplicável e pelos termos da plataforma.

Consulta [COPYRIGHT.md](COPYRIGHT.md) para mais informações.
