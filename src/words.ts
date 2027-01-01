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
export const CATEGORIES: Category[] = [
  category('comida', 'Comida', `
    Pizza, Lasanha, Macarrão | Hambúrguer, Cachorro-quente, Misto-quente | Brigadeiro, Chocolate |
    Pudim, Gelatina | Sorvete, Açaí | Feijoada, Moqueca, Strogonoff | Sushi, Camarão | Churrasco, Espetinho |
    Coxinha, Pastel | Pão de queijo, Queijo | Tapioca, Panqueca | Omelete, Ovo frito |
    Pipoca, Milho verde, Batata frita | Salada, Sopa | Melancia, Abacaxi | Banana, Morango |
    Bolo de cenoura, Torta de limão | Arroz, Farofa | Café, Chá`),
  category('bichos', 'Bichos', `
    Gato, Cachorro | Elefante, Girafa | Zebra, Cavalo, Camelo | Pinguim, Flamingo, Pato, Galinha |
    Tubarão, Golfinho, Baleia | Jacaré, Cobra, Tartaruga | Macaco, Bicho-preguiça | Coruja, Papagaio, Morcego |
    Leão, Lobo, Raposa | Porco, Vaca | Coelho, Rato, Canguru | Aranha, Formiga, Barata | Abelha, Borboleta |
    Polvo, Caranguejo | Urso, Panda | Sapo, Lagartixa`),
  category('lugares', 'Lugares', `
    Praia, Ilha, Cachoeira | Hospital, Farmácia | Aeroporto, Metrô, Navio | Escola, Biblioteca |
    Supermercado, Shopping, Feira livre | Cinema, Teatro, Circo | Igreja, Cemitério | Academia, Estádio |
    Prisão, Delegacia | Zoológico, Fazenda | Museu, Castelo | Restaurante, Padaria | Banco, Posto de gasolina |
    Parque de diversões, Parque aquático | Floresta, Montanha, Deserto, Caverna | Hotel, Acampamento |
    Salão de beleza, Barbearia | Elevador, Escada rolante | Estação espacial, Lua`),
  category('profissoes', 'Profissões', `
    Médico, Enfermeiro, Dentista, Veterinário | Professor, Cientista | Bombeiro, Salva-vidas | Policial, Detetive, Porteiro |
    Cozinheiro, Padeiro, Garçom | Piloto, Astronauta | Motorista de ônibus, Taxista, Carteiro | Advogado, Juiz |
    Cabeleireiro, Tatuador, Costureira | Pedreiro, Eletricista, Arquiteto | Jornalista, Fotógrafo |
    Ator, Modelo, Influenciador | Palhaço, Mágico | Jogador de futebol, Árbitro | Agricultor, Pescador |
    Programador, Psicólogo | Gari, Faxineiro`),
  category('casa', 'Coisas de casa', `
    Geladeira, Micro-ondas | Sofá, Cadeira de balanço, Rede | Travesseiro, Cobertor | Escova de dentes, Sabonete |
    Toalha, Papel higiênico | Espelho, Relógio | Vassoura, Balde, Lixeira | Controle remoto, Interruptor, Campainha |
    Chuveiro, Torneira | Panela de pressão, Garrafa térmica | Liquidificador, Ventilador | Abajur, Vela |
    Tesoura, Martelo | Guarda-chuva, Capa de chuva | Cortina, Tapete | Chave, Cadeado | Cabide, Pregador de roupa, Ferro de passar |
    Saca-rolhas, Ralador, Peneira | Mesa, Escada`),
  category('telas', 'Filmes e séries', `
    Titanic, Avatar | Harry Potter, O Senhor dos Anéis | O Rei Leão, Procurando Nemo | Stranger Things, E.T. |
    Vingadores, Pantera Negra, Coringa | Matrix, De Volta para o Futuro | Friends, Os Simpsons | Shrek, Toy Story, Divertida Mente |
    Star Wars, Star Trek | Jurassic Park, Tubarão | Game of Thrones, Vikings | Breaking Bad, La Casa de Papel | Round 6, Jogos Vorazes |
    Frozen, Barbie | Velozes e Furiosos, Missão Impossível | Cidade de Deus, Tropa de Elite | O Auto da Compadecida, Minha Mãe É uma Peça |
    Chaves, A Grande Família | Avenida Brasil, O Clone | Piratas do Caribe, Indiana Jones | Grey’s Anatomy, House |
    The Walking Dead, Wandinha, O Exorcista | Esqueceram de Mim, O Grinch`),
  category('esportes', 'Esportes', `
    Futebol, Futsal | Vôlei, Vôlei de praia, Peteca | Basquete, Handebol, Queimada | Natação, Mergulho, Remo | Tênis, Pingue-pongue |
    Judô, Jiu-jítsu, Boxe, Capoeira | Surfe, Skate | Corrida, Maratona | Ciclismo, Fórmula 1, Hipismo | Ginástica, Salto em altura, Halterofilismo |
    Golfe, Sinuca | Xadrez, Dama | Esgrima, Arco e flecha | Rúgbi, Futebol americano | Beisebol, Críquete | Escalada, Paraquedismo |
    Patinação no gelo, Esqui | Boliche, Bocha`),
  category('brasil', 'Brasil', `
    Carnaval, Festa junina, Bumba meu boi | Cristo Redentor, Pão de Açúcar | Amazônia, Pantanal | Samba, Axé, Forró |
    Praia de Copacabana, Fernando de Noronha | Cataratas do Iguaçu, Lençóis Maranhenses | Saci-Pererê, Curupira |
    Caipirinha, Cachaça | Chimarrão, Guaraná | Havaianas, Fita do Bonfim | Jogo do bicho, Mega-Sena | Pelourinho, Avenida Paulista, Brasília |
    Fusca, Kombi | Lampião, Zumbi dos Palmares | Pix, SUS | Novela das nove, Big Brother | Rodízio, Boteco | Trio elétrico, Maracanã |
    Jabuticaba, Caju | Paçoca, Cuscuz | Vira-lata caramelo, Capivara | Berimbau, Cuíca`),
  category('festa', 'Festa', `
    Bolo de aniversário, Docinho | Balão, Confete, Glitter | DJ, Karaokê | Casamento, Formatura, Chá de bebê | Amigo secreto, Presente |
    Noite de Ano-Novo, Natal | Fogos de artifício, Vela | Festa à fantasia, Halloween | Buquê, Valsa | Cerveja, Champanhe, Open bar |
    Ressaca, Carona | Convite, Lista de convidados | Selfie, Paquera | Churrascada, Festa na piscina | Despedida de solteiro, Festa surpresa |
    Pista de dança, Globo espelhado | Piñata, Dança das cadeiras | Fila do banheiro, Camarote | Segurança, Penetra | Brinde, Discurso`),
  category('musica', 'Música', `
    Violão, Guitarra, Cavaquinho | Bateria, Pandeiro, Triângulo | Piano, Sanfona | Violino, Violoncelo | Flauta, Saxofone |
    Microfone, Fone de ouvido | Rock, Reggae | Sertanejo, Pagode | Funk, Rap | Ópera, Orquestra, Maestro | Jazz, Bossa nova |
    Show, Rock in Rio | Vinil, Playlist | Coral, Banda | Refrão, Letra | Hino Nacional, Canção de ninar |
    Anitta, Ivete Sangalo | Beatles, Rolling Stones | Michael Jackson, Madonna, Beyoncé | Roberto Carlos, Caetano Veloso`),
  category('tecnologia', 'Tecnologia', `
    Celular, Notebook, Tablet | Wi-Fi, Bluetooth | Videogame, Óculos de realidade virtual | Drone, Satélite | Robô, Inteligência artificial |
    WhatsApp, Instagram, TikTok | YouTube, Streaming, Podcast | Senha, Captcha, Código de barras | Carregador, Bateria | Impressora, Scanner |
    Mouse, Teclado | Câmera, Televisão | GPS, Antena | Emoji, Figurinha, Meme | Hacker, Vírus | Nuvem, Pen drive |
    Relógio inteligente, Calculadora | Carro elétrico, Patinete elétrico | Grupo da família, Aplicativo de entrega`),
  category('personagens', 'Personagens', `
    Batman, Superman, Homem-Aranha | Mulher-Maravilha, Hulk | Mônica, Cebolinha | Cinderela, Branca de Neve, Pequena Sereia |
    Peter Pan, Pinóquio, Aladdin | Chapeuzinho Vermelho, Cachinhos Dourados | Drácula, Frankenstein, Múmia, Lobisomem |
    Sherlock Holmes, James Bond | Papai Noel, Coelho da Páscoa | Mickey, Pato Donald | Bob Esponja, Minions | Scooby-Doo, Garfield |
    Pikachu, Sonic, Mario | Goku, Naruto | Darth Vader, Coringa | Robin Hood, Zorro | Tarzan, Mogli | Chucky, Annabelle | Emília, Visconde de Sabugosa |
    Seu Madruga, Chapolin`),
]

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)

/** Palavras do mesmo grupo, sem a própria. */
export const similarWords = (categoryId: string, word: string) =>
  categoryById(categoryId)?.groups.find((g) => g.includes(word))?.filter((w) => w !== word) ?? []
