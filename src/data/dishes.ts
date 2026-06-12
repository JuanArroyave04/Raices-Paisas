export type Dish = {
  name: string
  description: string
  tag: string
  category: string
  price: string
  accent: string
  image?: string
}

export const featuredDishes: Dish[] = [
  {
    name: 'Bandeja paisa',
    description:
      'Fríjoles, arroz, huevo, chicharrón, arepa, aguacate y sabor tradicional antioqueño.',
    tag: 'Especial',
    category: 'Plato fuerte',
    price: '$32.000',
    accent: '#d49a3a',
    image: '/images/dishes/bandeja-paisa.jpg',
  },
  {
    name: 'Arepa antioqueña',
    description:
      'Arepa paisa clásica, sencilla y perfecta para acompañar cualquier comida.',
    tag: 'Tradición',
    category: 'Acompañante',
    price: '$6.000',
    accent: '#f7dfb2',
    image: '/images/dishes/arepa-antioquena.jpg',
  },
  {
    name: 'Café de montaña',
    description:
      'Café colombiano con aroma intenso, cuerpo suave y carácter de tierra paisa.',
    tag: 'Origen',
    category: 'Bebida',
    price: '$5.000',
    accent: '#244d2f',
    image: '/images/dishes/cafe-de-montana.jpg',
  },
  {
    name: 'Mondongo paisa',
    description:
      'Sopa tradicional con papa, yuca, verduras y el sabor de la cocina familiar.',
    tag: 'Casa',
    category: 'Sopa típica',
    price: '$24.000',
    accent: '#7a1f2b',
    image: '/images/dishes/mondongo-paisa.jpg',
  },
]
