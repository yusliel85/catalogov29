import { CatalogProduct, MenuOptionItem, CustomMessages, CatalogProject, SeasonConfig } from './types';
import { DEFAULT_PRODUCT_IMAGES } from './defaultImages';

export const DEFAULT_SEASONS: SeasonConfig[] = [
  {
    id: 'christmas',
    name: 'Navidad',
    ribbonText: 'Sorprende en esta Navidad regalando algo único',
    ribbonColor: '#b91c1c',
    primaryColor: '#9B2226',
    icon: '🎅',
    iconMode: 'overlay',
    iconOffsetTop: '-9px',
    iconOffsetRight: '-7px'
  },
  {
    id: 'valentine',
    name: 'San Valentín',
    ribbonText: 'Sorprende con un detalle hecho a mano',
    ribbonColor: '#db2777',
    primaryColor: '#ec4899',
    icon: '<svg viewBox="0 0 46 24" class="w-full h-full block" fill="none"><path d="M13.5 12C8.5 11.4 4.8 7.6 6.2 4.6C7.5 2 11.4 3.8 14 8Z" fill="#fbcfe8" stroke="#ec4899" stroke-width="1.2" stroke-linejoin="round"/><path d="M22.5 11.5C26.5 10.6 29.2 7.5 28 4.9C27 2.8 24 4.3 22 7.8Z" fill="#fbcfe8" stroke="#ec4899" stroke-width="1.2" stroke-linejoin="round"/><path d="M11.5 23C12 14.2 14.5 10.2 18 10.2C21.5 10.2 24 14.2 24.5 23Z" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.2"/><path d="M13.2 6.8C13 3.4 15.3 1.2 18 1.2C20.7 1.2 23 3.4 22.8 6.8" fill="#fbbf24" stroke="#d97706" stroke-width="1.15" stroke-linecap="round"/><circle cx="14.4" cy="3.2" r="1.3" fill="#fbbf24"/><circle cx="21.6" cy="3.2" r="1.3" fill="#fbbf24"/><circle cx="18" cy="6.6" r="4.1" fill="#fed7aa" stroke="#fb7185" stroke-width="1.15"/><circle cx="16.6" cy="6.4" r="0.55" fill="#881337"/><circle cx="19.4" cy="6.4" r="0.55" fill="#881337"/><path d="M16.9 8C17.5 8.5 18.5 8.5 19.1 8" stroke="#be123c" stroke-width="1" stroke-linecap="round"/><path d="M21.5 9.2L29.5 7.2" stroke="#fed7aa" stroke-width="2.1" stroke-linecap="round"/><path d="M28 1.6C35 3.6 35.8 9.2 29.5 12.2" stroke="#be185d" stroke-width="2" stroke-linecap="round"/><line x1="28" y1="1.8" x2="29.5" y2="12" stroke="#f9a8d4" stroke-width="1"/><line x1="20.5" y1="9.4" x2="42.5" y2="2.8" stroke="#e11d48" stroke-width="1.7" stroke-linecap="round"/><path d="M39.2 1.5L43.3 2.6L40.6 5.8" stroke="#e11d48" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.8 8.3L22.2 8.9L20.8 10.9" stroke="#f43f5e" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconMode: 'behind'
  },
  {
    id: 'mothers_day',
    name: 'Día de la Madre',
    ribbonText: 'El regalo perfecto para mamá',
    ribbonColor: '#8b5cf6',
    primaryColor: '#8b5cf6',
    icon: '👑',
    iconMode: 'overlay',
    iconOffsetTop: '-10px',
    iconOffsetRight: '3px'
  },
  {
    id: 'fathers_day',
    name: 'Día del Padre',
    ribbonText: 'El regalo perfecto para papá',
    ribbonColor: '#2563eb',
    primaryColor: '#2563eb',
    icon: '🎩',
    iconMode: 'overlay',
    iconOffsetTop: '-10px',
    iconOffsetRight: '3px'
  }
];

