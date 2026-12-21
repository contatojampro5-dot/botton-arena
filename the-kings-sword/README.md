# The King's Sword

Jogo de estratégia e defesa viking para celular, feito em um único arquivo HTML com Three.js.

## Como jogar

Abra o `index.html` no navegador (precisa de internet para carregar o Three.js e as fontes).

- Arraste o dedo na metade esquerda da tela (ou WASD) para andar com o Wulfgar.
- **Loja**: abas Defesas, Economia, Exército e Mercado; escolha o estilo (ex.: paliçada, muro de pedra, muralha) e toque em Colocar.
- **Muros**: coloque o primeiro e use as setas para continuar a fileira sem andar; ↶ desfaz.
- **Guerra (⚑)**: Sala de Guerra com ordens por tropa (parede de escudos, flancos, por trás, dividir, arqueiros a distância) e planos prontos.
- **Personagem**: nome, Presente do Rei (classe com bônus), origem e visual.
- Toda construção leva um tempo de obra; o Wulfgar perto acelera.
- De dia você constrói e melhora; de noite os vikings atacam.

## Versões

- **Raposinha 3D**: o mascote virou modelo 3D de papel dobrado (corpo, pernas, rabo, cabeça, orelhas e lenço que se mexem), com sombra real; corre, senta, acena, pula, olha em volta, se coça, gira atrás do rabo, fica triste e comemora. Sai a folha de quadros 2D (arquivo ficou ~190 KB menor).
- **Mascote raposinha**: a raposa de papel segue o herói (corre para a esquerda/direita, senta quando ele para, acena, pula, olha em volta e se coça; fica triste quando o herói apanha e comemora quando a noite acaba). Folha de quadros embutida em WebP.
- **Evoluções e animais**: cada nível tem visual próprio (nível 1 palha e tronco; nível 2 enxaimel e telha de madeira; nível 3 pedra, ardósia, ouro, chão calçado, lanternas e braseiros; Salão 4/5 com torres e cúpulas); Curral também evolui; animais (galinha, ovelha, porco, vaca) à venda na aba Fazenda da loja.
- **Construções detalhadas**: texturas de papel pintado (tábua, tronco, pedra, palha, telha, reboco, ferro), telhados em camadas, enxaimel, portas com dobradiças, janelas com postigos, cabeças de dragão, barris, caixas, sacos, lenha, tochas e bandeiras de pano; peças juntadas por material para não pesar.
- Proporção: bonecos 26% menores e construções 32% mais altas (gente cabe na porta do portão e da casa).
- Sem neblina; golpes variados (de cima, de lado, estocada, de baixo, escudada, chute), arco puxando a corda, guarda de luta, tranco ao apanhar e queda ao morrer; cada boneco ocupa o próprio espaço (não se amontoam).
- Personagens realistas de papel: esqueleto com quadril, cintura, peito, ombro, cotovelo, punho, mão com dedos, joelho e bota; corpos magro/médio/forte/gordo; 6 cabelos e 5 barbas (sorteados na tropa e escolhidos no herói); pano com trama e capa/saia que balançam (metal, couro e madeira continuam duros).
- Tela do herói no celular: deitado, o herói ficou grande e visível (tudo se ajusta a telas baixas); o herói aparece de frente e balança devagar (arrastando gira inteiro); em pé, os botões viram "🎲 Sortear" e "⚔ Pronto!" para caber.
- Tela do herói nova, com cara de jogo: o herói em 3D gira num pedestal com luz (dá para girar arrastando), nome numa faixa vermelha, barras de Ataque/Defesa/Riqueza/Exército, abas Presente/Origem/Visual com cartões grandes e ícones, bolinhas de cor, botão 🎲 Sortear visual e ⚔ Pronto para a batalha.
- Organização com cara de jogo: menu com JOGAR em destaque e blocos Herói/Vilas/Missões (bolinha vermelha quando há prêmio); Ajuda separada por assuntos (Básico, Construir, Exército, Fazenda, Online); loja com explicação em cada aba, selo NOVO e bolinha nas abas; a Fazenda (plantações, curral, terreno) libera no Salão nível 2 com um cartão de NOVIDADE a cada nível do Salão; botão Guerra só aparece quando há quartel ou cercado; o prédio de comida virou "Moinho" (para não confundir com a aba Fazenda).
- Fazendinha e terras: aba Fazenda na loja com sementes (trigo, cenoura, repolho, abóbora, linho); compra a semente, toca em Plantar e coloca o canteiro; a planta cresce em etapas e o agricultor colhe e replanta sozinho. Curral com galinhas, ovelhas, porcos e vacas (a vaca é a mais cara e a que mais rende). Comprar terreno: o mapa fica 20% maior a oeste, a leste e ao norte, com mais árvores; o mar continua no sul.
- Editor de terreno antes da partida (✏️ no cartão do mapa): estradas, rios (pontes automáticas onde cruzam caminhos), pontes, morros, árvores, pedras, apagar, desfazer, mover e zoom; mar e entradas vikings fixos; cada mapa guarda o seu terreno e a partida usa ele (e a partida salva lembra o terreno com que começou).
- HUD compacto: herói, dia/relógio, salão, recursos e povo ficam num botão só no canto (mostra dia, hora e duas barrinhas de vida); tocando abre o painel "Seu reino" com tudo. Dá para voltar ao HUD antigo em Ajustes → Jogo. Corrigido o título encavalado no Relatório da Noite.
- H: progresso salvo na nuvem (vale em outro aparelho); aviso "Sua vila foi atacada" com botão de vingança; ranking de troféus e de clãs; clãs/aliados (não se atacam); herói 👑 e magias (flechas, cura, fúria) na Batalha de Vilas; armadura e arma da forja aparecem no herói; Capítulo IV "Margens do Tâmisa" com o chefe Guthrum; missões do dia e presente por entrar; ajuda das novidades; música com tambores de guerra, baixo e coro; Capítulo III um pouco mais fácil; miniatura do link.
- Celular: o tutorial e os avisos não cobrem mais o HUD nem os botões (em pé ficam abaixo do HUD; deitado o tutorial vai para baixo); a barra da construção escolhida não passa mais por cima do botão Colocar.
- Polimento: mapa da Sala de Guerra não vaza mais da janela; Batalha de Vilas encaixa construções que não cabiam, aviso de onde soltar tropas, salão derrubado vira ruína com fumaça, tropas não ficam paradas no salão caído; nome do herói em todos os textos; chuva mais leve.
- Batalha de Vilas: sua vila é publicada e outros jogadores podem atacá-la (e você ataca a deles); mova a bandeira, solte as tropas, ganhe estrelas e troféus; 3 vilas de treino.
- Roupas do herói (túnica, cota de malha, manto de nobre com coroa, peles vikings); cada origem tem elmo e brasão próprios no escudo; estilos de telhado para todas as construções.
- Construções dentro de muro fechado ficam protegidas (+15% produção, −25% de dano); Sala de Guerra com mapa da vila para marcar onde escudos, guerreiros e arqueiros ficam.
- Clima: chuva, tempestade com raios, neblina e neve, mudando o alcance das flechas e a velocidade.
- Cenas de cinema (faixas pretas, câmera passeando, legendas) no começo de cada capítulo, no chefe e na história; narração por voz opcional.
- Ferreiro martelando na bigorna com faíscas; sons de escudo quebrando, ordem de guerra, rajada de flechas, parede de escudos, chuva e trovão; mapa 3 um pouco mais justo.
- Exército e população: casas dão moradores e impostos, moradores trabalham, soldados saem do povo; Quartel (10/20/30) e Cercado dos Arqueiros (20/32/45); relatório de baixas a cada amanhecer.
- Sala de Guerra com formações, escudo com vida própria e bônus de flanco; HUD nova; Loja com estilos e limites pelo nível do Salão; Mercado.
- Criação de personagem; campanhas de 10, 12 e 15 noites com história ao longo das noites; Salão até nível 5; salvamento automático e Continuar.
- Soldados desenhados em lote (muito mais leve com exército grande).
- Muros em grade estilo "encaixe", tempo de obra com andaime, inimigos que contornam muros e quebram o ponto mais fraco.
- Falas do herói na beira da água; cais acessível; litoral contínuo; sombras de nuvem suaves.
- Polimento final: desempenho (menos peças desenhadas), memória estável, limpeza de código, ajuda e tutorial da vila.
