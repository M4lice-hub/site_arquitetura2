# Design System do Projeto — Identificação e Integração de Referências

## 1. Referências Utilizadas
Este projeto combina dois Design Systems de estética editorial e arquitetônica, unificados sob uma identidade visual quente, limpa e consistente:

* **MANNA (Referência Principal):** Define a identidade cromática de destaque (terracota/ferrugem), o contraste de títulos, as linhas divisórias finas (*hairline rules*), o tratamento fotográfico em tela cheia (*full-bleed*) e a atmosfera de monografia de arquitetura.
* **Oakâme (Referência Complementar):** Fornece a estrutura para componentes funcionais de navegação e venda (botões em formato *pill*, cards de projetos, grelha modular de `20px` e tons neutros intermediários para textos longos e metadados), suprindo a ausência de elementos de interface no MANNA.

---

## 2. Tokens de Cores (Paleta Unificada)
A paleta mantém o fundo quente em papel/pedra e utiliza a cor terracota do MANNA como único acento cromático, apoiada pelos tons neutros de leitura do Oakâme:

| Nome | Valor | Token CSS | Origem | Função no Projeto |
| :--- | :--- | :--- | :--- | :--- |
| **Bone** | `#f2edde` | `--color-bone` | MANNA | Fundo principal da página (*canvas*) e superfícies base |
| **Linen Canvas** | `#f6f1eb` | `--color-linen-canvas` | Oakâme | Fundo de cards de projetos, sobreposições sutis e áreas de destaque leve |
| **Rust** | `#af6446` | `--color-rust` | MANNA | Cor de destaque principal (botões de ação/compra, faixas de seção e rodapé) |
| **Ink** | `#000000` | `--color-ink` | MANNA | Títulos monumentais, bordas finas (*hairline rules*) e contraste máximo |
| **Walnut Ink** | `#403a34` | `--color-walnut-ink` | Oakâme | Botões secundários, controles selecionados e subtítulos de apoio |
| **Charcoal Note** | `#595959` | `--color-charcoal-note` | Oakâme | Corpo de texto corrido, especificações técnicas e descrições dos projetos |
| **Slate Whisper** | `#656565` | `--color-slate-whisper` | Oakâme | Legendas de plantas, metragem, textos auxiliares e metadados |

---

## 3. Tipografia e Hierarquia
Seguindo o ritmo editorial de contraste extremo presente tanto no MANNA quanto no Oakâme (*whisper and shout*):

* **Títulos Monumentais (Display):** Fonte geométrica grotesca (`weight: 300` ou `500`), em escala ampla para chamadas da Hero e nomes dos projetos arquitetônicos, utilizando `--color-ink`.
* **Rótulos e Categorias (Whisper):** Caixa alta (*uppercase*) em tamanho reduzido (`10px` a `12px`) com espaçamento entre letras (*letter-spacing*) aberto para áreas, metragens e navegação.
* **Texto Corrido e Legendas:** Tipografia humanista limpa e legível em `--color-charcoal-note` e `--color-slate-whisper`, posicionada nas margens inferiores (*gutters*) das imagens.

---

## 4. Espaçamento e Grelha (Grid)
* **Sistema de Grelha:** Grelha arquitetônica limpa com espaçamento (*gutter*) padrão de `20px` (origem: Oakâme).
* **Respiro Editorial:** Margens amplas e preenchimento interno (*padding*) entre `8px` e `20px` nos componentes, evitando poluição visual e mantendo o foco nas plantas e renderizações.

---

## 5. Componentes, Tabelas e Tratamento Visual
* **Botões (Origem: Oakâme adaptado):** Controles em formato *pill* (bordas totalmente arredondadas) com bordas finas de `1px`.
  * *Botão Primário (CTA de compra/orçamento):* Fundo `--color-rust` com texto em `--color-bone`.
  * *Botão Secundário (detalhes/plantas):* Fundo transparente ou `--color-linen-canvas` com borda e texto em `--color-walnut-ink`.
* **Cards de Projetos (Origem: Oakâme + MANNA):** Superfície em `--color-linen-canvas` delimitada por linhas finas (`1px solid #000000`), sem sombras pesadas ou gradientes, exibindo a imagem do imóvel e legenda técnica logo abaixo.
* **Tabelas Técnicas (Origem: MANNA + Oakâme):** Tabelas minimalistas sem preenchimento pesado, separadas apenas por linhas horizontais finas (`--color-ink`) para apresentar ficha técnica (área total, quartos, dimensões do terreno e valores).
* **Tratamento de Imagens e Vídeo Hero (Origem: MANNA):** Renderizações e vídeos em tela cheia (*full-bleed*) sem filtros artificiais ou gradientes por cima, valorizando a iluminação natural das maquetes 3D e fachadas.
* **Animações e Efeitos:** Transições suaves e discretas (`0.3s ease`) em estados de *hover* nos botões e abertura fluida do vídeo de transformação arquitetônica na seção Hero.
*