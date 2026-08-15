export const brand = {
  name: 'Friques',
  fullName: 'Friques Barbearia',
  tagline: 'Estilo e confiança',
  instagramHandle: '@barbearia.friques',
  instagramUrl: 'https://www.instagram.com/barbearia.friques/',
  phoneDisplay: '(27) 99885-1910',
  whatsappNumber: '5527998851910',
  whatsappMessage: 'Olá! Gostaria de agendar um horário na Friques Barbearia.',
  address: {
    street: 'R. Dr. Cyro Lopes Pereira, 910',
    neighborhood: 'Jardim da Penha',
    city: 'Vitória — ES',
    zip: '29060-020',
  },
  hours: [
    { label: 'Segunda a sexta', value: '09h às 20h' },
    { label: 'Sábado', value: '08h às 17h' },
  ],
  rating: {
    score: 5.0,
    count: 320,
  },
}

export const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
  brand.whatsappMessage,
)}`

export const mapsEmbedSrc =
  'https://www.google.com/maps?q=R.+Dr.+Cyro+Lopes+Pereira,+910,+Jardim+da+Penha,+Vitória+-+ES,+29060-020&output=embed'

export const mapsDirectionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=R.+Dr.+Cyro+Lopes+Pereira,+910,+Jardim+da+Penha,+Vit%C3%B3ria+-+ES,+29060-020'

export const navLinks = [
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
]

export const experienceItems = [
  {
    title: 'PS5',
    text: 'Porque até a espera pode ser divertida.',
    image: '/images/videogame.png',
  },
  {
    title: 'Cadeira de massagem',
    text: 'Um momento para desacelerar.',
    image: '/images/massagem.jpg',
  },
  {
    title: 'Bebidas de cortesia',
    text: 'Hospitalidade faz parte da experiência.',
    image: '/images/geladeira.jpg',
  },
  {
    title: 'Esportes e jogos',
    text: 'Ambiente para acompanhar o que está acontecendo.',
    image: '/images/videogame.png',
  },
  {
    title: 'Ambiente climatizado',
    text: 'Conforto em todos os detalhes.',
    image: '/images/ambiente.jpg',
  },
  {
    title: 'Wi-Fi',
    text: 'Conectado enquanto você aproveita.',
    image: '/images/ambiente-cadeiras.jpg',
  },
]

export const services = [
  {
    title: 'Corte',
    text: 'Cortes modernos, personalizados e com acabamento preciso.',
    image: '/images/modelo-corte.jpg',
  },
  {
    title: 'Barba',
    text: 'Definição, cuidado e acabamento em cada detalhe.',
    image: '/images/modelo-barba.jpg',
  },
  {
    title: 'Cabelo + Barba',
    text: 'A experiência completa para quem busca praticidade e resultado.',
    image: '/images/modelo-002.jpg',
  },
  {
    title: 'Tratamentos',
    text: 'Cuidados capilares personalizados.',
    image: '/images/modelo-003.jpg',
  },
]

export const testimonials = [
  'Ótimo atendimento, espaço confortável, super recomendo, profissionais de primeira.',
  'Ambiente perfeito para quem quer qualidade em serviço de barba e cabelo.',
  'Bebida e massagem são ótimos diferenciais.',
]

export const productCategories = ['Shampoos', 'Pomadas', 'Óleos', 'Perfumes', 'Acessórios']
