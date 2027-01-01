export interface Category {
  id: string
  name: string
  words: string[]
}

const list = (text: string) => text.split(',').map((w) => w.trim())

export const CATEGORIES: Category[] = [
  {
    id: 'comida',
    name: 'Comida',
    words: list(
      'Pizza, Brigadeiro, Feijoada, Sushi, Hambúrguer, Lasanha, Churrasco, Pipoca, Sorvete, Tapioca, Coxinha, Pão de queijo, Açaí, Panqueca, Macarrão, Salada, Omelete, Strogonoff, Cachorro-quente, Batata frita, Chocolate, Pudim, Melancia, Abacaxi, Banana, Queijo, Ovo frito, Farofa, Moqueca, Pastel, Bolo de cenoura, Sopa, Camarão, Café, Milho verde, Morango, Torta de limão, Arroz, Gelatina, Misto-quente',
    ),
  },
  {
    id: 'bichos',
    name: 'Bichos',
    words: list(
      'Gato, Cachorro, Elefante, Girafa, Pinguim, Tubarão, Jacaré, Macaco, Coruja, Papagaio, Tartaruga, Golfinho, Leão, Zebra, Cavalo, Galinha, Porco, Vaca, Coelho, Rato, Morcego, Cobra, Aranha, Abelha, Borboleta, Formiga, Polvo, Baleia, Urso, Panda, Canguru, Camelo, Raposa, Lobo, Sapo, Pato, Caranguejo, Bicho-preguiça, Flamingo, Barata',
    ),
  },
  {
    id: 'lugares',
    name: 'Lugares',
    words: list(
      'Praia, Hospital, Aeroporto, Escola, Supermercado, Cinema, Shopping, Igreja, Academia, Biblioteca, Cemitério, Prisão, Zoológico, Museu, Restaurante, Padaria, Farmácia, Banco, Estádio, Parque de diversões, Fazenda, Floresta, Deserto, Ilha, Montanha, Cachoeira, Hotel, Metrô, Posto de gasolina, Delegacia, Teatro, Circo, Salão de beleza, Elevador, Navio, Estação espacial, Castelo, Caverna, Feira livre, Acampamento',
    ),
  },
  {
    id: 'profissoes',
    name: 'Profissões',
    words: list(
      'Médico, Professor, Bombeiro, Policial, Dentista, Cozinheiro, Piloto, Advogado, Motorista de ônibus, Cabeleireiro, Pedreiro, Eletricista, Garçom, Jornalista, Fotógrafo, Astronauta, Juiz, Veterinário, Carteiro, Padeiro, Ator, Palhaço, Mágico, Jogador de futebol, Modelo, Cientista, Agricultor, Pescador, Costureira, Detetive, Arquiteto, Programador, Enfermeiro, Psicólogo, Salva-vidas, Porteiro, Gari, Taxista, Tatuador, Influenciador',
    ),
  },
  {
    id: 'casa',
    name: 'Coisas de casa',
    words: list(
      'Geladeira, Sofá, Travesseiro, Escova de dentes, Espelho, Vassoura, Controle remoto, Chuveiro, Panela de pressão, Liquidificador, Ventilador, Abajur, Tesoura, Guarda-chuva, Relógio, Cortina, Tapete, Micro-ondas, Chave, Martelo, Vela, Cobertor, Cabide, Ferro de passar, Papel higiênico, Saca-rolhas, Lixeira, Mesa, Cadeira de balanço, Rede, Garrafa térmica, Peneira, Balde, Pregador de roupa, Campainha, Interruptor, Ralador, Escada, Sabonete, Toalha',
    ),
  },
  {
    id: 'telas',
    name: 'Filmes e séries',
    words: list(
      'Titanic, Harry Potter, O Rei Leão, Stranger Things, Vingadores, Matrix, Friends, Shrek, Procurando Nemo, Star Wars, Jurassic Park, Game of Thrones, Breaking Bad, La Casa de Papel, Round 6, Frozen, Toy Story, O Senhor dos Anéis, Velozes e Furiosos, Cidade de Deus, Tropa de Elite, O Auto da Compadecida, Barbie, Avatar, Pantera Negra, Coringa, Os Simpsons, Chaves, A Grande Família, Avenida Brasil, Piratas do Caribe, De Volta para o Futuro, E.T., Tubarão, Divertida Mente, Grey’s Anatomy, The Walking Dead, Wandinha, Esqueceram de Mim, O Exorcista',
    ),
  },
  {
    id: 'esportes',
    name: 'Esportes',
    words: list(
      'Futebol, Vôlei, Basquete, Natação, Tênis, Judô, Boxe, Surfe, Skate, Corrida, Ciclismo, Ginástica, Handebol, Futsal, Golfe, Xadrez, Capoeira, Fórmula 1, Hipismo, Esgrima, Arco e flecha, Rúgbi, Beisebol, Pingue-pongue, Escalada, Paraquedismo, Mergulho, Remo, Patinação no gelo, Esqui, Boliche, Sinuca, Maratona, Salto em altura, Queimada, Peteca, Jiu-jítsu, Vôlei de praia, Halterofilismo, Bocha',
    ),
  },
  {
    id: 'brasil',
    name: 'Brasil',
    words: list(
      'Carnaval, Cristo Redentor, Amazônia, Festa junina, Samba, Praia de Copacabana, Cataratas do Iguaçu, Pantanal, Saci-Pererê, Caipirinha, Chimarrão, Havaianas, Jogo do bicho, Lençóis Maranhenses, Pelourinho, Brasília, Fusca, Axé, Forró, Curupira, Lampião, Pix, SUS, Novela das nove, Rodízio, Boteco, Bumba meu boi, Trio elétrico, Fernando de Noronha, Avenida Paulista, Pão de Açúcar, Jabuticaba, Guaraná, Paçoca, Vira-lata caramelo, Maracanã, Cuscuz, Berimbau, Capivara, Fita do Bonfim',
    ),
  },
  {
    id: 'festa',
    name: 'Festa',
    words: list(
      'Bolo de aniversário, Balão, DJ, Karaokê, Casamento, Amigo secreto, Formatura, Noite de Ano-Novo, Fogos de artifício, Presente, Festa à fantasia, Buquê, Cerveja, Ressaca, Convite, Selfie, Churrascada, Despedida de solteiro, Festa surpresa, Pista de dança, Globo espelhado, Champanhe, Piñata, Docinho, Chá de bebê, Fila do banheiro, Vela, Dança das cadeiras, Halloween, Natal, Open bar, Paquera, Camarote, Segurança, Carona, Confete, Glitter, Valsa, Brinde, Penetra',
    ),
  },
  {
    id: 'musica',
    name: 'Música',
    words: list(
      'Violão, Guitarra, Bateria, Piano, Violino, Flauta, Saxofone, Pandeiro, Cavaquinho, Sanfona, Microfone, Rock, Sertanejo, Funk, Pagode, Rap, Ópera, Jazz, Reggae, Bossa nova, Show, Fone de ouvido, Vinil, Orquestra, Maestro, Coral, Banda, Refrão, Hino Nacional, Canção de ninar, Anitta, Beatles, Michael Jackson, Roberto Carlos, Beyoncé, Ivete Sangalo, Madonna, Rock in Rio, Triângulo, Playlist',
    ),
  },
  {
    id: 'tecnologia',
    name: 'Tecnologia',
    words: list(
      'Celular, Wi-Fi, Videogame, Notebook, Drone, Robô, WhatsApp, Instagram, YouTube, TikTok, Senha, Carregador, Impressora, Mouse, Teclado, Câmera, GPS, Bluetooth, Inteligência artificial, Podcast, Streaming, Emoji, Meme, Hacker, Vírus, Nuvem, Pen drive, Televisão, Relógio inteligente, Óculos de realidade virtual, Satélite, Carro elétrico, Código de barras, Captcha, Grupo da família, Bateria, Antena, Calculadora, Aplicativo de entrega, Figurinha',
    ),
  },
  {
    id: 'personagens',
    name: 'Personagens',
    words: list(
      'Batman, Homem-Aranha, Mulher-Maravilha, Superman, Hulk, Mônica, Cebolinha, Cinderela, Branca de Neve, Peter Pan, Pinóquio, Chapeuzinho Vermelho, Drácula, Frankenstein, Sherlock Holmes, Papai Noel, Coelho da Páscoa, Mickey, Pato Donald, Bob Esponja, Scooby-Doo, Pikachu, Mario, Sonic, Goku, Naruto, Darth Vader, Indiana Jones, James Bond, Robin Hood, Tarzan, Zorro, Aladdin, Pequena Sereia, Minions, Chucky, Múmia, Lobisomem, Emília, Seu Madruga',
    ),
  },
]

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)