export const INITIAL_PRODUCTS: CatalogProduct[] = [
  {
    id: "prod-5",
    name: "Cojín de Lino Lavado Boho",
    sku: "TEXT-CUS88",
    price: 15,
    currency: "USD",
    category: "Telas y Textiles",
    description: "Funda de cojín confeccionada en lino 100% lavado belga con flecos rústicos deshilachados en los bordes. Tacto ultra suave, transpirable y resistente. Cremallera invisible para fácil lavado.",
    dimensions: "45 cm x 45 cm",
    material: "Lino Lavado",
    moq: 30,
    images: [DEFAULT_PRODUCT_IMAGES.cushion],
    tags: ["Suave", "Orgánico", "Textiles", "Boho-chic"],
    colors: ["Lino Natural", "Mostaza", "Terracota", "Salvia"],
    createdAt: 1700000005000
  },
  {
    id: "prod-4",
    name: "Mesa de Centro Rústica de Roble",
    sku: "MUEB-TAB22",
    price: 195,
    currency: "USD",
    category: "Muebles de Interior",
    description: "Mesa de centro construida con madera recuperada de roble europeo certificado. Conserva las vetas, texturas y nudos rústicos naturales protegidos con barniz ecológico mate de base acuosa. Patas de horquilla de hierro industrial.",
    dimensions: "110 cm x 60 cm x 45 cm",
    material: "Roble Recuperado y Hierro",
    moq: 5,
    images: [DEFAULT_PRODUCT_IMAGES.table],
    tags: ["Madera Real", "Industrial", "Ecológico", "Duradero"],
    colors: ["Roble Natural", "Roble Ahumado"],
    createdAt: 1700000004000
  },
  {
    id: "prod-3",
    name: "Macetero Geométrico Cerámico",
    sku: "JARD-POT12",
    price: 18,
    currency: "USD",
    category: "Decoración y Jardín",
    description: "Maceta de cerámica esmaltada de alta cocción con base de madera de bambú natural. Diseño contemporáneo y minimalista con detalles en relieve hexagonal y orificio de drenaje inteligente.",
    dimensions: "Diámetro 18 cm, Alto 20 cm",
    material: "Cerámica y Madera de Bambú",
    moq: 50,
    images: [DEFAULT_PRODUCT_IMAGES.pot],
    tags: ["Minimalista", "Geométrico", "Elegante", "Premium"],
    colors: ["Blanco Mate", "Gris Arena", "Verde Oliva"],
    createdAt: 1700000003000
  },
  {
    id: "prod-2",
    name: "Lámpara de Techo de Mimbre",
    sku: "ILUM-LMP05",
    price: 45.5,
    currency: "USD",
    category: "Iluminación",
    description: "Hermosa lámpara de techo tejida de fibra de ratán / mimbre 100% natural sostenible. Proporciona una luz ambiental cálida con sombras orgánicas proyectadas en las paredes. Apto para bombillas LED E27.",
    dimensions: "Diámetro 40 cm, Alto 30 cm",
    material: "Mimbre y Cable Textil",
    moq: 25,
    images: [DEFAULT_PRODUCT_IMAGES.lamp],
    tags: ["Sostenible", "Naturaleza", "Tejido", "Boho"],
    colors: ["Marrón Natural", "Negro Mate"],
    createdAt: 1700000002000
  },
  {
    id: "prod-1",
    name: "Silla Acapulco Clásica",
    sku: "MUEB-CHR01",
    price: 89.99,
    currency: "USD",
    category: "Muebles de Exterior",
    description: "La icónica silla mexicana tejida a mano con hilos de PVC flexible de alta calidad y marco de acero con recubrimiento de polvo negro. Resistente a rayos UV, ideal para jardín, balcón o espacios interiores retro.",
    dimensions: "75 cm x 85 cm x 90 cm",
    material: "PVC y Acero",
    moq: 10,
    images: [DEFAULT_PRODUCT_IMAGES.chair],
    tags: ["Icónico", "Tejido", "Retro", "Exterior"],
    colors: ["Azul Turquesa", "Amarillo", "Negro", "Coral"],
    createdAt: 1700000001000
  }
];

