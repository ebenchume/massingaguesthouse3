/**
 * @fileoverview Centralized content, pricing, contact info, Massinga attractions,
 * travel tips, and edited real property photos for Massinga Guest House.
 */

import type {
  CurrencyCode,
  GalleryItem,
  LocalPointOfInterest,
  NavLinkItem,
  OptimizedImageSource,
  Review,
  Room,
  TravelTip,
} from '../types';

/** Helper to construct optimized WebP + JPEG image source definitions */
function realPhoto(
  name: string,
  alt: string,
  width = 900,
  height = 676,
): OptimizedImageSource {
  return {
    webp: `/imagens/real/${name}.webp`,
    webpSmall: `/imagens/real/${name}_sm.webp`,
    fallback: `/imagens/real/${name}.jpg`,
    alt,
    width,
    height,
  };
}

export const GUEST_HOUSE_INFO = {
  name: 'Massinga Guest House',
  tagline: 'O Seu Descanso Perfeito à Beira da Estrada',
  address: 'Junto às bombas Chilongua, Massinga, Moçambique',
  phoneDisplay: '877 109 926',
  phoneRaw: '258877109926',
  email: 'massingaguesthouse@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61577236385273',
  instagramUrl: 'https://www.instagram.com/massinga_guesthouse/',
  shopRentalUrl: 'https://centroimobiliaria.ai.studio/',
  coordinates: {
    lat: -23.31517477522406,
    lon: 35.3759420188124,
  },
  paymentMethods: [
    'Cash',
    'M-Pesa',
    'e-Mola',
    'mKesh',
    'POS BCI',
    'Transferência',
  ],
} as const;

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { href: '#quartos', label: 'Quartos' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#explorar', label: 'Explorar' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#comentarios', label: 'Comentários' },
];

export const SIDE_MENU_LINKS: NavLinkItem[] = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre nós' },
  { href: '#quartos', label: 'Quartos e Preços' },
  { href: '#cambio', label: 'Calculadora de Moeda' },
  { href: '#explorar', label: 'Massinga e Praias' },
  { href: '#galeria', label: 'Galeria de Fotos' },
  { href: '#video', label: 'Vídeo Tour' },
  { href: '#localizacao', label: 'Localização e Tempo' },
  { href: '#reservas', label: 'Fazer Reserva' },
  { href: '#comentarios', label: 'Comentários' },
  { href: '#contacto', label: 'Contacto' },
];

export const HEADER_BG_IMAGE = {
  webp: '/imagens/real/foto27.webp',
  fallback: '/imagens/real/foto27.jpg',
};

export const HERO_IMAGE: OptimizedImageSource = realPhoto(
  'foto16',
  'Quarto do Massinga Guest House com vista exterior para a varanda',
);

export const ABOUT_IMAGE: OptimizedImageSource = realPhoto(
  'foto1',
  'Quarto confortável do Massinga Guest House com cama de casal, TV e secretária',
);

