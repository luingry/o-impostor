export interface Category {
  id: string
  name: string
  /** Palavras parecidas entre si; a dica do impostor sai do mesmo grupo da palavra. */
  groups: string[][]
  words: string[]
}

const category = (id: string, name: string, text: string): Category => {
  const groups = text.split('|').map((group) => group.split(',').map((word) => word.trim()))
  return { id, name, groups, words: groups.flat() }
}

// Vírgula separa palavras; barra separa grupos. Todo grupo precisa de pelo menos duas palavras.
// Categoria nova entra sempre no fim: loadState usa a posição para saber quais o jogador já conhecia.
export const CATEGORIES: Category[] = [
  category('comida', 'Comida', `
    Pizza, Lasanha, Macarrão | Hambúrguer, Cachorro-quente, Misto-quente | Brigadeiro, Chocolate | Pudim, Gelatina | Sorvete, Açaí |
    Feijoada, Moqueca, Strogonoff | Sushi, Camarão | Churrasco, Espetinho | Coxinha, Pastel | Pão de queijo, Queijo | Tapioca, Panqueca |
    Omelete, Ovo frito | Pipoca, Milho verde, Batata frita | Salada, Sopa | Melancia, Abacaxi | Banana, Morango | Bolo de cenoura, Torta de limão |
    Arroz, Farofa | Café, Chá | Nhoque, Ravióli, Canelone | Esfirra, Quibe, Empada | Beijinho, Cajuzinho, Paçoca | Brownie, Cookie, Cupcake |
    Picolé, Milk-shake | Vatapá, Acarajé, Caruru | Temaki, Sashimi, Yakisoba | Picanha, Linguiça, Costela | Frango assado, Peru de Natal |
    Bacon, Presunto, Salame, Mortadela | Requeijão, Manteiga, Margarina | Iogurte, Leite condensado, Doce de leite | Maçã, Pera |
    Laranja, Limão, Tangerina | Uva, Cereja, Jabuticaba | Manga, Mamão, Goiaba | Coco, Abacate | Maracujá, Kiwi | Alface, Rúcula, Couve |
    Tomate, Cebola, Alho | Cenoura, Beterraba, Batata-doce | Mandioca, Inhame | Feijão, Lentilha, Grão-de-bico | Amendoim, Castanha de caju |
    Ketchup, Mostarda, Maionese | Pimenta, Sal, Açúcar | Mel, Geleia | Canjica, Pamonha, Curau | Rabanada, Panetone |
    Croissant, Pão francês, Torrada | Taco, Burrito, Guacamole`),
  category('bichos', 'Bichos', `
    Gato, Cachorro | Elefante, Girafa | Zebra, Cavalo, Camelo | Pinguim, Flamingo, Pato, Galinha | Tubarão, Golfinho, Baleia |
    Jacaré, Cobra, Tartaruga | Macaco, Bicho-preguiça | Coruja, Papagaio, Morcego | Leão, Lobo, Raposa | Porco, Vaca | Coelho, Rato, Canguru |
    Aranha, Formiga, Barata | Abelha, Borboleta | Polvo, Caranguejo | Urso, Panda | Sapo, Lagartixa | Tigre, Onça-pintada, Pantera |
    Rinoceronte, Hipopótamo | Cabra, Ovelha, Bode | Burro, Boi, Búfalo | Veado, Alce, Rena | Gorila, Chimpanzé, Orangotango |
    Hamster, Porquinho-da-índia, Esquilo | Capivara, Anta, Tamanduá | Tatu, Ouriço, Gambá | Tucano, Arara, Periquito | Águia, Gavião, Urubu |
    Pombo, Pardal, Beija-flor | Avestruz, Ema, Pavão | Peru, Ganso, Cisne | Galo, Pintinho | Camaleão, Iguana | Dragão-de-komodo, Dinossauro |
    Foca, Leão-marinho, Morsa | Lula, Água-viva, Estrela-do-mar | Lagosta, Siri | Piranha, Peixe-palhaço, Baiacu | Cavalo-marinho, Arraia |
    Mosquito, Mosca, Pernilongo | Grilo, Gafanhoto, Cigarra | Joaninha, Besouro, Vaga-lume | Escorpião, Lacraia | Minhoca, Lesma, Caracol |
    Carrapato, Pulga, Piolho | Ornitorrinco, Coala | Hiena, Guepardo | Lontra, Castor`),
  category('lugares', 'Lugares', `
    Praia, Ilha, Cachoeira | Hospital, Farmácia | Aeroporto, Metrô, Navio | Escola, Biblioteca | Supermercado, Shopping, Feira livre |
    Cinema, Teatro, Circo | Igreja, Cemitério | Academia, Estádio | Prisão, Delegacia | Zoológico, Fazenda | Museu, Castelo | Restaurante, Padaria |
    Banco, Posto de gasolina | Parque de diversões, Parque aquático | Floresta, Montanha, Deserto, Caverna | Hotel, Acampamento |
    Salão de beleza, Barbearia | Elevador, Escada rolante | Estação espacial, Lua | Piscina, Clube | Posto de saúde, Consultório do dentista |
    Rodoviária, Estação de trem, Ponto de ônibus | Creche, Universidade | Açougue, Peixaria, Hortifrúti | Livraria, Papelaria |
    Loja de brinquedos, Loja de roupas | Pet shop, Clínica veterinária | Casa de shows, Balada, Bar | Sorveteria, Cafeteria, Lanchonete |
    Pizzaria, Churrascaria | Praça de alimentação, Cozinha | Quadra, Pista de skate, Autódromo | Hípica, Haras | Aquário, Jardim botânico |
    Cartório, Fórum, Prefeitura | Correios, Lotérica | Quartel, Corpo de bombeiros | Fábrica, Oficina mecânica, Obra | Escritório, Sala de reunião |
    Estacionamento, Garagem | Lava-rápido, Lavanderia | Hotel-fazenda, Pousada, Resort | Cassino, Salão de jogos | Spa, Sauna |
    Banheiro público, Provador | Sala de espera, Fila | Sótão, Porão | Varanda, Quintal, Jardim | Praça, Parque | Ponte, Túnel, Rodovia |
    Porto, Farol | Pântano, Vulcão | Mirante, Trilha | Galeria de arte, Estúdio de TV | Mosteiro, Templo`),
  category('profissoes', 'Profissões', `
    Médico, Enfermeiro, Dentista, Veterinário | Professor, Cientista | Bombeiro, Salva-vidas | Policial, Detetive, Porteiro |
    Cozinheiro, Padeiro, Garçom | Piloto, Astronauta | Motorista de ônibus, Taxista, Carteiro | Advogado, Juiz | Cabeleireiro, Tatuador, Costureira |
    Pedreiro, Eletricista, Arquiteto | Jornalista, Fotógrafo | Ator, Modelo, Influenciador | Palhaço, Mágico | Jogador de futebol, Árbitro |
    Agricultor, Pescador | Programador, Psicólogo | Gari, Faxineiro | Cirurgião, Anestesista, Pediatra |
    Fisioterapeuta, Nutricionista, Personal trainer | Farmacêutico, Químico, Biólogo | Diretor de escola, Bibliotecário, Babá |
    Soldado, Guarda de trânsito, Segurança | Confeiteiro, Churrasqueiro, Pizzaiolo | Barman, Barista | Açougueiro, Peixeiro, Feirante |
    Comissário de bordo, Capitão de navio, Marinheiro | Caminhoneiro, Motoboy, Maquinista | Mecânico, Borracheiro, Frentista |
    Promotor, Escrivão, Delegado | Manicure, Maquiador, Barbeiro | Estilista, Sapateiro, Joalheiro |
    Encanador, Pintor de parede, Marceneiro, Serralheiro | Engenheiro, Mestre de obras | Repórter, Apresentador de TV, Locutor | Cantor, Músico, DJ |
    Bailarino, Coreógrafo | Escritor, Poeta, Tradutor | Cineasta, Dublador, Roteirista | Trapezista, Domador | Técnico de futebol, Lutador, Surfista |
    Jardineiro, Florista, Vaqueiro | Designer, Publicitário | Contador, Bancário, Economista |
    Corretor de imóveis, Vendedor, Operador de telemarketing | Secretário, Recepcionista | Político, Presidente, Prefeito | Padre, Pastor |
    Coveiro, Agente funerário | Astrônomo, Arqueólogo, Historiador | Guia turístico, Youtuber`),
  category('casa', 'Coisas de casa', `
    Geladeira, Micro-ondas | Sofá, Cadeira de balanço, Rede | Travesseiro, Cobertor | Escova de dentes, Sabonete | Toalha, Papel higiênico |
    Espelho, Relógio | Vassoura, Balde, Lixeira | Controle remoto, Interruptor, Campainha | Chuveiro, Torneira | Panela de pressão, Garrafa térmica |
    Liquidificador, Ventilador | Abajur, Vela | Tesoura, Martelo | Guarda-chuva, Capa de chuva | Cortina, Tapete | Chave, Cadeado |
    Cabide, Pregador de roupa, Ferro de passar | Saca-rolhas, Ralador, Peneira | Mesa, Escada | Fogão, Forno, Cooktop |
    Máquina de lavar, Tanque, Varal | Cama, Berço, Beliche | Guarda-roupa, Cômoda, Gaveta | Lençol, Fronha, Edredom | Colchão, Almofada |
    Pasta de dente, Fio dental, Enxaguante bucal | Xampu, Condicionador, Desodorante | Pente, Secador de cabelo, Chapinha |
    Vaso sanitário, Pia, Banheira | Rodo, Pano de chão, Esfregão | Detergente, Esponja, Água sanitária | Aspirador de pó, Espanador |
    Tomada, Extensão, Lâmpada | Televisão, Rádio, Caixa de som | Telefone, Carregador | Frigideira, Caçarola, Assadeira | Garfo, Faca, Colher |
    Prato, Copo, Xícara | Batedeira, Torradeira, Sanduicheira | Cafeteira, Chaleira | Tábua de corte, Rolo de massa | Abridor de latas, Espremedor |
    Pote de plástico, Papel-alumínio | Chave de fenda, Alicate, Furadeira | Prego, Parafuso | Porta, Janela, Maçaneta | Porta-retrato, Quadro |
    Estante, Mesa de centro | Vaso de planta, Regador | Filtro de barro, Bebedouro | Isqueiro, Fósforo | Agulha, Linha, Botão |
    Calendário, Despertador`),
  category('telas', 'Filmes e séries', `
    Titanic, Avatar | Harry Potter, O Senhor dos Anéis | O Rei Leão, Procurando Nemo | Stranger Things, E.T. | Vingadores, Pantera Negra, Coringa |
    Matrix, De Volta para o Futuro | Friends, Os Simpsons | Shrek, Toy Story, Divertida Mente | Star Wars, Star Trek | Jurassic Park, Tubarão |
    Game of Thrones, Vikings | Breaking Bad, La Casa de Papel | Round 6, Jogos Vorazes | Frozen, Barbie | Velozes e Furiosos, Missão Impossível |
    Cidade de Deus, Tropa de Elite | O Auto da Compadecida, Minha Mãe É uma Peça | Chaves, A Grande Família | Avenida Brasil, O Clone |
    Piratas do Caribe, Indiana Jones | Grey’s Anatomy, House | The Walking Dead, Wandinha, O Exorcista | Esqueceram de Mim, O Grinch |
    Gladiador, Tróia, 300 | Forrest Gump, À Espera de um Milagre | O Poderoso Chefão, Scarface, Peaky Blinders |
    Clube da Luta, Pulp Fiction, Kill Bill | Interestelar, Gravidade, Perdido em Marte | Alien, Predador, O Exterminador do Futuro |
    King Kong, Godzilla | Rocky, Creed | Karatê Kid, Cobra Kai | Os Caça-Fantasmas, Homens de Preto |
    Gente Grande, As Branquelas, Se Beber, Não Case | O Diabo Veste Prada, Meninas Malvadas, Legalmente Loira | Crepúsculo, Diário de uma Paixão |
    Dirty Dancing, Grease, Mamma Mia! | La La Land, O Rei do Show | Moana, Encanto, Valente | Up, Wall-E, Ratatouille |
    Carros, Os Incríveis, Monstros S.A. | A Era do Gelo, Madagascar, Kung Fu Panda | Como Treinar o Seu Dragão, Meu Malvado Favorito |
    A Bela e a Fera, Mulan | Invocação do Mal, It: A Coisa, O Chamado | Pânico, Jogos Mortais | O Sexto Sentido, O Iluminado | Lost, Prison Break |
    The Office, Brooklyn Nine-Nine | How I Met Your Mother, The Big Bang Theory | Black Mirror, Dark | The Crown, Bridgerton |
    Os Normais, Sai de Baixo | Central do Brasil, Ainda Estou Aqui | Malhação, Chiquititas, Carrossel | Senhora do Destino, O Rei do Gado |
    Dexter, Lúcifer`),
  category('esportes', 'Esportes', `
    Futebol, Futsal | Vôlei, Vôlei de praia, Peteca | Basquete, Handebol, Queimada | Natação, Mergulho, Remo | Tênis, Pingue-pongue |
    Judô, Jiu-jítsu, Boxe, Capoeira | Surfe, Skate | Corrida, Maratona | Ciclismo, Fórmula 1, Hipismo | Ginástica, Salto em altura, Halterofilismo |
    Golfe, Sinuca | Xadrez, Dama | Esgrima, Arco e flecha | Rúgbi, Futebol americano | Beisebol, Críquete | Escalada, Paraquedismo |
    Patinação no gelo, Esqui | Boliche, Bocha | Futebol de areia, Futevôlei | Beach tennis, Badminton, Squash |
    Polo aquático, Nado sincronizado, Saltos ornamentais | Caratê, Taekwondo, Kung fu | MMA, Luta livre, Sumô | Bodyboard, Kitesurf, Windsurf |
    Snowboard, Trenó | Patins, Patinete | Triatlo, Pentatlo, Decatlo | Marcha atlética, Revezamento, Corrida com barreiras |
    Salto com vara, Salto em distância | Arremesso de peso, Lançamento de dardo, Lançamento de disco | Mountain bike, BMX | Motocross, Kart, Rali |
    Stock car, Arrancada | Vela, Canoagem, Rafting | Pesca esportiva, Tiro esportivo | Hóquei no gelo, Curling | Lacrosse, Softbol |
    Asa-delta, Parapente, Base jump | Bungee jump, Tirolesa, Rapel | Parkour, Slackline | Crossfit, Musculação, Fisiculturismo |
    Ioga, Pilates, Alongamento | Zumba, Spinning, Hidroginástica | Trilha, Montanhismo, Corrida de orientação | Polo, Rodeio, Vaquejada |
    Cabo de guerra, Queda de braço | Ginástica rítmica, Trampolim acrobático | Dardos, Minigolfe | Pebolim, Futebol de botão |
    E-sports, Pôquer`),
  category('brasil', 'Brasil', `
    Carnaval, Festa junina, Bumba meu boi | Cristo Redentor, Pão de Açúcar | Amazônia, Pantanal | Samba, Axé, Forró |
    Praia de Copacabana, Fernando de Noronha | Cataratas do Iguaçu, Lençóis Maranhenses | Saci-Pererê, Curupira | Caipirinha, Cachaça |
    Chimarrão, Guaraná | Havaianas, Fita do Bonfim | Jogo do bicho, Mega-Sena | Pelourinho, Avenida Paulista, Brasília | Fusca, Kombi |
    Lampião, Zumbi dos Palmares | Pix, SUS | Novela das nove, Big Brother | Rodízio, Boteco | Trio elétrico, Maracanã | Jabuticaba, Caju |
    Paçoca, Cuscuz | Vira-lata caramelo, Capivara | Berimbau, Cuíca | Frevo, Maracatu, Baião | Funk carioca, Sertanejo universitário, Brega |
    Micareta, Círio de Nazaré, Festa do Peão | Copacabana Palace, Theatro Municipal | Elevador Lacerda, Mercado Modelo |
    MASP, Ibirapuera, Rua 25 de Março | Arcos da Lapa, Favela da Rocinha | Gramado, Campos do Jordão | Ouro Preto, Paraty |
    Porto de Galinhas, Jericoacoara, Búzios | Chapada Diamantina, Chapada dos Veadeiros, Bonito | Rio Amazonas, Rio São Francisco |
    Caatinga, Cerrado, Mata Atlântica | Boto cor-de-rosa, Iara | Mula sem cabeça, Boitatá, Lobisomem | Cuca, Sítio do Picapau Amarelo |
    Pão de queijo, Queijo coalho | Acarajé, Vatapá | Feijão tropeiro, Tutu de feijão, Arroz carreteiro | Coxinha, Pastel de feira, Caldo de cana |
    Brigadeiro, Romeu e Julieta | Açaí, Cupuaçu, Tacacá | Arara-azul, Tucano, Mico-leão-dourado | Onça-pintada, Jacaré |
    Ipê-amarelo, Pau-brasil, Vitória-régia | Capoeira, Futebol de várzea | Seleção Brasileira, Copa do Mundo de 1994, Sete a um |
    Enem, Carteira de trabalho, CPF | Urna eletrônica, Congresso Nacional | Real, Cruzeiro | Orelhão, Fita cassete |
    Filtro de barro, Cadeira de praia | Literatura de cordel, Repente | Chapéu de couro, Cuia`),
  category('festa', 'Festa', `
    Bolo de aniversário, Docinho | Balão, Confete, Glitter | DJ, Karaokê | Casamento, Formatura, Chá de bebê | Amigo secreto, Presente |
    Noite de Ano-Novo, Natal | Fogos de artifício, Vela | Festa à fantasia, Halloween | Buquê, Valsa | Cerveja, Champanhe, Open bar |
    Ressaca, Carona | Convite, Lista de convidados | Selfie, Paquera | Churrascada, Festa na piscina | Despedida de solteiro, Festa surpresa |
    Pista de dança, Globo espelhado | Piñata, Dança das cadeiras | Fila do banheiro, Camarote | Segurança, Penetra | Brinde, Discurso |
    Brigadeiro, Beijinho, Bem-casado | Salgadinho, Mesa de frios | Coxinha, Empadinha | Refrigerante, Ponche, Caipirinha |
    Energético, Drinque sem álcool | Copo descartável, Guardanapo, Prato de papel | Chapeuzinho de festa, Língua de sogra, Apito |
    Serpentina, Bexiga d’água, Spray de espuma | Parabéns pra você, Com quem será | Velinha que não apaga, Número do bolo |
    Palhaço, Mágico, Animador | Pula-pula, Piscina de bolinhas | Pescaria, Correio elegante, Quadrilha | Fogueira, Bandeirinha |
    Chá de panela, Chá revelação | Batizado, Primeira comunhão | Bodas de ouro, Renovação de votos | Festa de quinze anos, Baile de debutante |
    Noivo, Noiva, Padrinho | Madrinha, Daminha | Marcha nupcial, Lua de mel | Terno, Vestido de festa | Salto na mão, Maquiagem borrada |
    Banda ao vivo, Playlist, Caixa de som | Jogo de luz, Máquina de fumaça | Pulseirinha, Lista VIP | Fila da entrada, Comanda perdida |
    Garçom, Barman, Cerimonialista | Fotógrafo, Cabine de fotos | Lembrancinha, Centro de mesa | Papai Noel, Ceia, Árvore de Natal |
    Contagem regressiva, Roupa branca | Bloco de rua, Abadá | After, Esquenta | Vizinho reclamando, Polícia na porta`),
  category('musica', 'Música', `
    Violão, Guitarra, Cavaquinho | Bateria, Pandeiro, Triângulo | Piano, Sanfona | Violino, Violoncelo | Flauta, Saxofone |
    Microfone, Fone de ouvido | Rock, Reggae | Sertanejo, Pagode | Funk, Rap | Ópera, Orquestra, Maestro | Jazz, Bossa nova | Show, Rock in Rio |
    Vinil, Playlist | Coral, Banda | Refrão, Letra | Hino Nacional, Canção de ninar | Anitta, Ivete Sangalo | Beatles, Rolling Stones |
    Michael Jackson, Madonna, Beyoncé | Roberto Carlos, Caetano Veloso | Baixo, Ukulele, Banjo | Viola caipira, Harpa | Teclado, Órgão |
    Trompete, Trombone, Tuba | Clarinete, Oboé, Gaita | Gaita de foles, Flauta doce | Tambor, Surdo, Atabaque | Chocalho, Reco-reco, Agogô |
    Prato, Gongo, Xilofone | Palheta, Corda, Afinador | Baqueta, Arco de violino | Partitura, Clave de sol, Nota musical |
    Amplificador, Pedaleira, Caixa de som | Toca-discos, Fita cassete, CD | Walkman, MP3 | Samba, Axé, Forró | MPB, Tropicália | Blues, Soul, Gospel |
    Heavy metal, Punk, Grunge | Eletrônica, House, Trance | K-pop, Reggaeton | Trap, Hip-hop | Valsa, Tango, Salsa |
    Música clássica, Canto gregoriano | Solo de guitarra, Improviso | Karaokê, Dueto | Serenata, Roda de samba | Videoclipe, Turnê, Ingresso |
    Fã-clube, Autógrafo | Backing vocal, Beatbox | Gilberto Gil, Chico Buarque, Tom Jobim | Legião Urbana, Raul Seixas, Cazuza |
    Tim Maia, Jorge Ben Jor | Chitãozinho e Xororó, Zezé Di Camargo | Marília Mendonça, Gusttavo Lima | Queen, AC/DC, Nirvana | Mozart, Beethoven |
    Bob Marley, Elvis Presley`),
  category('tecnologia', 'Tecnologia', `
    Celular, Notebook, Tablet | Wi-Fi, Bluetooth | Videogame, Óculos de realidade virtual | Drone, Satélite | Robô, Inteligência artificial |
    WhatsApp, Instagram, TikTok | YouTube, Streaming, Podcast | Senha, Captcha, Código de barras | Carregador, Bateria | Impressora, Scanner |
    Mouse, Teclado | Câmera, Televisão | GPS, Antena | Emoji, Figurinha, Meme | Hacker, Vírus | Nuvem, Pen drive | Relógio inteligente, Calculadora |
    Carro elétrico, Patinete elétrico | Grupo da família, Aplicativo de entrega | Computador, Servidor | Roteador, Modem, Cabo de rede |
    Webcam, Microfone | Fone sem fio, Caixa de som Bluetooth | Assistente de voz, Chatbot | Facebook, X, LinkedIn | Telegram, E-mail, SMS |
    Zoom, Google Meet | Uber, Waze, Google Maps | Netflix, Spotify | Google, Wikipédia | Link, Site, Blog | Aplicativo, Atualização, Download |
    Backup, Formatação | Antivírus, Firewall | Login, Verificação em duas etapas, Impressão digital | Reconhecimento facial, QR Code |
    Pix, Cartão por aproximação | Bitcoin, Blockchain | Programação, Algoritmo, Bug | Tela azul, Tela quebrada | Bateria viciada, Memória cheia |
    Chip, Processador, Placa de vídeo | HD externo, Cartão de memória, Disquete | Tela sensível ao toque, Caneta digital |
    Controle de videogame, Joystick | Smart TV, Projetor, Decodificador | Impressora 3D, Cortador a laser |
    Lâmpada inteligente, Robô aspirador, Fechadura digital | Painel solar, Turbina eólica | Metaverso, Realidade aumentada | Fax, Pager, Orelhão |
    Spam, Golpe do WhatsApp, Corrente | Stories, Filtro, Live | Hashtag, Curtida, Seguidor | Modo avião, Modo escuro |
    Vácuo no WhatsApp, Áudio de cinco minutos`),
  category('personagens', 'Personagens', `
    Batman, Superman, Homem-Aranha | Mulher-Maravilha, Hulk | Mônica, Cebolinha | Cinderela, Branca de Neve, Pequena Sereia |
    Peter Pan, Pinóquio, Aladdin | Chapeuzinho Vermelho, Cachinhos Dourados | Drácula, Frankenstein, Múmia, Lobisomem | Sherlock Holmes, James Bond |
    Papai Noel, Coelho da Páscoa | Mickey, Pato Donald | Bob Esponja, Minions | Scooby-Doo, Garfield | Pikachu, Sonic, Mario | Goku, Naruto |
    Darth Vader, Coringa | Robin Hood, Zorro | Tarzan, Mogli | Chucky, Annabelle | Emília, Visconde de Sabugosa | Seu Madruga, Chapolin |
    Homem de Ferro, Capitão América, Thor | Viúva Negra, Mulher-Gato | Wolverine, Deadpool | Flash, Aquaman, Lanterna Verde |
    Thanos, Loki, Duende Verde | Arlequina, Pinguim | Magali, Cascão, Chico Bento | Bela Adormecida, Rapunzel, Bela | Elsa, Moana, Mulan |
    Malévola, Cruella, Úrsula | Gato de Botas, Shrek, Burro | Simba, Bambi, Dumbo | Nemo, Dory | Woody, Buzz Lightyear |
    Capitão Gancho, Jack Sparrow | Harry Potter, Hermione, Voldemort | Gandalf, Dumbledore, Merlin | Frodo, Gollum |
    Luke Skywalker, Mestre Yoda, Chewbacca | R2-D2, Wall-E | Exterminador do Futuro, RoboCop | Rocky Balboa, Rambo | Rei Arthur, Dom Quixote |
    Romeu, Julieta | Alice, Chapeleiro Maluco | Homer Simpson, Fred Flintstone | Pica-Pau, Pernalonga, Patolino | Tom, Jerry | Popeye, Olívia Palito |
    Snoopy, Mafalda | Luigi, Princesa Peach, Yoshi | Link, Pac-Man, Lara Croft | Luffy, Sailor Moon, Seiya | Chaves, Quico, Chiquinha |
    Saci-Pererê, Cuca | Freddy Krueger, Jason, Pennywise | Fada do Dente, Bicho-Papão | Barbie, Ken`),
  category('corpo', 'Corpo humano', `
    Olho, Sobrancelha, Cílios | Nariz, Orelha | Boca, Língua, Dente | Cabelo, Barba, Bigode | Mão, Pé | Dedo, Unha | Joelho, Cotovelo | Braço, Perna |
    Coração, Pulmão, Cérebro | Estômago, Umbigo, Barriga | Bumbum, Costas | Pescoço, Ombro | Sangue, Suor, Lágrima | Osso, Músculo |
    Pele, Cicatriz, Tatuagem | Espirro, Soluço, Bocejo | Arroto, Pum | Chulé, Cera de ouvido | Careca, Caspa | Espinha, Verruga |
    Testa, Queixo, Bochecha | Pálpebra, Pupila | Lábio, Gengiva, Céu da boca | Costeleta, Franja, Cavanhaque | Garganta, Pomo de adão, Amígdala |
    Nuca, Clavícula | Axila, Peito, Mamilo | Quadril, Cintura | Coxa, Panturrilha, Canela | Pulso, Tornozelo, Calcanhar | Palma da mão, Sola do pé |
    Polegar, Dedo mindinho, Dedão do pé | Rim, Fígado, Pâncreas | Intestino, Bexiga, Apêndice | Crânio, Mandíbula | Coluna, Costela | Fêmur, Bacia |
    Veia, Artéria | Saliva, Catarro, Remela | Xixi, Cocô | Tosse, Ronco | Cãibra, Formigamento, Arrepio |
    Dor de cabeça, Dor nas costas, Dor de barriga | Febre, Gripe | Ruga, Cabelo branco | Sarda, Pinta, Covinha |
    Cravo, Espinha inflamada, Cicatriz de vacina | Calo, Bolha, Frieira | Hematoma, Galo na cabeça | Dente de leite, Dente do siso |
    Estrabismo, Miopia | DNA, Célula | Gordura, Celulite, Estria | Impressão digital, Cordão umbilical | Tímpano, Nervo |
    Batimento cardíaco, Respiração`),
  category('roupas', 'Roupas', `
    Camiseta, Regata, Camisa social | Calça jeans, Bermuda, Legging | Vestido, Saia | Cueca, Calcinha, Sutiã | Meia, Chinelo |
    Tênis, Bota, Salto alto | Boné, Chapéu, Touca | Óculos de sol, Relógio de pulso | Brinco, Colar, Anel, Pulseira | Terno, Gravata, Smoking |
    Casaco, Moletom, Jaqueta de couro | Cachecol, Luva | Biquíni, Sunga, Maiô | Pijama, Roupão | Bolsa, Mochila, Pochete | Cinto, Suspensório |
    Avental, Uniforme | Macacão, Fantasia | Véu, Coroa | Camisa polo, Blusa de frio, Cropped | Camisa de time, Abadá |
    Short, Calça de moletom, Calça social | Minissaia, Vestido de noiva, Vestido longo | Samba-canção, Meia-calça | Camisola, Pantufa |
    Sapato social, Sapatilha, Mocassim | Sandália, Tamanco, Crocs | Galocha, Chuteira | Gorro, Boina, Bandana | Chapéu de palha, Cartola |
    Tiara, Presilha, Elástico de cabelo | Óculos de grau, Lente de contato | Piercing, Tornozeleira | Aliança, Relógio de bolso |
    Gravata-borboleta, Lenço, Abotoadura | Blazer, Colete, Sobretudo | Capa de chuva, Corta-vento | Poncho, Xale | Saída de praia, Roupa de mergulho |
    Quimono, Sári | Toga, Beca | Farda, Jaleco | Colete à prova de balas, Armadura | Carteira, Pasta, Necessaire | Macacão jeans, Jardineira |
    Body, Espartilho | Peruca, Máscara | Batina, Hábito de freira | Zíper, Botão, Velcro | Bolso, Capuz, Manga | Cadarço, Sola | Etiqueta, Cabide |
    Jeans rasgado, Roupa remendada | Xadrez, Listrado, Oncinha | Renda, Veludo, Couro`),
  category('escola', 'Escola', `
    Lápis, Caneta, Giz de cera | Borracha, Apontador, Corretivo | Caderno, Livro, Agenda | Mochila, Estojo, Lancheira | Lousa, Giz, Projetor |
    Prova, Lição de casa, Redação | Cola, Gabarito | Recreio, Merenda, Cantina | Diretor, Inspetor | Boletim, Nota vermelha, Recuperação |
    Matemática, Física, Química | História, Geografia | Educação física, Artes | Tabuada, Bhaskara | Régua, Compasso, Transferidor |
    Excursão, Feira de ciências | Uniforme, Carteirinha | Vestibular, Enem | Trabalho em grupo, Seminário | Chamada, Atraso |
    Turma do fundão, Aluno novo | Lapiseira, Marca-texto, Canetinha | Tesoura sem ponta, Cola bastão | Papel sulfite, Cartolina, Papel crepom |
    Tinta guache, Pincel, Massinha | Fichário, Pasta, Caderno de caligrafia | Dicionário, Atlas, Globo terrestre | Calculadora, Ábaco |
    Microscópio, Tubo de ensaio | Carteira, Cadeira, Armário | Quadro de avisos, Grade de horários | Professor, Coordenador, Monitor |
    Professor substituto, Estagiário | Faxineira, Porteiro | Representante de turma, Grêmio estudantil | Melhor amigo, Nerd, Valentão |
    Português, Inglês, Espanhol | Biologia, Filosofia, Sociologia | Verbo, Crase, Vírgula | Fração, Equação, Raiz quadrada |
    Ditado, Leitura em voz alta | Livro didático, Apostila | Biblioteca, Laboratório, Quadra | Pátio, Banheiro da escola, Corredor |
    Diretoria, Sala dos professores | Sinal do recreio, Hora da saída | Fila da cantina, Troco em bala | Ônibus escolar, Perua |
    Reunião de pais, Bilhete na agenda | Advertência, Suspensão, Castigo | Férias, Feriado, Dia letivo | Formatura, Festa junina da escola |
    Jogos internos, Queimada | Maquete, Cartaz | Creche, Faculdade | Diploma, Histórico escolar | Dormir na aula, Conversar na aula |
    Bolinha de papel, Aviãozinho de papel`),
  category('natureza', 'Natureza', `
    Sol, Lua, Estrela | Chuva, Neve, Granizo | Trovão, Raio | Arco-íris, Nuvem, Pôr do sol | Vento, Furacão, Tornado | Rio, Lago, Mar | Onda, Maré |
    Vulcão, Terremoto, Tsunami | Árvore, Folha, Raiz | Rosa, Girassol, Margarida | Cacto, Grama | Areia, Lama, Poeira | Pedra, Diamante, Ouro |
    Fogo, Fumaça | Gelo, Iceberg | Concha, Coral | Neblina, Orvalho | Cogumelo, Musgo | Eclipse, Cometa | Primavera, Verão |
    Planeta, Galáxia, Via Láctea | Meteoro, Buraco negro | Garoa, Tempestade, Enchente | Geada, Nevasca, Avalanche | Brisa, Redemoinho, Ventania |
    Aurora boreal, Nascer do sol | Cachoeira, Riacho, Nascente | Praia, Ilha, Falésia | Oceano, Baía, Mangue | Montanha, Vale, Cânion |
    Caverna, Gruta, Estalactite | Deserto, Oásis, Duna | Floresta, Selva, Bosque | Savana, Campo, Pântano | Tronco, Galho, Casca |
    Flor, Semente, Fruto | Orquídea, Tulipa, Lírio | Violeta, Dente-de-leão | Samambaia, Bambu, Trepadeira | Palmeira, Coqueiro, Pinheiro |
    Carvalho, Ipê, Jequitibá | Alga, Plâncton | Espinho, Pólen, Néctar | Colmeia, Ninho, Formigueiro | Teia de aranha, Casulo |
    Pérola, Esmeralda, Rubi | Ferro, Prata, Cobre | Sal, Cristal | Lava, Magma, Cinza | Gêiser, Águas termais | Outono, Inverno | Seca, Queimada |
    Petróleo, Carvão | Sombra, Eco | Penhasco, Abismo | Terra, Argila, Barro | Gota, Poça | Fóssil, Âmbar`),
  category('transportes', 'Transportes', `
    Carro, Táxi, Caminhonete | Moto, Bicicleta, Patinete | Ônibus, Van, Ônibus escolar | Avião, Helicóptero, Jatinho | Trem, Metrô, Bonde |
    Barco, Canoa, Jangada | Navio, Cruzeiro, Balsa | Submarino, Foguete, Disco voador | Caminhão, Trator, Betoneira |
    Ambulância, Viatura, Carro de bombeiros | Balão, Asa-delta, Paraquedas | Jet ski, Lancha | Carroça, Charrete | Skate, Patins |
    Teleférico, Elevador | Limusine, Conversível | Carrinho de bebê, Cadeira de rodas | Trenó, Tapete voador | Fusca, Kombi, Jipe |
    Carro de corrida, Carro autônomo, Carro elétrico | Picape, Trailer, Motorhome | Scooter, Mobilete, Triciclo |
    Monociclo, Bicicleta ergométrica | Patinete elétrico, Segway | Rolimã, Skate elétrico |
    Micro-ônibus, Ônibus de dois andares, Ônibus leito | Carro de aplicativo, Mototáxi, Carona | Monotrilho, Trem-bala, Maria-fumaça |
    Teco-teco, Planador, Hidroavião | Caça, Drone, Paramotor | Dirigível, Zepelim | Nave espacial, Ônibus espacial, Estação espacial |
    Veleiro, Iate, Catamarã | Gôndola, Caiaque, Pedalinho | Barco a remo, Bote salva-vidas, Bote inflável |
    Navio cargueiro, Porta-aviões, Navio pirata | Caminhão de lixo, Carro-pipa, Guincho | Carreta, Cegonheira |
    Escavadeira, Retroescavadeira, Rolo compressor | Empilhadeira, Guindaste | Carro-forte, Tanque de guerra | Carro funerário, Trio elétrico |
    Carro de sorvete, Food truck | Carrinho de supermercado, Carrinho de mão | Carrinho de golfe, Quadriciclo | Carro de boi, Carruagem |
    Cavalo, Camelo, Burro | Liteira, Riquixá | Escada rolante, Esteira rolante | Funicular, Teleférico de esqui | Moto de neve, Trenó de cachorros |
    Pogobol, Perna de pau`),
  category('mundo', 'Volta ao mundo', `
    Torre Eiffel, Torre de Pisa | Estátua da Liberdade, Times Square | Muralha da China, Taj Mahal | Pirâmides do Egito, Coliseu |
    Big Ben, Ponte de Londres | Machu Picchu, Ilha de Páscoa | Paris, Roma, Veneza | Nova York, Las Vegas | Londres, Lisboa | Tóquio, Pequim |
    Dubai, Marrocos | Argentina, Uruguai, Chile | México, Cuba | Japão, China, Coreia do Sul | Índia, Tailândia | Austrália, Havaí |
    Itália, Espanha, Portugal | Alemanha, Rússia | Egito, África do Sul | Disney, Hollywood | Polo Norte, Antártida |
    Triângulo das Bermudas, Monte Everest | Cristo Redentor, Cataratas do Iguaçu | Arco do Triunfo, Museu do Louvre, Notre-Dame |
    Torre de Belém, Sagrada Família | Stonehenge, Palácio de Buckingham | Empire State, Golden Gate | Casa Branca, Kremlin |
    Ópera de Sydney, Torre de Tóquio | Burj Khalifa, Torres Petronas | Monte Fuji, Kilimanjaro, Alpes | Cordilheira dos Andes, Himalaia |
    Grand Canyon, Deserto do Saara, Atacama | Mar Morto, Mar Vermelho, Canal de Suez | Cataratas do Niágara, Cataratas Vitória | Amazônia, Galápagos |
    Grande Barreira de Corais, Maldivas | Madri, Barcelona | Berlim, Amsterdã, Viena | Atenas, Istambul, Jerusalém | Moscou, Praga |
    Buenos Aires, Montevidéu, Santiago | Miami, Orlando, Los Angeles | São Francisco, Chicago, Washington | Toronto, Cidade do México |
    Sydney, Hong Kong, Singapura | Mumbai, Bangkok | Cairo, Cidade do Cabo | França, Inglaterra, Suíça | Holanda, Bélgica |
    Suécia, Noruega, Finlândia | Grécia, Turquia | Irlanda, Escócia | Ucrânia, Polônia | Canadá, Estados Unidos | Colômbia, Venezuela, Peru |
    Paraguai, Bolívia | Jamaica, Bahamas | Israel, Arábia Saudita | Coreia do Norte, Vietnã | Nigéria, Angola, Moçambique | Islândia, Groenlândia`),
  category('famosos', 'Famosos', `
    Pelé, Neymar, Ronaldinho Gaúcho | Messi, Cristiano Ronaldo | Ayrton Senna, Lewis Hamilton | Marta, Rebeca Andrade | Silvio Santos, Faustão |
    Xuxa, Angélica, Eliana | Luciano Huck, Ana Maria Braga | Fernanda Montenegro, Tony Ramos | Wagner Moura, Rodrigo Santoro |
    Tatá Werneck, Paulo Gustavo | Gisele Bündchen, Kim Kardashian | Elvis Presley, Freddie Mercury | Lady Gaga, Taylor Swift, Rihanna |
    Shakira, Jennifer Lopez | Pabllo Vittar, Ludmilla | Brad Pitt, Tom Cruise, Leonardo DiCaprio | Marilyn Monroe, Audrey Hepburn |
    Charlie Chaplin, Mr. Bean | Albert Einstein, Isaac Newton | Santos Dumont, Leonardo da Vinci | Walt Disney, Mauricio de Sousa |
    Oprah Winfrey, Hebe Camargo | Ronaldo Fenômeno, Romário, Zico | Kaká, Vinícius Júnior | Maradona, Mbappé | Formiga, Hortência, Oscar Schmidt |
    Michael Jordan, LeBron James | Gustavo Kuerten, Roger Federer, Serena Williams | Usain Bolt, Michael Phelps, César Cielo |
    Anderson Silva, Mike Tyson | Gabriel Medina, Rayssa Leal | Felipão, Galvão Bueno | Gugu Liberato, Chacrinha, Ratinho |
    Jô Soares, Marília Gabriela | William Bonner, Fátima Bernardes | Pedro Bial, Tadeu Schmidt, Boninho |
    Sabrina Sato, Juliana Paes, Grazi Massafera | Regina Casé, Ivete Sangalo | Tarcísio Meira, Lima Duarte, Antônio Fagundes |
    Lázaro Ramos, Taís Araújo | Bruna Marquezine, Marina Ruy Barbosa | Cauã Reymond, Reynaldo Gianecchini |
    Chico Anysio, Renato Aragão, Dercy Gonçalves | Fábio Porchat, Whindersson Nunes, Marcelo Adnet | Felipe Neto, Casimiro |
    Virgínia Fonseca, Jade Picon, Juliette | Anitta, Luísa Sonza, Iza | Caetano Veloso, Gal Costa, Maria Bethânia | Elis Regina, Rita Lee |
    Michael Jackson, Madonna, Prince | Beyoncé, Ariana Grande, Katy Perry | Justin Bieber, Harry Styles, Bruno Mars | John Lennon, Paul McCartney |
    Will Smith, Johnny Depp, Keanu Reeves | Angelina Jolie, Julia Roberts, Meryl Streep | Arnold Schwarzenegger, Sylvester Stallone, Jackie Chan |
    Dwayne Johnson, Vin Diesel | Steven Spielberg, Alfred Hitchcock | Machado de Assis, Clarice Lispector | Pablo Picasso, Frida Kahlo, Van Gogh |
    Steve Jobs, Bill Gates, Mark Zuckerberg | Rainha Elizabeth, Princesa Diana`),
  category('brinquedos', 'Jogos e brinquedos', `
    Boneca, Ursinho de pelúcia | Carrinho, Trenzinho, Autorama | Lego, Quebra-cabeça, Cubo mágico | Pipa, Pião, Ioiô | Bola de gude, Bambolê |
    Esconde-esconde, Pega-pega | Amarelinha, Pular corda | Cabo de guerra, Corrida do saco | Banco Imobiliário, War, Jogo da vida |
    Detetive, Cara a cara | Uno, Truco, Buraco | Dominó, Dama, Xadrez | Jogo da velha, Forca, Stop | Bingo, Roleta | Pebolim, Pingue-pongue |
    Escorregador, Balanço, Gangorra | Massinha, Slime | Minecraft, Tetris, Pac-Man | Mímica, Telefone sem fio | Verdade ou desafio, Jogo da garrafa |
    Cama elástica, Piscina de bolinhas | Casinha de boneca, Panelinha | Boneco de ação, Soldadinho |
    Caminhão de brinquedo, Carrinho de controle remoto, Hot Wheels | Blocos de madeira, Playmobil | Patinete, Velocípede, Patins |
    Bola, Peteca, Frisbee | Estilingue, Arminha de água, Arco de brinquedo | Mola maluca, Pop it, Fidget spinner | Bolha de sabão, Cata-vento |
    Aviãozinho de papel, Barquinho de papel | Bafo, Figurinha, Álbum da Copa | Tamagotchi, Furby | Elefantinho colorido, Estátua, Morto-vivo |
    Polícia e ladrão, Queimada, Pique-bandeira | Passa anel, Batata quente, Dança das cadeiras | Cabra-cega, Gato mia | Cinco-marias, Corre cutia |
    Pedra, papel e tesoura, Par ou ímpar | Adedonha, Caça-palavras, Palavras cruzadas | Sudoku, Sete erros, Labirinto |
    Imagem & Ação, Perfil, Academia | Batalha naval, Resta um, Ludo | Gamão, Damas chinesas | Jogo da memória, Lince |
    Pula-pirata, Cai não cai, Jenga | Operando, Genius | Pôquer, Blackjack, Paciência | Tranca, Canastra, Pife | Mico, Rouba-monte |
    Sinuca, Fliperama, Hóquei de mesa | Tiro ao alvo, Argolas, Pescaria | FIFA, Mario Kart | Fortnite, Free Fire, Roblox | Super Mario, Sonic |
    The Sims, GTA | Candy Crush, Jogo da cobrinha, Campo minado | Videokê, Just Dance | Touro mecânico, Carrinho bate-bate, Montanha-russa`),
  category('marcas', 'Marcas', `
    Coca-Cola, Guaraná Antarctica, Pepsi | McDonald’s, Burger King, Bob’s | Nike, Adidas, Puma | Apple, Samsung, Microsoft | Google, Amazon |
    Netflix, Globoplay, Spotify | Uber, 99, iFood | Ferrari, Porsche | Fiat, Volkswagen, Toyota | Nescau, Toddy | Nestlé, Garoto, Cacau Show |
    Natura, O Boticário, Avon | Magazine Luiza, Casas Bahia | Shopee, Mercado Livre | Bombril, Omo, Ypê | Nubank, Itaú, Banco do Brasil |
    Gucci, Louis Vuitton | Crocs, Melissa | Globo, SBT | Bic, Faber-Castell | Petrobras, Correios | Fanta, Sprite, Red Bull | Skol, Brahma, Heineken |
    Subway, Habib’s, Giraffas | Starbucks, Outback | Havaianas, Olympikus, Rider | Lacoste, Calvin Klein, Levi’s | Zara, Renner, Riachuelo |
    C&A, Marisa | Sony, LG, Philips | Motorola, Xiaomi, Nokia | Dell, Positivo, HP | PlayStation, Xbox, Nintendo | Instagram, WhatsApp, TikTok |
    Disney, Warner | HBO, Prime Video | Airbnb, Booking | Gol, Latam, Azul | Chevrolet, Ford, Honda | BMW, Mercedes-Benz, Audi | Lamborghini, Tesla |
    Harley-Davidson, Yamaha | Shell, Ipiranga | Bradesco, Santander, Caixa | Visa, Mastercard | Mercado Pago, PicPay | Carrefour, Assaí, Extra |
    Americanas, Havan | Leroy Merlin, Tok&Stok | Sadia, Perdigão, Friboi | Danone, Ninho, Itambé | Lacta, Bis, KitKat | Oreo, Trakinas, Club Social |
    Elma Chips, Doritos, Pringles | Maggi, Knorr, Miojo | Hellmann’s, Heinz | Colgate, Oral-B, Sorriso | Dove, Nivea, Rexona | Johnson’s, Pampers |
    Tigre, Tramontina, Tupperware | Brastemp, Consul, Electrolux | Rolex, Casio | Lego, Estrela`),
  category('terror', 'Terror', `
    Fantasma, Assombração | Vampiro, Lobisomem, Zumbi | Bruxa, Demônio | Casa mal-assombrada, Cemitério, Porão escuro | Caixão, Túmulo |
    Caveira, Esqueleto | Palhaço assassino, Boneco possuído | Serial killer, Canibal | Motosserra, Machado, Faca | Tabuleiro ouija, Sessão espírita |
    Maldição, Feitiço | Exorcismo, Possessão | Pesadelo, Paralisia do sono | Loira do banheiro, Homem do saco, Bicho-papão |
    Chupa-cabra, Mula sem cabeça | Grito, Sussurro | Sexta-feira 13, Dia das Bruxas | Gato preto, Corvo, Aranha | Espelho quebrado, Porta rangendo |
    Alienígena, Monstro do armário | Floresta à noite, Apagão | Sangue, Cadáver | Múmia, Frankenstein, Drácula | Lobo mau, Corcunda de Notre-Dame |
    Gárgula, Demogorgon | Cavaleiro sem cabeça, Noiva cadáver | Ceifador, Anjo caído | Poltergeist, Vulto, Alma penada | Espantalho, Milharal |
    Castelo abandonado, Mansão, Hospital abandonado | Hospício, Orfanato | Cabana na floresta, Acampamento | Beco escuro, Rua deserta |
    Corredor comprido, Escada que range, Alçapão | Masmorra, Calabouço, Cripta | Lua cheia, Meia-noite, Neblina | Coruja, Morcego, Rato |
    Cobra, Escorpião, Barata | Cachorro raivoso, Lobo | Boneca de porcelana, Caixinha de música | Marionete, Ventríloquo |
    Velas acesas, Pentagrama, Ritual | Poção, Caldeirão, Vassoura de bruxa | Estaca, Alho, Água benta | Bala de prata, Crucifixo |
    Foice, Serra elétrica, Facão | Corda, Corrente, Algema | Máscara de hóquei, Capuz preto | Jason, Freddy Krueger, Chucky |
    Samara, Annabelle, Pennywise | Telefone tocando, Batida na porta | Luz piscando, TV fora do ar | Passos no escuro, Respiração atrás de você |
    Risada macabra, Uivo | Arranhão na parede, Mensagem no espelho | Areia movediça, Labirinto | Ser enterrado vivo, Ficar preso no elevador |
    Apocalipse zumbi, Fim do mundo | Necrotério, Autópsia | Experimento secreto, Cientista louco | Profecia, Número 666 |
    Travessura, Abóbora iluminada`),
  category('acoes', 'Ações', `
    Dormir, Roncar, Sonhar | Correr, Caminhar, Pular | Cozinhar, Comer, Mastigar | Dançar, Cantar, Assobiar | Chorar, Rir, Gritar | Beijar, Abraçar |
    Nadar, Mergulhar | Dirigir, Estacionar | Tomar banho, Escovar os dentes | Lavar louça, Varrer, Passar roupa | Estudar, Ler, Escrever |
    Mentir, Fofocar | Paquerar, Namorar, Casar | Espirrar, Tossir | Tropeçar, Escorregar | Pescar, Acampar | Pintar, Desenhar |
    Fazer compras, Pechinchar | Tirar foto, Fazer selfie | Meditar, Rezar | Trabalhar, Procrastinar | Brigar, Pedir desculpas |
    Acordar, Bocejar, Cochilar | Saltar, Rastejar, Engatinhar | Escalar, Cair | Fritar, Assar, Temperar | Beber, Engolir, Lamber | Sambar, Rebolar |
    Gargalhar, Sorrir, Soluçar | Sussurrar, Falar alto, Resmungar | Apertar a mão, Acenar, Piscar | Fazer cafuné, Fazer cócegas | Surfar, Remar |
    Andar de bicicleta, Andar de skate, Patinar | Pegar ônibus, Pedir carona | Fazer a barba, Pentear o cabelo, Cortar as unhas |
    Passar maquiagem, Passar perfume | Vestir-se, Amarrar o cadarço | Arrumar a cama, Tirar o lixo, Limpar o banheiro | Estender roupa, Dobrar roupa |
    Regar plantas, Podar | Passear com o cachorro, Dar banho no gato | Trocar fralda, Ninar um bebê | Ensinar, Explicar |
    Digitar, Telefonar, Mandar áudio | Assistir à TV, Jogar videogame, Maratonar série | Xingar, Reclamar | Elogiar, Agradecer |
    Flertar, Terminar o namoro | Trair, Perdoar | Coçar, Suar, Tremer | Vomitar, Arrotar | Chutar, Arremessar, Agarrar | Empurrar, Puxar, Carregar |
    Cavar, Plantar, Colher | Martelar, Parafusar, Serrar | Costurar, Tricotar, Bordar | Esculpir, Fotografar | Roubar, Esconder, Fugir |
    Espionar, Perseguir | Pagar boleto, Sacar dinheiro | Viajar, Fazer as malas | Pular Carnaval, Soltar fogos | Votar, Protestar`),
  category('historia', 'História', `
    Dom Pedro I, Dom Pedro II, Princesa Isabel | Tiradentes, Zumbi dos Palmares | Pedro Álvares Cabral, Cristóvão Colombo | Cleópatra, Tutancâmon |
    Júlio César, Alexandre Magno | Napoleão Bonaparte, Joana d’Arc | Getúlio Vargas, Juscelino Kubitschek |
    Gandhi, Nelson Mandela, Martin Luther King | Independência do Brasil, Proclamação da República | Revolução Francesa, Revolução Industrial |
    Primeira Guerra Mundial, Segunda Guerra Mundial, Guerra Fria | Queda do Muro de Berlim, Chegada do homem à Lua | Gladiador, Samurai, Viking |
    Cavaleiro medieval, Cruzadas | Pirata, Caravela | Faraó, Múmia | Homem das cavernas, Dinossauro | Descoberta do fogo, Invenção da roda |
    Peste negra, Gripe espanhola | Inquisição, Guilhotina | Império Romano, Grécia Antiga | Cavalo de Troia, Olimpíadas |
    Corrida do ouro, Bandeirantes | Rei, Rainha | Dom João VI, Carlota Joaquina | Marquês de Pombal, Duque de Caxias |
    Lampião, Maria Bonita, Antônio Conselheiro | Anita Garibaldi, Maria Quitéria | Santos Dumont, Oswaldo Cruz | Vasco da Gama, Fernão de Magalhães |
    Marco Polo, Gengis Khan | Ramsés, Nefertiti | Nero, Calígula | Sócrates, Platão, Aristóteles | Átila, Espártaco |
    Leonardo da Vinci, Michelangelo | Galileu Galilei, Isaac Newton | Luís XIV, Maria Antonieta | Rainha Vitória, Henrique VIII | Karl Marx, Lênin |
    Che Guevara, Fidel Castro | Winston Churchill, Stalin | Abraham Lincoln, George Washington, John Kennedy | Anne Frank, Madre Teresa |
    Descobrimento do Brasil, Tratado de Tordesilhas, Capitanias hereditárias | Inconfidência Mineira, Conjuração Baiana |
    Guerra de Canudos, Guerra dos Farrapos, Guerra do Paraguai | Abolição da escravatura, Quilombo dos Palmares |
    Diretas Já, Ditadura militar, Impeachment | Construção de Brasília, Plano Real | Copa de 1970, Semana de Arte Moderna |
    Independência dos Estados Unidos, Guerra Civil Americana | Revolução Russa, Revolução Cubana | Dia D, Bomba de Hiroshima |
    Crise de 1929, Lei Seca | Apartheid, Muro de Berlim | Titanic, Hindenburg | Acidente de Chernobyl, Erupção do Vesúvio |
    Pirâmides, Stonehenge, Coliseu | Muralha da China, Machu Picchu | Astecas, Incas, Maias | Fenícios, Persas, Babilônios |
    Idade da Pedra, Idade do Gelo | Idade Média, Renascimento | Feudalismo, Absolutismo | Pergaminho, Hieróglifo, Papiro |
    Imprensa de Gutenberg, Máquina a vapor | Catapulta, Canhão, Espada | Castelo medieval, Torneio de justa | Jesuítas, Engenho de açúcar`),
]

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)

/** Palavras do mesmo grupo, sem a própria. */
export const similarWords = (categoryId: string, word: string) =>
  categoryById(categoryId)?.groups.find((g) => g.includes(word))?.filter((w) => w !== word) ?? []