export const DEFAULT_MENU_OPTIONS: MenuOptionItem[] = [
  {
    id: "favorites",
    label: "Productos Favoritos",
    iconName: "Heart",
    color: "neutral",
    visible: true
  },
  {
    id: "share",
    label: "Compartir catálogo",
    iconName: "Share2",
    color: "neutral",
    visible: true
  },
  {
    id: "whatsapp",
    label: "Contactar por WhatsApp",
    iconName: "Phone",
    color: "#10b981",
    visible: true,
    content: "Hola, me interesa ver más detalles de tu catálogo."
  },
  {
    id: "company",
    label: "Información de la empresa",
    iconName: "Building",
    color: "#f59e0b",
    visible: true
  },
  {
    id: "about",
    label: "Información del Catálogo",
    iconName: "Info",
    color: "#6366f1",
    visible: true
  },
  {
    id: "how_it_works",
    label: "¿Cómo funciona?",
    iconName: "HelpCircle",
    color: "#8b5cf6",
    visible: true,
    steps: [
      { title: "Explora sin compromiso", desc: "Este es un catálogo 100% de exhibición." },
      { title: "Contacta si te gusta", desc: "¿Viste algo que te encantó? Puedes contactarnos y pedir más detalles." },
      { title: "Encuentra lo que buscas", desc: "Usa el buscador por nombre, categoría o material para ir directo al grano." },
      { title: "Guarda tus favoritos", desc: "Haz clic en el corazón ❤️ para marcar tus piezas preferidas y encontrarlas fácilmente después." },
      { title: "Comparte con quien quieras", desc: "¿Tienes un amigo al que le encantaría esto? Compártelo directamente por WhatsApp con un solo toque." }
    ]
  }
];

export const DEFAULT_CUSTOM_MESSAGES: CustomMessages = {
  shareCatalog: "¡Hola! Te invito a explorar nuestro catálogo digital interactivo *{nombre_catalogo}*:\n\n🌐 *Ver Catálogo:* {url}",
  shareProduct: "¡Hola! Mira este producto de nuestro catálogo:\n\n🖼️ *Foto:* {imagen}\n📦 *Producto:* {nombre}\n🏷️ *Categoría:* {categoria}\n\n🌐 *Catálogo:* {url}",
  consultProduct: "Hola, estoy interesado en consultar sobre el siguiente producto de su catálogo:\n\n*Producto:* {nombre}\n*Categoría:* {categoria}\n{precio}\n\n🌐 *Catálogo:* {url}\n\n¿Podría brindarme más detalles?",
  contactWhatsapp: "Hola, me interesa ver más detalles de tu catálogo."
};

export const DEFAULT_PROJECTS: CatalogProject[] = [
  {
    id: "proj-1",
    name: "Deja tu Huella",
    subtitle: "Diseño natural, moderno y regalos que marcan",
    createdAt: Date.now() - 3 * 24 * 3600 * 1000,
    description: "Catálogo de exhibición de artículos variados en madera y corte láser. Fotos reales. Pregunta sin compromiso. El detalle perfecto, natural y moderno.\n\nHay regalos que marcan para siempre. Deja tu Huella.",
    products: INITIAL_PRODUCTS,
    categories: ["TODOS", "Muebles de Exterior", "Muebles de Interior", "Iluminación", "Decoración y Jardín", "Telas y Textiles"],
    tags: ["Icónico", "Tejido", "Retro", "Exterior", "Sostenible", "Naturaleza", "Boho", "Minimalista", "Geométrico", "Elegante", "Premium", "Madera Real", "Industrial", "Ecológico", "Duradero", "Suave", "Orgánico", "Textiles", "Boho-chic"],
    contact: {
      name: "Sofía Valenzuela",
      email: "export@artesaniasglobales.com",
      phone: "+52 55 1234 5678",
      company: "Artesanías Globales S.A.",
      address: "Paseo de la Reforma 450, Ciudad de México, México",
      website: "www.artesaniasglobales.com"
    },
    design: {
      primaryColor: "#8c6d58",
      secondaryColor: "#2b3a32",
      fontFamily: "serif",
      footerText: "© 2026 Artesanías Globales S.A. | Reservados todos los derechos.",
      layoutGrid: "2x2",
      subtitle: "Diseño natural, moderno y regalos que marcan",
      bannerImage: "",
      bannerPositionY: 50,
      bannerZoom: 100,
      logoImage: "",
      logoPosition: "left"
    },
    favorites: [],
    menuOptions: DEFAULT_MENU_OPTIONS,
    messages: DEFAULT_CUSTOM_MESSAGES,
    activeSeason: 'none',
    seasonMessage: '',
    seasons: DEFAULT_SEASONS.map((s) => ({ ...s }))
  }
];
