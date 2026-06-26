import { Product, NavItemConfig } from '../types';

export const NAV_CONFIG: NavItemConfig[] = [
  {
    category: 'MOTOS',
    dropdown: [
      { label: 'SUPERBIKE 1000CC', subCategoryKey: 'SUPERBIKE 1000CC' },
      { label: 'SUPERSPORT', subCategoryKey: 'SUPERSPORT' },
      { label: 'TRACK HYPERSPORT', subCategoryKey: 'TRACK HYPERSPORT' },
      { label: 'NAKED & STREET', subCategoryKey: 'NAKED & STREET' },
    ]
  },
  {
    category: 'REPUESTOS',
    dropdown: [
      { label: 'SUSPENSIÓN RACING', subCategoryKey: 'SUSPENSIÓN RACING' },
      { label: 'FRENOS ALTA PERFORMANCE', subCategoryKey: 'FRENOS ALTA PERFORMANCE' },
      { label: 'KITS DE TRANSMISIÓN', subCategoryKey: 'KITS DE TRANSMISIÓN' },
    ]
  },
  {
    category: 'ACCESORIOS',
    dropdown: [
      { label: 'ESCAPES RACING', subCategoryKey: 'ESCAPES RACING' },
      { label: 'HERRAMIENTAS DE PISTA', subCategoryKey: 'HERRAMIENTAS DE PISTA' },
      { label: 'PROTECTION & SLIDERS', subCategoryKey: 'PROTECTION & SLIDERS' },
    ]
  },
  {
    category: 'CASCOS',
    dropdown: [
      { label: 'ABIERTOS', subCategoryKey: 'ABIERTOS' },
      { label: 'MODULARES', subCategoryKey: 'MODULARES' },
      { label: 'MX', subCategoryKey: 'MX' },
      { label: 'INTEGRALES', subCategoryKey: 'INTEGRALES' },
      { label: 'VISORES', subCategoryKey: 'VISORES' },
    ]
  },
  {
    category: 'INDUMENTARIA',
    dropdown: [
      { label: 'CAMPERAS & JACKETS', subCategoryKey: 'CAMPERAS & JACKETS' },
      { label: 'BOTAS RACING', subCategoryKey: 'BOTAS RACING' },
      { label: 'GUANTES & PROTECCIONES', subCategoryKey: 'GUANTES & PROTECCIONES' },
    ]
  },
  {
    category: 'PRODUCTOS DE FUERZA',
    dropdown: [
      { label: 'GENERADORES ELÉCTRICOS', subCategoryKey: 'GENERADORES ELÉCTRICOS' },
      { label: 'MOTOBOMBAS', subCategoryKey: 'MOTOBOMBAS' },
      { label: 'MOTORES ESTACIONARIOS', subCategoryKey: 'MOTORES ESTACIONARIOS' },
    ]
  },
  {
    category: 'KIDS',
    dropdown: [
      { label: 'MOTOS INFANTILES', subCategoryKey: 'MOTOS INFANTILES' },
      { label: 'CASCOS KIDS', subCategoryKey: 'CASCOS KIDS' },
    ]
  },
  {
    category: 'MÁS',
    dropdown: [
      { label: 'LUBRICANTES PRO', subCategoryKey: 'LUBRICANTES PRO' },
      { label: 'MERCHANDISING OFICIAL', subCategoryKey: 'MERCHANDISING OFICIAL' },
    ]
  }
];

