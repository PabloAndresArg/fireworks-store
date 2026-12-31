export type Category =
  | 'baterias'
  | 'volcanes'
  | 'luces'
  | 'truenos'
  | 'cohetes'
  | 'infantiles'
  | 'combos'

export type Product = {
  id: string
  name: string
  description: string
  price: number
  // Precio de costo: solo se usa en la orden interna para calcular la ganancia.
  cost: number
  image: string
  category: Category
  // URL de YouTube o de un archivo .mp4; si falta, la tarjeta no muestra el botón de video.
  video?: string
  badge?: string
}

export const categories: { id: Category; label: string }[] = [
  { id: 'combos', label: 'Combos' },
  { id: 'baterias', label: 'Baterías' },
  { id: 'volcanes', label: 'Volcanes y fuentes' },
  { id: 'luces', label: 'estrellitas' },
  { id: 'truenos', label: 'Truenos' },
  { id: 'cohetes', label: 'Cohetes y candelas' },
  { id: 'infantiles', label: 'Para niños' },
]

// Precios en quetzales. Ajusta nombres, precios, costos y videos según el inventario real.
// Los costos actuales son de ejemplo (entre 58% y 71% del precio de venta).
export const products: Product[] = [
  {
    id: 'sol-y-luna',
    name: 'Batería Sol y Luna',
    description: '19 tiros con estallidos azules y dorados. Ideal para abrir el show.',
    price: 230,
    cost: 200,
    image: './assets/item1.jpeg',
    category: 'baterias',
    badge: 'Más vendido',
  },
  // {
  //   id: 'zodiac-19',
  //   name: 'Batería Zodiac 19 efectos',
  //   description: 'Mil colores con crackling final. Incluye dos volcancitos de regalo.',
  //   price: 164.75,
  //   cost: 108.73,
  //   image: './assets/item2.jpeg',
  //   category: 'baterias',
  // },
  // {
  //   id: 'cielo-el-tauro',
  //   name: 'Batería Cielo El Tauro',
  //   description: 'Peonías rojas, moradas y rosadas que llenan el cielo por casi un minuto.',
  //   price: 212.25,
  //   cost: 125.23,
  //   image: './assets/item9.jpeg',
  //   category: 'baterias',
  // },
  {
    id: 'peonias-multicolores',
    name: 'Peonías multicolores',
    description: 'Batería de estallidos tipo peonía en verde, rojo y azul.',
    price: 230,
    cost: 200,
    image: './assets/item20.jpeg',
    category: 'baterias',
    badge: 'Nuevo',
  },
  {
    id: 'misil-25-49',
    name: 'Misil con crackling',
    description: 'Batería El Misil de 49 tiros.',
    price: 60,
    cost: 50,
    image: './assets/item24.jpeg',
    category: 'baterias',
  },
  {
    id: 'volcan-luminoso',
    name: 'Volcán Luminoso',
    description: 'Caja de 24 volcancitos con luces verdes, rojas y supercrackling.',
    price: 40.00,
    cost: 30.00,
    image: './assets/item3.jpeg',
    category: 'volcanes',
  },
  {
    id: 'volcan-grande',
    name: 'Volcán grande',
    description: 'Fuente de chispas doradas que sube más de dos metros.',
    price: 25,
    cost: 20,
    image: './assets/item11.jpeg',
    category: 'volcanes',
  },
  {
    id: 'barril-el-chavo',
    name: 'Barril El Chavo',
    description: 'Fuente en forma de barril con lluvia de chispas de colores.',
    price: 25.00,
    cost: 20.00,
    image: './assets/item6.jpeg',
    category: 'volcanes',
  },
  {
    id: 'botella-magica',
    name: 'Botella mágica',
    description: 'Fuente decorada con flores que suelta chispas plateadas y silbidos.',
    price: 20,
    cost: 15,
    image: './assets/item18.jpeg',
    category: 'volcanes',
  },
  {
    id: 'bengalas-estrellas',
    name: 'Bengalas de estrellas',
    description: 'Tigre Brand, paquete con 6 cajitas de estrellitas',
    price: 25,
    cost: 20,
    image: './assets/item10.jpeg',
    category: 'luces',
  },
  {
    id: 'estrellitas-gigantes',
    name: 'Estrellitas tipo gigante',
    description: 'sobre de estrellitas gigantes, contiene 4 unidades cada sobre',
    price: 30,
    cost: 25,
    image: './assets/item16.jpeg',
    category: 'luces',
    badge: 'Favorito',
  },
  {
    id: 'luces-maravillosas',
    name: 'mini estrellitas',
    description: 'Sobre de estrellitas clásicas con 10 unidades',
    price: 5,
    cost: 2.5,
    image: './assets/item27.jpeg',
    category: 'luces',
  },
  {
    id: 'fosforos-colores',
    name: 'Fósforos de colores',
    description: 'Bolsa surtida de fósforos que encienden con flama de color.',
    price: 15,
    cost: 10,
    image: './assets/item12.jpeg',
    category: 'luces',
  },
  {
    id: 'super-tronadores',
    name: 'Super Tronadores',
    description: 'Caja T8500 de El Misil con truenos fuertes y secos.',
    price: 35,
    cost: 25,
    image: './assets/item4.jpeg',
    category: 'truenos',
  },
  {
    id: 'pili-cracker',
    name: 'Pili Cracker',
    description: 'Caja individual de petardos que emiten chispas. contiene 50 unidades.',
    price: 40,
    cost: 30,
    image: './assets/item5.jpeg',
    category: 'truenos',
  },
  {
    id: 'toro-negro-10',
    name: 'Rollo 10 metros marca Toro Negro',
    description: 'Marca original guatemalteca con más de 45 años de tradición. con 10 metros de longitud.',
    price: 75,
    cost: 60.00,
    image: './assets/item23.jpeg',
    category: 'truenos',
    badge: 'Tradicional',
  },
    {
    id: 'toro-negro-5',
    name: 'Rollo 5 metros marca Toro Negro',
    description: 'Marca original guatemalteca con más de 45 años de tradición. con 5 metros de longitud.',
    price: 40,
    cost: 30,
    image: './assets/item23.jpeg',
    category: 'truenos',
    badge: 'Tradicional',
  },
  {
    id: 'cohetes-vara',
    name: 'Alegrias',
    description: 'Manojo de cohetes con vara que suben con silbido y truenan arriba. 8 unidades',
    price: 10,
    cost: 5,
    image: './assets/item17.jpeg',
    category: 'cohetes',
  },
  {
    id: 'magical-shooter',
    name: 'Candela Romana',
    description: 'Paquete de 12 unidades de 30 tiros',
    price: 70,
    cost: 60,
    image: './assets/item22.jpeg',
    category: 'cohetes',
  },
  {
    id: 'candela-romana',
    name: 'Candela romana',
    description: 'Paquete de 6 unidades de 80 tiros',
    price: 100,
    cost: 90,
    image: './assets/item25.jpeg',
    category: 'cohetes',
  },
  {
    id: 'butterfly',
    name: 'Mariposas voladoras',
    description: 'Paquete de Mariposas voladoras. Giran y se elevan con un zumbido brillante.',
    price: 30,
    cost: 25,
    image: './assets/item15.jpeg',
    category: 'cohetes',
  },
  {
    id: 'colita-de-raton',
    name: 'Colita de ratón',
    description: 'Caja de 50 unidades que corren por el piso entre chispas.',
    price: 30,
    cost: 25,
    image: './assets/item8.jpeg',
    category: 'infantiles',
  },
  {
    id: 'crisantemo-abierto',
    name: 'Crisantemo de colores',
    description: 'Ruedas que giran en el suelo como una flor de luz. Caja de 12. unidades',
    price: 15,
    cost: 10,
    image: './assets/item14.jpeg',
    category: 'infantiles',
  },
  {
    id: 'humo-color',
    name: 'Bolas de humo de color',
    description: 'Greatwall, 6 piezas de humo amarillo, azul, blanco y morado.',
    price: 15,
    cost: 10,
    image: './assets/item13.jpeg',
    category: 'infantiles',
  },
  {
    id: 'chiltepitos de colores',
    name: 'Chiltepitos de colores',
    description: 'Bolsa surtida de chiltepitos pequeños para los más chicos de la casa. 100 unidades.',
    price: 15,
    cost: 10,
    image: './assets/item21.jpeg',
    category: 'infantiles',
  },
  {
    id: 'trompos',
    name: 'Trompos de luz',
    description: 'Paquete de 6 trompos que giran sobre el piso y cambian de color.',
    price: 20,
    cost: 15,
    image: './assets/trompos.png',
    category: 'infantiles',
  },
  // Combo de ejemplo: precio con ~10% de descuento sobre la suma de sus productos (Q374.10).
  {
    id: 'combo-tradicional',
    name: 'Combo Tradicional',
    description:
      '1 caja de Volcán Luminoso, 1 paquete de Chiltepitos de colores, 2 mini estrellitas, Rollo Toro Negro 5 metros',
    price: 105,
    cost: 75,
    image: './assets/combo-fiesta-familiar.jpeg',
    category: 'combos',
  },
    {
    id: 'combo-fiesta-a-lo-grande',
    name: 'Combo Fiesta A Lo Grande',
    description:
      '1 Batería de Peonías multicolores. 2 Volcanes grandes de chispas doradas. 1 Paquete de estrellitas tipo gigante (4 unidades), 1 Rollo de truenos Toro Negro de 10 metros.',
    price: 385,
    cost: 325,
    image: './assets/combo-fiesta-familiar.jpeg',
    category: 'combos',
  },
]