export const ROOMS: Room[] = [
  {
    id: 'casal',
    name: 'Quarto Casal',
    priceMzn: 3500,
    summary: 'Ambiente acolhedor e tranquilo, ideal para casais ou viajantes individuais.',
    features: [
      'Cama de casal confortável',
      'Pequeno-almoço incluído',
      'Wi-Fi grátis, AC e água quente',
    ],
    image: realPhoto('foto3-card', 'Quarto Casal — cama de casal', 700, 526),
  },
  {
    id: 'king',
    name: 'Quarto King',
    priceMzn: 4000,
    summary: 'Mais amplitude, secretária de trabalho e acesso direto à varanda.',
    features: [
      'Cama king-size espaçosa',
      'Pequeno-almoço incluído',
      'Wi-Fi grátis, AC e água quente',
    ],
    image: realPhoto('foto16-card', 'Quarto King — cama king-size', 700, 526),
  },
  {
    id: 'duplo',
    name: 'Quarto Duplo',
    priceMzn: 4500,
    summary: 'Duas camas individuais separadas, perfeito para colegas de trabalho ou amigos.',
    features: [
      'Duas camas individuais',
      'Pequeno-almoço incluído',
      'Wi-Fi grátis, AC e água quente',
    ],
    image: realPhoto('foto8-card', 'Quarto Duplo — duas camas individuais', 700, 526),
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Quarto Casal',
    subtitle: 'Cama de casal · Televisão · Secretária',
    category: 'quartos',
    image: realPhoto('foto1', 'Quarto casal com cama de casal, televisão e secretária'),
  },
  {
    id: 'gal-2',
    title: 'Quarto Duplo',
    subtitle: 'Duas camas individuais · Ar condicionado',
    category: 'quartos',
    image: realPhoto('foto8', 'Quarto duplo com duas camas individuais'),
  },
  {
    id: 'gal-3',
    title: 'Quarto King',
    subtitle: 'Cama grande · Porta para a varanda',
    category: 'quartos',
    image: realPhoto('foto16', 'Quarto king com cama grande e porta para a varanda'),
  },
  {
    id: 'gal-4',
    title: 'Casa de Banho',
    subtitle: 'Duche com água quente · Sanita privativa',
    category: 'espacos',
    image: realPhoto('foto12', 'Casa de banho com duche e sanita', 780, 1040),
  },
  {
    id: 'gal-5',
    title: 'Quarto Duplo com Varanda',
    subtitle: 'Duas camas · Televisão · Varanda',
    category: 'quartos',
    image: realPhoto('foto7', 'Quarto duplo com duas camas, televisão e acesso à varanda'),
  },
  {
    id: 'gal-6',
    title: 'Quarto com Secretária',
    subtitle: 'Área de trabalho · TV · Luz natural',
    category: 'quartos',
    image: realPhoto('foto17', 'Quarto com secretária, televisão e acesso à varanda'),
  },
  {
    id: 'gal-7',
    title: 'Quarto Duplo com Roupeiro',
    subtitle: 'Secretária · Roupeiro · Ar condicionado',
    category: 'quartos',
    image: realPhoto('foto2', 'Quarto duplo com secretária, roupeiro e ar condicionado'),
  },
  {
    id: 'gal-8',
    title: 'Quarto Casal com Roupeiro',
    subtitle: 'Cama de casal · Roupeiro · Casa de banho',
    category: 'quartos',
    image: realPhoto('foto5', 'Quarto casal com cama de casal e roupeiro'),
  },
  {
    id: 'gal-9',
    title: 'Quarto com Varanda',
    subtitle: 'Cama · Secretária · Vista exterior',
    category: 'quartos',
    image: realPhoto('foto18', 'Quarto com cama, secretária, televisão e porta para a varanda'),
  },
  {
    id: 'gal-10',
    title: 'Quarto Casal com Varanda',
    subtitle: 'Cama de casal · Televisão · Varanda',
    category: 'quartos',
    image: realPhoto('foto23', 'Quarto com cama de casal, televisão e porta para a varanda'),
  },
  {
    id: 'gal-11',
    title: 'Cama de Casal',
    subtitle: 'Roupa branca fresca · Toalhas incluídas',
    category: 'quartos',
    image: realPhoto('foto25', 'Cama de casal com roupa branca e toalhas'),
  },
  {
    id: 'gal-12',
    title: 'Entrada de um Quarto',
    subtitle: 'Portas de vidro · Cortinas blackout',
    category: 'quartos',
    image: realPhoto('foto26', 'Quarto visto do corredor, com portas de vidro e cortinas'),
  },
  {
    id: 'gal-13',
    title: 'Receção',
    subtitle: 'Atendimento atencioso · Check-in rápido',
    category: 'espacos',
    image: realPhoto('foto24', 'Receção do Massinga Guest House'),
  },
  {
    id: 'gal-14',
    title: 'Corredor do Piso Superior',
    subtitle: 'Vista para o pátio interior',
    category: 'espacos',
    image: realPhoto('foto20', 'Corredor do piso superior com vista para o pátio'),
  },
  {
    id: 'gal-15',
    title: 'Fachada do Edifício',
    subtitle: 'Edifício moderno de dois pisos',
    category: 'espacos',
    image: realPhoto('foto21', 'Fachada do edifício de dois pisos'),
  },
  {
    id: 'gal-16',
    title: 'Pátio e Parqueamento',
    subtitle: 'Parqueamento amplo e seguro',
    category: 'espacos',
    image: realPhoto('foto22', 'Pátio de parqueamento seguro'),
  },
  {
    id: 'gal-17',
    title: 'Varanda com Vista para o Pátio',
    subtitle: 'Acesso ao exterior · Brisa de Massinga',
    category: 'espacos',
    image: realPhoto('foto27', 'Varanda do piso superior com vista para o pátio'),
  },
];