export const CATALOG_PRODUCTS: Product[] = [
  // Novedades principales del mockup
  {
    id: 'shoei-gt-air-2',
    name: 'Helmet GT-Air II Matt',
    brand: 'SHOEI',
    subCategory: 'INTEGRALES',
    price: 85400,
    formattedPrice: '$85.400',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
    category: 'CASCOS',
    isNew: true,
    isFeatured: true,
    specs: {
      material: 'FIBRA DE VIDRIO AIM (Advanced Integrated Matrix)',
      certification: 'ECE 22.06 / SNELL',
      weight: '1450g ± 50g'
    },
    description: 'Casco integral de alta gama con aerodinámica probada en túnel de viento, visor solar integrado QSV-2 y ventilación extrema para alta velocidad.'
  },
  {
    id: 'alpinestars-smx-6',
    name: 'SMX-6 v2 Racing Boots',
    brand: 'ALPINESTARS',
    subCategory: 'BOTAS RACING',
    price: 52900,
    formattedPrice: '$52.900',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    category: 'INDUMENTARIA',
    isNew: true,
    isFeatured: true,
    specs: {
      material: 'Microfibra técnica de alta resistencia',
      certification: 'CE EN 13634:2017'
    },
    description: 'Botas de competición con protección biomecánica de tobillo, deslizadores de TPU reemplazables y máxima sensibilidad en palanca de cambios.'
  },
  {
    id: 'dainese-super-speed',
    name: 'Super Speed 3 Jacket',
    brand: 'DAINESE',
    subCategory: 'CAMPERAS & JACKETS',
    price: 112200,
    formattedPrice: '$112.200',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
    category: 'INDUMENTARIA',
    isNew: true,
    isFeatured: true,
    specs: {
      material: 'Cuero D-Skin 2.0 y tejido S1 bielástico',
      certification: 'PrEN 17092 Clase AA'
    },
    description: 'Campera deportiva de cuero perforado con placas de aluminio en los hombros, joroba aerodinámica e inserciones Microelastic 2.0.'
  },
  
  // Motos de alta cilindrada
  {
    id: 'malanca-v4-sp2',
    name: 'Panigale V4 R Edición Calchín',
    brand: 'DUCATI / MALANCA',
    subCategory: 'SUPERBIKE 1000CC',
    price: 42500000,
    formattedPrice: '$42.500.000',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=1200',
    category: 'MOTOS',
    isNew: true,
    specs: {
      engine: 'Desmosedici Stradale 998 cc V4',
      power: '240.5 CV @ 15,500 rpm (con escape racing)',
      weight: '167 kg en seco'
    },
    description: 'La máxima expresión técnica en pista homologada para calle. Alerones de fibra de carbono derivados de MotoGP y suspensión Öhlins electrónica.'
  },
  {
    id: 'bmw-s1000rr-m',
    name: 'S 1000 RR M Carbon Package',
    brand: 'BMW MOTORRAD',
    subCategory: 'SUPERSPORT',
    price: 38900000,
    formattedPrice: '$38.900.000',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=1200',
    category: 'MOTOS',
    specs: {
      engine: '4 cilindros en línea ShiftCam 999 cc',
      power: '210 CV @ 13,750 rpm',
      weight: '193 kg en orden de marcha'
    },
    description: 'Precisión alemana pura. Paquete aerodinámico M con aletas de carbono, llantas de fibra de carbono y modos de conducción Pro configurables.'
  },
  {
    id: 'yamaha-r1m-2024',
    name: 'YZF-R1M GP Factory Edition',
    brand: 'YAMAHA',
    subCategory: 'TRACK HYPERSPORT',
    price: 36500000,
    formattedPrice: '$36.500.000',
    image: 'https://images.unsplash.com/photo-1588756681780-877134371bf9?auto=format&fit=crop&q=80&w=1200',
    category: 'MOTOS',
    specs: {
      engine: 'Crossplane 4 cilindros 998 cc',
      power: '200 CV @ 13,500 rpm',
      weight: '202 kg en orden de marcha'
    },
    description: 'Equipada con suspensión electrónica Öhlins Racing (ERS), carenado de carbono estilo M1 y telemetría integrada CCU con GPS.'
  },
  {
    id: 'kawasaki-zh2',
    name: 'Z H2 Supercharged Naked',
    brand: 'KAWASAKI',
    subCategory: 'NAKED & STREET',
    price: 33200000,
    formattedPrice: '$33.200.000',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=1200',
    category: 'MOTOS',
    specs: {
      engine: '998 cc 4 cilindros sobrealimentado',
      power: '200 CV @ 11,000 rpm'
    },
    description: 'La naked más brutal jamás creada con compresor volumétrico supercargado y chasis reticular verde competición.'
  },

  // Más Cascos (Abiertos, Modulares, MX, Visores)
  {
    id: 'ls2-valiant-2',
    name: 'LS2 Valiant II Modular Negro',
    brand: 'LS2',
    subCategory: 'MODULARES',
    price: 45000,
    formattedPrice: '$45.000',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=800',
    category: 'CASCOS',
    specs: { material: 'KPA (Kinetic Polymer Alloy)', certification: 'Doble Homologación P/J ECE 22.05' },
    description: 'Mentonera abatible 180 grados reales detrás del casco. Ideal para uso urbano e interurbano con máximo confort en ruta.'
  },
  {
    id: 'fox-v3-rs',
    name: 'Fox V3 RS Motocross Race',
    brand: 'FOX RACING',
    subCategory: 'MX',
    price: 68000,
    formattedPrice: '$68.000',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
    category: 'CASCOS',
    isNew: true,
    specs: { material: 'Fibra de carbono multidireccional', certification: 'MIPS Rotacional / ECE 22.06' },
    description: 'Casco de enduro y motocross extrema ligereza con sistema de protección contra impactos rotacionales MIPS y visor magnético MVRS.'
  },
  {
    id: 'bell-custom-500',
    name: 'Bell Custom 500 Carbon Vintage',
    brand: 'BELL HELMETS',
    subCategory: 'ABIERTOS',
    price: 39000,
    formattedPrice: '$39.000',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
    category: 'CASCOS',
    description: 'Estética retro café racer combinada con calota externa construida íntegramente en compuesto de carbono ultraligero.'
  },
  {
    id: 'shoei-cwr-f2-visor',
    name: 'Visor Fotocromático Transitions CWR-F2',
    brand: 'SHOEI',
    subCategory: 'VISORES',
    price: 28500,
    formattedPrice: '$28.500',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
    category: 'CASCOS',
    description: 'Se adapta automáticamente a la luz solar oscureciéndose en segundos bajo el sol y volviéndose completamente transparente de noche.'
  },
  {
    id: 'agv-pista-gp-rr',
    name: 'AGV Pista GP RR Carbon Oro',
    brand: 'AGV',
    subCategory: 'INTEGRALES',
    price: 185000,
    formattedPrice: '$185.000',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=800',
    category: 'CASCOS',
    specs: {
      material: '100% Fibra de Carbono',
      certification: 'FIM Racing / ECE 22.06'
    },
    description: 'Exactamente el mismo casco utilizado por los pilotos profesionales en MotoGP. Visor óptico clase 1 con 5 mm de grosor y spoiler PRO extraíble.'
  },

  // Repuestos y Accesorios
  {
    id: 'ohlins-ttx-gp',
    name: 'Amortiguador Öhlins TTX GP Trasero',
    brand: 'ÖHLINS',
    subCategory: 'SUSPENSIÓN RACING',
    price: 2450000,
    formattedPrice: '$2.450.000',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
    category: 'REPUESTOS',
    specs: { material: 'Aluminio anodizado CNC', weight: '2.1 kg' },
    description: 'Tecnología de doble tubo TTX revolucionaria. Ajuste independiente e inmediato de compresión y rebote para máxima tracción en pista.'
  },
  {
    id: 'brembo-stylema',
    name: 'Kit Pinzas Brembo Stylema R',
    brand: 'BREMBO',
    subCategory: 'FRENOS ALTA PERFORMANCE',
    price: 1890000,
    formattedPrice: '$1.890.000',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=800',
    category: 'REPUESTOS',
    description: 'Pinzas monobloque de anclaje radial con pistones ventilados. Diseñadas para disipar calor extremo en frenadas de circuito.'
  },
  {
    id: 'did-chain-kit',
    name: 'Kit Transmisión DID 520 ERV7 Racing',
    brand: 'DID CHAIN',
    subCategory: 'KITS DE TRANSMISIÓN',
    price: 310000,
    formattedPrice: '$310.000',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
    category: 'REPUESTOS',
    description: 'Cadena dorada con retenes X-Ring de bajísima fricción y piñón/corona Ergal aligerado de competición.'
  },
  {
    id: 'akrapovic-titanium',
    name: 'Sistema Completo Akrapovič Evolution',
    brand: 'AKRAPOVIČ',
    subCategory: 'ESCAPES RACING',
    price: 4100000,
    formattedPrice: '$4.100.000',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    category: 'ACCESORIOS',
    isNew: true,
    description: 'Colectores y silenciador fabricados íntegramente en titanio ultraligero. Reduce peso en 6.4 kg y aumenta la potencia lineal en 12.8 CV.'
  },
  {
    id: 'pit-bull-stand',
    name: 'Caballete Monobrazo Pit Bull Pro Trasero',
    brand: 'PIT BULL',
    subCategory: 'HERRAMIENTAS DE PISTA',
    price: 340000,
    formattedPrice: '$340.000',
    image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=800',
    category: 'ACCESORIOS',
    description: 'Construcción en acero tubular soldada con TIG y rodamientos sellados de ultra suavidad para motos con basculante monobrazo.'
  },
  {
    id: 'rg-engine-sliders',
    name: 'Protectores de Motor & Chasis R&G Racing',
    brand: 'R&G',
    subCategory: 'PROTECTION & SLIDERS',
    price: 195000,
    formattedPrice: '$195.000',
    image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=800',
    category: 'ACCESORIOS',
    description: 'Tacos de nylon de alta densidad mecanizados para absorber el impacto y deslizar en caso de caída protegiendo carenados y tapas.'
  },

  // Indumentaria adicional
  {
    id: 'alpinestars-gp-pro-r3',
    name: 'Guantes GP Pro R3 Cuero Canguro',
    brand: 'ALPINESTARS',
    subCategory: 'GUANTES & PROTECCIONES',
    price: 48900,
    formattedPrice: '$48.900',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    category: 'INDUMENTARIA',
    description: 'Guantes puros de circuito con deslizadores DFS en nudillos y palma de cuero de canguro de máxima tactilidad.'
  },

  // Productos de Fuerza
  {
    id: 'honda-eu30i',
    name: 'Generador Inverter Honda EU30i Silencioso',
    brand: 'HONDA POWER',
    subCategory: 'GENERADORES ELÉCTRICOS',
    price: 2150000,
    formattedPrice: '$2.150.000',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
    category: 'PRODUCTOS DE FUERZA',
    isNew: true,
    specs: { power: '3000 Watts Máximo', weight: '35 kg' },
    description: 'Energía estabilizada perfecta para talleres de competición, autocaravanas y carpas de boxes con autonomía de hasta 20 horas.'
  },
  {
    id: 'honda-wl20xh',
    name: 'Motobomba Centrifuga Honda WL20XH 2"',
    brand: 'HONDA POWER',
    subCategory: 'MOTOBOMBAS',
    price: 890000,
    formattedPrice: '$890.000',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
    category: 'PRODUCTOS DE FUERZA',
    description: 'Caudal máximo de 670 litros por minuto con motor GX160 de arranque manual ultra confiable.'
  },
  {
    id: 'honda-gx390',
    name: 'Motor Estacionario Honda GX390 13HP OHV',
    brand: 'HONDA POWER',
    subCategory: 'MOTORES ESTACIONARIOS',
    price: 1120000,
    formattedPrice: '$1.120.000',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
    category: 'PRODUCTOS DE FUERZA',
    description: 'El motor industrial por excelencia para repotenciar equipamiento pesados, karts y maquinaria agrícola.'
  },

  // Kids
  {
    id: 'yamaha-pw50',
    name: 'Yamaha PW50 Minibike Automática',
    brand: 'YAMAHA KIDS',
    subCategory: 'MOTOS INFANTILES',
    price: 3200000,
    formattedPrice: '$3.200.000',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800',
    category: 'KIDS',
    isNew: true,
    description: 'La moto legendaria para que los más chicos den sus primeros pasos en el motocross con limitador de acelerador regulable.'
  },
  {
    id: 'fox-youth-v1',
    name: 'Casco Fox V1 Youth Matte Black',
    brand: 'FOX RACING KIDS',
    subCategory: 'CASCOS KIDS',
    price: 35000,
    formattedPrice: '$35.000',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
    category: 'KIDS',
    description: 'Diseño específico en calota infantil con ventilación optimizada y acolchado desmontable lavable.'
  },

  // Más
  {
    id: 'motul-300v',
    name: 'Aceite Motul 300V Factory Line 10W40 4L',
    brand: 'MOTUL',
    subCategory: 'LUBRICANTES PRO',
    price: 89000,
    formattedPrice: '$89.000',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
    category: 'MÁS',
    description: 'Tecnología Ester Core 100% sintética desarrollada para equipos oficiales de Superbike y MotoGP.'
  },
  {
    id: 'malanca-cap-vip',
    name: 'Gorra Oficial Malanca Racing Club VIP',
    brand: 'MALANCA MOTOS',
    subCategory: 'MERCHANDISING OFICIAL',
    price: 24500,
    formattedPrice: '$24.500',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
    category: 'MÁS',
    description: 'Gorra snapback de edición limitada bordada en relieve con hilos dorados Race Yellow y número de serie único.'
  }
];
