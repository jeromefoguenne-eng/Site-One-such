export interface Product {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  description: string;
  sizes: string[];
}

export const PRODUCTS: Product[] = [
  {
    "id": "athena-or",
    "slug": "athena-or",
    "title": "ATHENA OR",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 45.0,
    "image": "/wp-content/uploads/2026/06/627853798_18561555661013579_4080691497324923251_n-1-820x1024.jpg",
    "description": "Inspirées par la majesté de l'architecture grecque antique et la...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "casquette-belgium",
    "slug": "casquette-belgium",
    "title": "Casquette / Belgium",
    "brand": "STRØM",
    "category": "Accessoires",
    "price": 29.95,
    "image": "/wp-content/uploads/2026/06/STROM_Belgium_World-Cup_2026_16-683x1024.jpg",
    "description": "Les couleurs belges, style STRØM. Une casquette bleu ciel taille...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "casquette-frites",
    "slug": "casquette-frites",
    "title": "Casquette / Frites",
    "brand": "STRØM",
    "category": "Accessoires",
    "price": 29.95,
    "image": "/wp-content/uploads/2026/06/STROM_Belgium_World-Cup_Foods_2026_62-1-683x1024.jpg",
    "description": "Dorées, croustillantes, et fièrement belges. Une casquette marine taille normale...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "casquette-pils",
    "slug": "casquette-pils",
    "title": "Casquette / Pils",
    "brand": "STRØM",
    "category": "Accessoires",
    "price": 29.95,
    "image": "/wp-content/uploads/2026/06/STROM_Belgium_World-Cup_Foods_2026_42-683x1024.jpg",
    "description": "À servir bien frais, à porter avec fierté. Une casquette...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "casquette-loster",
    "slug": "casquette-loster",
    "title": "Casquette Loster",
    "brand": "STRØM",
    "category": "Accessoires",
    "price": 29.95,
    "image": "/wp-content/uploads/2026/06/STROM_La-Dolce-Vita_202656-1-682x1024.jpg",
    "description": "Habillé comme un dîner de luxe. Une casquette blanche de...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "collier-zodiac",
    "slug": "collier-zodiac",
    "title": "Collier Zodiac",
    "brand": "Folies à Trois",
    "category": "Bijoux",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/06/Folie_A_Trois_Zodiac_NECKLACE_Aquarius_2-820x1024.webp",
    "description": "Découvrez l'accessoire parfait pour votre signe astrologique avec Folie à...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "l-or-e-du-matin",
    "slug": "l-or-e-du-matin",
    "title": "L’orée du matin –...",
    "brand": "Jour Férié",
    "category": "Déco & Cadeaux",
    "price": 30.0,
    "image": "/wp-content/uploads/2026/06/Captured_ecran2026-05-05a11.13.19_720x.webp",
    "description": "Le petit déj au lit, tout simplement ! C'est un...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "les-tapas-puzzle",
    "slug": "les-tapas-puzzle",
    "title": "Les tapas – Puzzle...",
    "brand": "Jour Férié",
    "category": "Déco & Cadeaux",
    "price": 30.0,
    "image": "/wp-content/uploads/2026/06/Captured_ecran2026-04-02a23.34.02_720x.webp",
    "description": "La soirée a ce goût d'huile d'olive et d'abondance. On...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "love-color-l-argent",
    "slug": "love-color-l-argent",
    "title": "LOVE COLOR L ARGENT",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 45.0,
    "image": "/wp-content/uploads/2026/06/672654559_1291108653166223_5977596833834434466_n-1024x1024.jpg",
    "description": "Notre best-seller depuis 2015 décliné en 4 couleurs et 2...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "love-color-l-or",
    "slug": "love-color-l-or",
    "title": "LOVE COLOR L OR",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 45.0,
    "image": "/wp-content/uploads/2026/06/672329124_1291108716499550_1417439688457369404_n-1-1024x1024.jpg",
    "description": "Notre best-seller depuis 2015 décliné en 4 couleurs et 2...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "love-color-l-rose",
    "slug": "love-color-l-rose",
    "title": "LOVE COLOR L ROSE",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 45.0,
    "image": "/wp-content/uploads/2026/06/672166040_1291108689832886_1858531910789863679_n-1024x1024.jpg",
    "description": "Notre best-seller depuis 2015 décliné en 4 couleurs et 2...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "love-color-l-violet",
    "slug": "love-color-l-violet",
    "title": "LOVE COLOR L VIOLET",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 45.0,
    "image": "/wp-content/uploads/2026/06/675017197_1291108656499556_4227706862115235344_n-1024x1024.jpg",
    "description": "Notre best-seller depuis 2015 décliné en 4 couleurs et 2...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "manger-dehors-puzzle",
    "slug": "manger-dehors-puzzle",
    "title": "Manger dehors – Puzzle...",
    "brand": "Jour Férié",
    "category": "Déco & Cadeaux",
    "price": 30.0,
    "image": "/wp-content/uploads/2026/06/puzzle-1000-pieces-made-in-france-jardin-pique-nique-2_720x.jpg",
    "description": "Un déjeuner dehors, l'odeur du barbecue, le jus des tomates...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "memphis-s-rouge",
    "slug": "memphis-s-rouge",
    "title": "MEMPHIS S ROUGE",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 39.5,
    "image": "/wp-content/uploads/2026/06/635392580_1243952844548471_5846273891594437578_n-825x1024.jpg",
    "description": "Inspirées du célèbre mouvement artistique des années 80, les boucles...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "regarder-les-gens",
    "slug": "regarder-les-gens",
    "title": "Regarder les gens –...",
    "brand": "Jour Férié",
    "category": "Déco & Cadeaux",
    "price": 30.0,
    "image": "/wp-content/uploads/2026/06/puzzle-1000-pieces-made-in-france-terrasse-cafe-2_720x.webp",
    "description": "La saison des terrasses est ouverte ! Ce qu’on préfère...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "rien-se-mettre",
    "slug": "rien-se-mettre",
    "title": "Rien à se mettre...",
    "brand": "Jour Férié",
    "category": "Déco & Cadeaux",
    "price": 30.0,
    "image": "/wp-content/uploads/2026/06/puzzle-1000-pieces-made-in-france-vetements-couleurs-2_720x-706x1024.webp",
    "description": "Vous pouvez nous le dire : vous aussi, vous l’avez...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "saturne-mini-rouge",
    "slug": "saturne-mini-rouge",
    "title": "SATURNE MINI ROUGE",
    "brand": "Tellmee",
    "category": "Déco & Cadeaux",
    "price": 24.0,
    "image": "/wp-content/uploads/2026/06/641270457_1248809230729499_4036854188517929162_n-825x1024.jpg",
    "description": "La SATURNE MINI, mini format pour maxi effet, est une...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "sortir-le-chien",
    "slug": "sortir-le-chien",
    "title": "Sortir le chien –...",
    "brand": "Jour Férié",
    "category": "Déco & Cadeaux",
    "price": 30.0,
    "image": "/wp-content/uploads/2026/06/JourFerie-Sortirlechien-1000pieces_720x.webp",
    "description": "Promenade au parc, petit plaisir simple. Des truffes se rapprochent,...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "stud-boucles-d-oreillles-zodiac",
    "slug": "stud-boucles-d-oreillles-zodiac",
    "title": "Stud Boucles D’oreillles Zodiac",
    "brand": "Folies à Trois",
    "category": "Bijoux",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/06/Folie_A_Trois_Zodiac_Stud_EARRINGS-1.webp",
    "description": "Découvrez l'accessoire parfait pour votre signe astrologique avec Folie à...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "sweater-backprint-eggs",
    "slug": "sweater-backprint-eggs",
    "title": "Sweater Backprint Eggs",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 69.95,
    "image": "/wp-content/uploads/2026/02/STROM-Clothing-The-Breakfast-Club-T-shirt-Sweaters-42-683x1024.jpg",
    "description": "Le Sweater Backprint Eggs STRØM incarne l’essence du streetwear contemporain...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-cappucinno-strom",
    "slug": "t-shirt-cappucinno-strom",
    "title": "T-shirt Cappuccino",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/02/STROM-Clothing-The-Breakfast-Club-T-shirt-Sweaters-20-683x1024.jpg",
    "description": "Le T-shirt Coffee STROM incarne l’équilibre parfait entre minimalisme contemporain...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-coffee-maker",
    "slug": "t-shirt-coffee-maker",
    "title": "T-shirt Coffee Maker",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/02/STROM-Clothing-The-Breakfast-Club-T-shirt-Sweaters-143-683x1024.jpg",
    "description": "L’objet du quotidien, réinterprété en pièce identitaire. Le T-shirt Coffee...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-backprint-lobster",
    "slug": "t-shirt-backprint-lobster",
    "title": "T-shirt / Backprint Lobster",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/06/STROM-Clothing-La-Dolce-Vita-Collection-26-1-683x1024.jpg",
    "description": "Sérieux devant, homard derrière. Un t-shirt blanc cassé taille normale...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-backprint-margarita",
    "slug": "t-shirt-backprint-margarita",
    "title": "T-shirt / Backprint Margarita",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/06/STROM-Clothing-La-Dolce-Vita-Collection-32-1-683x1024.jpg",
    "description": "Sel, citron vert, on recommence. Un t-shirt jaune nispero taille...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-citron",
    "slug": "t-shirt-citron",
    "title": "T-shirt / Citron",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/06/STROM-Clothing-La-Dolce-Vita-Collection-41-683x1024.jpg",
    "description": "Sec, frais, et légèrement inattendu. Un t-shirt marron héritage taille...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-frontprint-limonata",
    "slug": "t-shirt-frontprint-limonata",
    "title": "T-shirt / Frontprint Limonata",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/06/STROM-Clothing-La-Dolce-Vita-Collection-20-2-683x1024.jpg",
    "description": "Frais, pétillant et plein de saveurs ensoleillées. Un t-shirt bleu...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-croissant",
    "slug": "t-shirt-croissant",
    "title": "T-shirt Croissant",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/02/STROM-Clothing-The-Breakfast-Club-T-shirt-Sweaters-78-683x1024.jpg",
    "description": "Le T-shirt Croissant STRØM capture l’essence d’un lifestyle européen assumé....",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-crop-belgium",
    "slug": "t-shirt-crop-belgium",
    "title": "T-shirt Crop / Belgium",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/06/STROM_Belgium_World-Cup_2026_75-683x1024.jpg",
    "description": "Un classique belge taillé pour les jours d'été. Un t-shirt...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-off-white-bp",
    "slug": "t-shirt-off-white-bp",
    "title": "T-shirt Off White BP...",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/02/STROM-Clothing-The-Breakfast-Club-T-shirt-Sweaters-Women-107-683x1024.jpg",
    "description": "Le T-shirt Off White BP Cat in Cereals STRØM propose...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "t-shirt-natural-raw-fp",
    "slug": "t-shirt-natural-raw-fp",
    "title": "T-shirt Natural Raw FP...",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 39.95,
    "image": "/wp-content/uploads/2026/02/T-shirt-Natural-Raw-_-FP-Cat-Milk-819x1024.jpg",
    "description": "Le T-shirt Natural Raw FP Cat Milk STRØM reflète une...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "sweater-the-castle-of",
    "slug": "sweater-the-castle-of",
    "title": "Sweater The Castle of...",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 74.95,
    "image": "/wp-content/uploads/2026/02/STROM-Clothing-Magritte-Collection-7-683x1024.jpg",
    "description": "Entre réalité et imagination. Le Sweater The Castle of the...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "sweater-backprint-coffee",
    "slug": "sweater-backprint-coffee",
    "title": "Sweater Backprint Coffee",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 69.95,
    "image": "/wp-content/uploads/2026/02/STROM-Clothing-The-Breakfast-Club-T-shirt-Sweaters-126-1-683x1024.jpg",
    "description": "Minimal devant. Impact derrière. Le Sweater Backprint Coffee STRØM revisite...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "carnet-belle-personne-se",
    "slug": "carnet-belle-personne-se",
    "title": "Carnet « Belle Personne: se...",
    "brand": "Tiroir De Lou",
    "category": "Déco & Cadeaux",
    "price": 48.0,
    "image": "/wp-content/uploads/2025/06/500374650_1185701240262865_4737065513791864192_n-683x1024.jpg",
    "description": "J’ai créé ce carnet pour m’aider à sortir grandie d’une...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "pull-longsleeve-relaxed-fit",
    "slug": "pull-longsleeve-relaxed-fit",
    "title": "Pull Longsleeve Relaxed Fit",
    "brand": "STRØM",
    "category": "Vêtements",
    "price": 65.0,
    "image": "/wp-content/uploads/2025/09/imgi_18_STROM-Clothing-Into-The-Woods-Collection-AW25-T-shirts-Sweaters-Sherpas-87-1-min-683x1024.png",
    "description": "Pour ceux qui voyagent entre les mondes – embrassez le...",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  {
    "id": "candle-colors-bleu",
    "slug": "candle-colors-bleu",
    "title": "Candle Colors Bleu",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 42.0,
    "image": "/wp-content/uploads/2025/05/488906513_999718708971887_4271773991692894823_n-768x1024.jpg",
    "description": "Laissez-vous séduire par Candle, une paire de boucles d’oreilles inspirée...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "candle-colors-orange",
    "slug": "candle-colors-orange",
    "title": "Candle Colors Orange",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 42.0,
    "image": "/wp-content/uploads/2025/05/488959986_999718695638555_136691809104400037_n-768x1024.jpg",
    "description": "Laissez-vous séduire par Candle, une paire de boucles d’oreilles inspirée...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "candle-colors-rose",
    "slug": "candle-colors-rose",
    "title": "Candle Colors Rose",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 42.0,
    "image": "/wp-content/uploads/2025/05/488687566_999718698971888_3080097562262238381_n-768x1024.jpg",
    "description": "Laissez-vous séduire par Candle, une paire de boucles d’oreilles inspirée...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "boucles-d-oreilles-candle",
    "slug": "boucles-d-oreilles-candle",
    "title": "Boucles d’Oreilles CANDLE",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 42.0,
    "image": "/wp-content/uploads/2025/08/imgi_11_PHOTO-2022-11-18-11-18-34_1080x-min-768x1024.png",
    "description": "Un bijou sculptural inspiré de l’art déco. Les boucles CANDLE allient...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "boucles-d-oreilles-candle-xl",
    "slug": "boucles-d-oreilles-candle-xl",
    "title": "Boucles d’Oreilles CANDLE XL",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 49.0,
    "image": "/wp-content/uploads/2025/08/imgi_16_PHOTO-2022-11-18-11-11-30_1_1080x-min-768x1024.png",
    "description": "Un bijou sculptural inspiré de l’art déco. Les boucles CANDLE...",
    "sizes": [
      "Unique"
    ]
  },
  {
    "id": "boucles-d-oreilles-storm",
    "slug": "boucles-d-oreilles-storm",
    "title": "Boucles d’Oreilles STORM –...",
    "brand": "Tellmee",
    "category": "Bijoux",
    "price": 49.0,
    "image": "/wp-content/uploads/2025/05/3-819x1024.jpg",
    "description": "Redécouvrez l’un des modèles iconiques de Tellmee : STORM, une...",
    "sizes": [
      "Unique"
    ]
  }
];

export const CREATORS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
export const CATEGORIES = ['Vêtements', 'Bijoux', 'Accessoires', 'Déco & Cadeaux'];