export const LOCAL_POIS: LocalPointOfInterest[] = [
  {
    id: 'poi-morrungulo',
    name: 'Praia de Morrungulo',
    category: 'praias',
    distanceLabel: '≈ 18 km',
    driveTimeLabel: '25 min de carro',
    summary:
      'Baía tranquila de águas cristalinas rodeada por coqueiros, ideal para banhos de mar, snorkeling e pôr do sol.',
    bestTime: 'Manhã cedo ou final de tarde',
    highlights: [
      'Aguas calmas para nadar e mergulho',
      'Coqueiral extenso junto ao Índico',
      'Restaurantes de marisco fresco na costa',
    ],
    mapsQuery: 'Praia+de+Morrungulo+Massinga+Mozambique',
  },
  {
    id: 'poi-pomene',
    name: 'Reserva e Praia de Pomene',
    category: 'praias',
    distanceLabel: '≈ 48 km',
    driveTimeLabel: '55 min (recomendado 4x4)',
    summary:
      'Península cénica onde o estuário de mangais encontra o Oceano Índico, famosa pela natureza preservada.',
    bestTime: 'Dia inteiro (saída após o pequeno-almoço)',
    highlights: [
      'Estuário tranquilo e dunas douradas',
      'Observação de aves e vida marinha',
      'Passeios fotográficos em paisagem virgem',
    ],
    mapsQuery: 'Pomene+Inhambane+Mozambique',
  },
  {
    id: 'poi-barra-tofo',
    name: 'Praia da Barra e Praia do Tofo',
    category: 'praias',
    distanceLabel: '≈ 115 km',
    driveTimeLabel: '1 h 45 min pela EN1',
    summary:
      'Destino costeiro vibrante a sul de Massinga, conhecido pelo surf, mergulho com tubarões-baleia e artesanato.',
    bestTime: 'Excursão de um dia',
    highlights: [
      'Mergulho e passeios de barco no oceano',
      'Feiras de artesanato local',
      'Miradouros sobre a baía de Inhambane',
    ],
    mapsQuery: 'Praia+do+Tofo+Inhambane+Mozambique',
  },
  {
    id: 'poi-mercado',
    name: 'Mercado Municipal de Massinga',
    category: 'locais',
    distanceLabel: '≈ 2 km',
    driveTimeLabel: '5 min de carro',
    summary:
      'Centro comercial vibrante da vila onde encontra fruta tropical fresca, castanha de caju, coco verde e produtos locais.',
    bestTime: '07:00 às 12:00',
    highlights: [
      'Castanha de caju e cocos frescos da região',
      'Fruta da época (manga, papaia, ananás)',
      'Ambiente autêntico da vila de Massinga',
    ],
    mapsQuery: 'Massinga+Market+Inhambane+Mozambique',
  },
  {
    id: 'poi-chilongua',
    name: 'Zona Chilongua e Serviços EN1',
    category: 'locais',
    distanceLabel: 'A poucos passos',
    driveTimeLabel: '2 min a pé',
    summary:
      'Ponto estratégico junto às bombas de combustível Chilongua, com fácil abastecimento, caixas ATM e acesso direto à EN1.',
    bestTime: 'Disponível todo o dia',
    highlights: [
      'Abastecimento de combustível sem desvios',
      'Acesso direto à Estrada Nacional nº 1',
      'Lojas e serviços essenciais nas imediações',
    ],
    mapsQuery: '-23.31517477522406,35.3759420188124',
  },
];

export const TRAVEL_TIPS: TravelTip[] = [
  {
    id: 'tip-1',
    title: 'Viagens pela EN1 sem pressa',
    description:
      'Massinga fica a meio caminho estratégico entre Maputo/Xai-Xai e Vilankulo/Beira. Aproveite para pernoitar descansado e retomar viagem ao amanhecer.',
  },
  {
    id: 'tip-2',
    title: 'Pagamentos locais simplificados',
    description:
      'Tenha sempre algum numerário em Meticais (MT) para mercados e portagens, além de M-Pesa ou e-Mola que são amplamente aceites na vila e no Guest House.',
  },
  {
    id: 'tip-3',
    title: 'Preparação para as praias',
    description:
      'Para visitar Morrungulo ou Pomene, leve protetor solar, chapéu e água. Na maré vazia, as piscinas naturais perto da costa são ideais para famílias.',
  },
  {
    id: 'tip-4',
    title: 'Gastronomia local da região',
    description:
      'Experimente pratos típicos de Inhambane com leite de coco (matapa ou caril de marisco) e água de coco fresca vendida ao longo da estrada.',
  },
];

export const CURRENCY_META: Record<
  CurrencyCode,
  { name: string; symbol: string; fallbackRateFromMzn: number }
> = {
  MZN: { name: 'Metical Moçambicano', symbol: 'MT', fallbackRateFromMzn: 1 },
  ZAR: { name: 'Rand Sul-Africano', symbol: 'R', fallbackRateFromMzn: 0.285 },
  USD: { name: 'Dólar Americano', symbol: '$', fallbackRateFromMzn: 0.01565 },
  EUR: { name: 'Euro', symbol: '€', fallbackRateFromMzn: 0.0145 },
};

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Hóspede Verificado',
    rating: 5,
    comment:
      'Estadia tranquila, quarto limpo e receção muito atenciosa. Voltarei sempre que passar por Massinga.',
    dateLabel: 'Estadia recente',
  },
  {
    id: 'rev-2',
    author: 'Viajante N1',
    rating: 5,
    comment:
      'Parqueamento seguro foi essencial na minha viagem. Recomendo a quem viaja pela estrada.',
    dateLabel: 'Viagem de trabalho',
  },
  {
    id: 'rev-3',
    author: 'Hóspede Frequente',
    rating: 4,
    comment:
      'Bom pequeno-almoço e Wi-Fi estável. Localização muito fácil de encontrar junto às bombas Chilongua.',
    dateLabel: 'Fim de semana',
  },
];
