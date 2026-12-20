import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'cflc-v1',
  updatedAt: '2026-12-19T12:00:00.000Z',
  theme: {
    primaryColor: '#ebb44b',
    primaryDarkColor: '#d29b32',
    accentColor: '#ebb44b',
    lightGreenColor: '#f5cd79',
    darkSurfaceColor: '#32330f',
    darkCardColor: '#3f4015',
  },
  business: {
    businessName: 'Central Florida Land Clearing LLC',
    shortName: 'Central Florida Land Clearing',
    brandMonogram: 'CF',
    ownerName: 'Mitchell Wolski',
    assistantName: 'Wendy',
    primaryKeyword: {
      en: 'Forestry Mulching & Full Land Clearing',
      es: 'Triturado Forestal y Desmonte Completo',
    },
    cityState: 'Weirsdale, FL 32195',
    serviceArea:
      'Weirsdale, Ocala, The Villages, Belleview, Leesburg, Summerfield, Lady Lake & Marion, Lake & Sumter Counties, FL',
    serviceCities: [
      'Weirsdale, FL',
      'Ocala, FL',
      'The Villages, FL',
      'Belleview, FL',
      'Leesburg, FL',
      'Summerfield, FL',
    ],
    phone: '(352) 910-5549',
    phoneHref: 'tel:+13529105549',
    email: 'cflandclear@gmail.com',
    operatingHours: {
      en: 'Mon–Fri 8:00 AM – 5:00 PM · Sat By Appointment',
      es: 'Lun–Vie 8:00 AM – 5:00 PM · Sáb Con Cita',
    },
    googleRating: 5.0,
    googleReviewCount: 12,
    googleRatingLabel: {
      en: 'Weirsdale & Ocala, FL · Marion, Lake & Sumter Counties',
      es: 'Weirsdale y Ocala, FL · Condados Marion, Lake y Sumter',
    },
    logoUrl: '/assets/aistudio/Central_Florida_Land_Clearing_Logo_46f9338d.png',
    heroImageUrl: 'https://files.leadconnectorhq.com/file/6afb4efb77a01e462231f56f/after-showcase-03.jpg',
    assistantAvatarUrl: '/assets/aistudio/Sarah_ad20b330.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, driveway or pad prep',
        subtitleEs: 'Lote residencial, entrada o plataforma',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre brush clearing & yard opening',
        subtitleEs: 'Desmonte y apertura de lote de 1/2 acre',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre forestry mulching or dirt prep',
        subtitleEs: 'Triturado forestal o limpieza completa de 1 acre',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homestead, horse paddock or fence lines',
        subtitleEs: 'Finca, potrero o líneas de cerca',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: '12% volume discount · Acreage & ranch tracts',
        subtitleEs: '12% descuento · Fincas y terrenos extensos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Tall Weeds',
        labelEs: 'Maleza Ligera y Hierba Alta',
        descriptionEn: 'Overgrown grass, briars, small saplings & fence-line regrowth',
        descriptionEs: 'Pasto crecido, zarzas, brotes pequeños y cercas cubiertas',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Palmetto & Scrub',
        labelEs: 'Palmetto y Matorral Medio',
        descriptionEn: 'Saw palmetto, dense scrub, vines & trees up to 4"–5" trunk',
        descriptionEs: 'Palmetto, matorral espeso, enredaderas y árboles hasta 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber (Up to 8") & Debris',
        labelEs: 'Arboleda Densa (Hasta 8") y Escombros',
        descriptionEn: 'Thick pine & oak understory up to 8" trees, windfall & heavy stumps',
        descriptionEs: 'Pinos y robles de hasta 8", ramas caídas y tocones pesados',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'grading',
        icon: 'shovel',
        price: 650,
        labelEn: 'Full Root Dig-Out & Pad Prep',
        labelEs: 'Extracción de Raíces y Plataforma',
        descriptionEn: 'Dig out roots cleanly to bare dirt for house pads, barns & foundations',
        descriptionEs: 'Limpieza a tierra firme para plataformas de casa, galpones y cimentación',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 450,
        labelEn: 'Stump Grinding & Grapple Cleanup',
        labelEs: 'Destoconado y Limpieza con Pinza',
        descriptionEn: 'Remove or grind stumps flush and haul downed timber with heavy grapple',
        descriptionEs: 'Rebaje o extracción de tocones y recolección de troncos con pinza',
      },
      {
        id: 'driveway',
        icon: 'truck',
        price: 550,
        labelEn: 'Driveway Cut-In & Trail Grading',
        labelEs: 'Apertura de Camino y Entrada',
        descriptionEn: 'Clear, shape & level property entrance lanes with full overhead clearance',
        descriptionEs: 'Apertura, ensanche y nivelación de accesos con altura libre',
      },
      {
        id: 'fence',
        icon: 'wrench',
        price: 400,
        labelEn: 'Perimeter & Fence-Line Clearing',
        labelEs: 'Limpieza de Perímetro y Cercas',
        descriptionEn: 'Open clean 12–15 ft corridors along boundary lines and pasture fencing',
        descriptionEs: 'Franja limpia de 12–15 pies junto a linderos y cercas de finca',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'High-Powered Forestry Mulching & Full Land Clearing · Weirsdale & Ocala, FL',
        es: 'Triturado Forestal de Alta Potencia y Desmonte · Weirsdale y Ocala, FL',
      },
      licensedLabel: {
        en: 'Licensed & Insured · Marion, Lake & Sumter Counties',
        es: 'Licenciado y Asegurado · Condados Marion, Lake y Sumter',
      },
      spanishBadge: {
        en: 'Residential & Commercial',
        es: 'Residencial y Comercial',
      },
      subheadline: {
        en: 'High-powered forestry mulching, full root-to-dirt lot clearing, grapple storm cleanup, and site preparation across Weirsdale, Ocala, The Villages, and Central Florida. Fast turnaround with commercial John Deere & Fecon equipment.',
        es: 'Triturado forestal de alta potencia, limpieza total de lotes, recolección con pinza y preparación de terrenos en Weirsdale, Ocala, The Villages y Florida Central con maquinaria John Deere y Fecon.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Central Florida Land Clearing',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Área de Servicio',
      },
      formTitle: {
        en: 'Request Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      formSubtitle: {
        en: 'Share your property location in Marion, Lake, or Sumter County and we will follow up fast with availability & pricing.',
        es: 'Indícanos dónde está tu terreno en Marion, Lake o Sumter County y te contactaremos rápido con fechas y precio.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Instant Budgeting',
        es: 'Presupuesto Instantáneo Transparente',
      },
      title: {
        en: 'Central Florida Land Clearing & Mulching Estimator',
        es: 'Calculadora de Desmonte y Triturado Forestal',
      },
      subtitle: {
        en: 'Estimate residential building lots, overgrown acreage, pasture reclamation, fence lines, or driveway cut-ins in seconds.',
        es: 'Calcula lotes residenciales, acres cubiertos de maleza, potreros, líneas de cerca o caminos de acceso en segundos.',
      },
      bulkDiscountBadge: {
        en: '5+ Acres Volume Discount',
        es: 'Descuento por Volumen 5+ Acres',
      },
      disclaimer: {
        en: 'Final pricing depends on buried wire/debris, root dig-out vs. mulching scope, terrain access, and timber density verified during your free on-site walkthrough.',
        es: 'El precio final depende de alambres enterrados, limpieza a tierra vs. triturado, acceso y densidad verificada en la visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Estimate',
        es: 'Fija Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Save this range and have Mitchell Wolski & the Central Florida Land Clearing crew confirm your site walk.',
        es: 'Guarda este rango para que nuestro equipo confirme tu recorrido gratuito en el terreno.',
      },
    },
    calendar: {
      kicker: {
        en: 'On-Site Walkthroughs',
        es: 'Inspecciones en Terreno',
      },
      title: {
        en: 'Schedule Your Free Property Evaluation',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Choose a convenient window Monday–Friday (Saturday by appointment) and we will walk your lot before mobilizing.',
        es: 'Elige un horario de lunes a viernes (sábado con cita previa) para evaluar tu propiedad sin compromiso.',
      },
    },
    services: {
      kicker: {
        en: 'Equipment & Field Capabilities',
        es: 'Servicios y Maquinaria Pesada',
      },
      title: {
        en: 'Forestry Mulching, Lot Clearing & Grapple Work',
        es: 'Triturado Forestal, Limpieza de Lotes y Pinza',
      },
      subtitle: {
        en: 'Running commercial John Deere 331G track loaders, Fecon forestry mulching heads, and heavy grapples to reclaim overgrown Central Florida land cleanly with zero burn piles.',
        es: 'Operamos cargadores John Deere 331G, cabezales forestales Fecon y pinzas hidráulicas para recuperar terrenos en Florida Central sin quemas.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Marion, Lake & Sumter Fieldwork',
        es: 'Trabajos en Florida Central',
      },
      title: {
        en: 'Recent Central Florida Clearing Projects',
        es: 'Proyectos Recientes de Central Florida Land Clearing',
      },
      subtitle: {
        en: 'Real cleared building lots, Fecon forestry mulching tracts, grapple cleanup jobs, and open pasture lines across Weirsdale, Ocala & The Villages.',
        es: 'Lotes listos para construir, triturado Fecon, limpieza con pinza y recuperación de potreros en Weirsdale, Ocala y The Villages.',
      },
    },
    reviews: {
      kicker: {
        en: 'Client Feedback',
        es: 'Opiniones de Clientes',
      },
      title: {
        en: 'Client Feedback',
        es: 'Opiniones de Clientes',
      },
      subtitle: {
        en: 'Trusted across Weirsdale, Ocala, The Villages & Central Florida.',
        es: 'Confianza local en Weirsdale, Ocala, The Villages y Florida Central.',
      },
      leaveReviewNote: {
        en: 'Fast response, clean results, and honest Central Florida pricing.',
        es: 'Respuesta rápida, resultados limpios y precios honestos.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing & Forestry Mulching FAQ',
        es: 'Preguntas Frecuentes Sobre Desmonte y Triturado',
      },
      subtitle: {
        en: 'Answers about forestry mulching vs. full root clearing, tree size capacity, pricing, and service coverage across Marion, Lake & Sumter Counties.',
        es: 'Respuestas sobre triturado forestal vs. limpieza a tierra firme, capacidad de árboles, precios y cobertura en Marion, Lake y Sumter.',
      },
    },
    footer: {
      tagline: {
        en: 'Central Florida Land Clearing LLC — High-powered forestry mulching, full lot clearing, grapple cleanup & site prep based in Weirsdale, FL.',
        es: 'Central Florida Land Clearing LLC — Triturado forestal, desmonte completo de lotes, limpieza con pinza y preparación de terrenos desde Weirsdale, FL.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Wendy with Central Florida Land Clearing (Weirsdale & Ocala, FL). Ask me about forestry mulching, full lot clearing pricing, or book a free on-site estimate!",
      welcomeEs:
        '¡Hola! Soy Wendy de Central Florida Land Clearing (Weirsdale y Ocala, FL). Pregúntame por precios de triturado forestal, limpieza de lotes o agenda tu visita gratis.',
      extraInstructions:
        'You are Wendy, the friendly bilingual virtual assistant for Central Florida Land Clearing LLC, led by Mitchell Wolski. Location: 15509 SE 160th Ave, Weirsdale, FL 32195 (serving Marion, Lake & Sumter Counties). Phone: (352) 910-5549. Email: cflandclear@gmail.com. Hours: Mon–Fri 8:00 AM – 5:00 PM; Sat By Appointment; Sun Closed. Service Area: Weirsdale, Ocala, The Villages, Belleview, Leesburg, Summerfield, Lady Lake, Ocklawaha, Silver Springs, Marion County, Lake County & Sumter County, FL. Services: High-Powered Forestry Mulching (trees up to 8", saw palmetto & brush turned into mulch with no burn piles or haul-off), Full Land & Lot Clearing (roots dug out to clean dirt for house pads), Overgrown Lot & Pasture Reclamation, Grapple Work & Storm Debris Removal, Driveway & Trail Cut-Ins, Fence-Line Clearing. Equipment: John Deere 331G compact track loaders, Fecon forestry mulching heads, heavy grapples. Minimum mobilization is $1,100; 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount ($1,450–$3,100/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of sending one long block of text.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'High-Powered Forestry Mulching',
      titleEs: 'Triturado Forestal de Alta Potencia',
      summaryEn:
        'High-flow Fecon mulching heads grind thick saw palmetto, brush, invasive pepper, and trees up to 8" directly into protective organic mulch—zero hauling or burn piles.',
      summaryEs:
        'Cabezales forestales Fecon que trituran palma enana, matorral y árboles de hasta 8" en cobertura orgánica natural sin quemas ni acarreo.',
      highlightsEn: [
        'Handles trees up to 8" diameter cleanly',
        'Leaves park-like finish & prevents soil erosion',
        'Selectively preserves mature Florida live oaks',
      ],
      highlightsEs: [
        'Tritura árboles de hasta 8" de diámetro',
        'Acabado limpio tipo parque sin erosión',
        'Preserva robles maduros marcados',
      ],
    },
    {
      id: 'land-clearing',
      number: '02',
      icon: 'shovel',
      titleEn: 'Full Land & Lot Clearing',
      titleEs: 'Limpieza Total de Lotes y Terrenos',
      summaryEn:
        'Complete clearing where roots and stumps are dug out to leave clean dirt ready for new home construction, pole barns, septic drainfields, and building pads.',
      summaryEs:
        'Desmonte completo extrayendo raíces y tocones para dejar tierra firme lista para casas nuevas, galpones y plataformas de construcción.',
      highlightsEn: [
        'Roots grubbed cleanly to bare buildable dirt',
        'Residential building lots & custom homesteads',
        'Ready for grading, slab & utility prep',
      ],
      highlightsEs: [
        'Extracción completa de raíces hasta tierra firme',
        'Lotes residenciales y parcelas para construir',
        'Listo para nivelación, losa y servicios',
      ],
    },
    {
      id: 'lot-reclamation',
      number: '03',
      icon: 'wheat',
      titleEn: 'Overgrown Lot & Pasture Reclamation',
      titleEs: 'Recuperación de Lotes y Potreros',
      summaryEn:
        'Turn dense, neglected acreage and choked horse pastures back into open, mowable, usable property fast across Marion, Lake & Sumter Counties.',
      summaryEs:
        'Transformamos terrenos abandonados y potreros invadidos de maleza en espacios abiertos y listos para mantener en Marion, Lake y Sumter.',
      highlightsEn: [
        'Instant property value & visibility boost',
        'Reclaims choked pasture & hunting lanes',
        '12% bulk discount on 5+ acre tracts',
      ],
      highlightsEs: [
        'Aumenta el valor y visibilidad del terreno',
        'Recupera potreros y brechas rurales',
        '12% de descuento en fincas de 5+ acres',
      ],
    },
    {
      id: 'grapple-storm',
      number: '04',
      icon: 'cloud-lightning',
      titleEn: 'Grapple Work, Stump & Storm Cleanup',
      titleEs: 'Pinza Hidráulica, Tocones y Tormentas',
      summaryEn:
        'Heavy grapple loaders clear downed oaks, hurricane debris, brush piles, and root balls quickly and safely without tearing up surrounding turf.',
      summaryEs:
        'Cargadores con pinza pesada retiran árboles caídos, escombros de tormentas, montones de ramas y tocones con rapidez y seguridad.',
      highlightsEn: [
        'Heavy-duty hydraulic grapple handling',
        'Fast post-storm driveway & yard reopening',
        'Safe debris stacking or haul-off prep',
      ],
      highlightsEs: [
        'Pinza hidráulica de uso rudo',
        'Despeje rápido tras tormentas y vientos',
        'Apilado limpio o preparación para retiro',
      ],
    },
    {
      id: 'driveways-trails',
      number: '05',
      icon: 'layers',
      titleEn: 'Driveway Cut-Ins & Access Trails',
      titleEs: 'Apertura de Entradas y Caminos',
      summaryEn:
        'Cut clean access lanes, ranch roads, ATV trails, and building-site driveways through thick timber with overhead canopy clearance for trucks and equipment.',
      summaryEs:
        'Abrimos caminos de acceso, entradas para obra, brechas de finca y senderos con altura libre para camiones y maquinaria.',
      highlightsEn: [
        'Surveyor & utility access corridors',
        'Smooth entrance grades for heavy deliveries',
        'Clean edges along wooded acreage',
      ],
      highlightsEs: [
        'Corredores para topografía y contratistas',
        'Accesos firmes para entregas de obra',
        'Orillas limpias y definidas',
      ],
    },
    {
      id: 'fence-perimeter',
      number: '06',
      icon: 'shield',
      titleEn: 'Fence-Line & Boundary Clearing',
      titleEs: 'Limpieza de Perímetros y Cercas',
      summaryEn:
        'Open crisp 12–15 ft perimeters around acreage boundaries and pasture fences so installers and surveyors can work without obstruction.',
      summaryEs:
        'Abrimos franjas limpias de 12–15 pies alrededor de linderos y cercas para facilitar instalación de cercado y levantamientos.',
      highlightsEn: [
        'Fence-contractor ready boundary strips',
        'Removes vines & overhanging limbs on wire',
        'Ideal for horse farms & rural parcels',
      ],
      highlightsEs: [
        'Franja lista para instalar cerca nueva',
        'Elimina enredaderas y ramas sobre alambre',
        'Ideal para ranchos y propiedades rurales',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'cflc-showcase-03',
      url: 'https://files.leadconnectorhq.com/file/6afb4efb77a01e462231f56f/after-showcase-03.jpg',
      titleEn: 'John Deere 331G & Fecon Forestry Mulching',
      titleEs: 'Triturado Forestal con John Deere 331G y Fecon',
      locationEn: 'Weirsdale, FL',
      locationEs: 'Weirsdale, FL',
      captionEn:
        'Commercial John Deere 331G track loader fitted with a high-flow Fecon mulching head turning thick brush into clean open acreage.',
      captionEs:
        'Cargador John Deere 331G equipado con cabezal Fecon transformando matorral espeso en terreno abierto y limpio.',
    },
    {
      id: 'cflc-fecon-head',
      url: 'https://files.leadconnectorhq.com/file/6afb4e41fdf6b54fd7755da7/2024-03-13-fecon-head-closeup.jpg',
      titleEn: 'Saw Palmetto & Understory Mulching',
      titleEs: 'Triturado de Palma Enana y Maleza',
      locationEn: 'Ocala, FL',
      locationEs: 'Ocala, FL',
      captionEn:
        'High-torque Fecon drum mulcher chewing through dense Central Florida saw palmetto and scrub in a single pass.',
      captionEs:
        'Trituradora Fecon de alto torque despejando palma enana y matorral denso de Florida Central en una sola pasada.',
    },
    {
      id: 'cflc-showcase-05',
      url: 'https://files.leadconnectorhq.com/file/6afb50eda30b968e3fcf5f70/after-showcase-05.jpg',
      titleEn: 'Grapple Cleanup & Oak Canopy Preservation',
      titleEs: 'Limpieza con Pinza Bajo Robles Maduros',
      locationEn: 'The Villages, FL',
      locationEs: 'The Villages, FL',
      captionEn:
        'Precision grapple loader work clearing fallen timber and brush cleanly beneath mature mossy live oaks without disturbing shade trees.',
      captionEs:
        'Limpieza precisa con pinza retirando troncos y maleza bajo robles maduros sin dañar los árboles de sombra.',
    },
    {
      id: 'cflc-showcase-02',
      url: 'https://files.leadconnectorhq.com/file/6afb4a3bfdf6b54fd774c37c/after-showcase-02.jpg',
      titleEn: 'Pine Stand Underbrush Clearing',
      titleEs: 'Desmonte en Terreno de Pinos',
      locationEn: 'Belleview, FL',
      locationEs: 'Belleview, FL',
      captionEn:
        'Opening dense pine understory and overgrown brush for improved visibility, fire safety, and usable yard space.',
      captionEs:
        'Apertura de maleza bajo arboleda de pinos para mejorar visibilidad, seguridad contra incendios y espacio aprovechable.',
    },
    {
      id: 'cflc-roadside-after',
      url: 'https://files.leadconnectorhq.com/file/6afbb16b7c3b573a62935a93/sent-2026-11-16-after-roadside-lot-wide.jpg',
      titleEn: 'Residential Building Lot Opened',
      titleEs: 'Lote Residencial Listo Para Construir',
      locationEn: 'Leesburg, FL',
      locationEs: 'Leesburg, FL',
      captionEn:
        'Roadside Marion & Lake County residential lot cleared cleanly from tangled scrub to a bright, build-ready homesite.',
      captionEs:
        'Lote residencial frente a calle despejado por completo, listo para construcción y acceso vehicular.',
    },
    {
      id: 'cflc-showcase-01',
      url: 'https://files.leadconnectorhq.com/file/6afb4997fdf6b54fd774adc1/after-showcase-01.jpg',
      titleEn: 'Utility Corridor & Acreage Reclamation',
      titleEs: 'Recuperación de Parcela y Frente de Calle',
      locationEn: 'Summerfield, FL',
      locationEs: 'Summerfield, FL',
      captionEn:
        'Heavy brush, saplings, and roadside overgrowth mulched smoothly flush to grade along a rural residential parcel.',
      captionEs:
        'Maleza densa y brotes triturados al ras del terreno a lo largo del frente de una propiedad rural.',
    },
  ],
  reviews: [],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas do you serve around Weirsdale and Ocala, FL?',
      questionEs: '¿Qué zonas cubren alrededor de Weirsdale y Ocala, FL?',
      answerEn:
        'We are based in Weirsdale, FL (15509 SE 160th Ave, 32195) and serve homeowners, builders, and landowners across Marion, Lake, and Sumter Counties—including Ocala, The Villages, Belleview, Leesburg, Summerfield, Lady Lake, and Ocklawaha.',
      answerEs:
        'Nuestra base está en Weirsdale, FL (15509 SE 160th Ave, 32195) y atendemos propietarios y constructores en los condados de Marion, Lake y Sumter, incluyendo Ocala, The Villages, Belleview, Leesburg, Summerfield, Lady Lake y Ocklawaha.',
    },
    {
      id: 'faq-mulch-vs-clear',
      questionEn: 'What is the difference between forestry mulching and full land clearing?',
      questionEs: '¿Cuál es la diferencia entre triturado forestal y desmonte completo?',
      answerEn:
        'Forestry mulching grinds trees up to 8", palmettos, and brush right into a natural mulch layer with zero burn piles or haul-off fees—ideal for reclaiming acreage while keeping mature shade oaks. Full land clearing digs out roots and stumps down to clean dirt so lots are ready for house pads or slabs.',
      answerEs:
        'El triturado forestal convierte árboles de hasta 8", palmas y maleza en cobertura orgánica sin quemas ni acarreo, protegiendo robles maduros. La limpieza completa extrae raíces y tocones dejando tierra firme lista para construir casas o plataformas.',
    },
    {
      id: 'faq-tree-size',
      questionEn: 'What equipment do you run and how big of a tree can you mulch?',
      questionEs: '¿Qué maquinaria utilizan y qué grosor de árboles pueden triturar?',
      answerEn:
        'We run commercial John Deere 331G compact track loaders paired with high-flow Fecon forestry mulcher heads and heavy hydraulic grapples. Our mulchers process brush, palmetto, and trees up to 8 inches in diameter, while larger felled trunks can be stacked or removed by grapple.',
      answerEs:
        'Operamos cargadores John Deere 331G con cabezales forestales Fecon de alto flujo y pinzas hidráulicas. Trituramos matorral, palma enana y árboles de hasta 8 pulgadas de diámetro, y manejamos troncos mayores con pinza.',
    },
    {
      id: 'faq-scheduling',
      questionEn: 'How do I get an exact price or schedule a free walkthrough?',
      questionEs: '¿Cómo obtengo un precio exacto o agendo una visita gratuita?',
      answerEn:
        'Use our instant Lot Estimator above for a ballpark range, then pick a convenient walkthrough window on the live calendar, chat with Wendy our virtual assistant, or call (352) 910-5549 directly.',
      answerEs:
        'Usa la calculadora de arriba para obtener un rango estimado, luego elige fecha en el calendario en vivo, chatea con Wendy nuestra asistente virtual o llámanos directo al (352) 910-5549.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  // Build sorted calibration anchor points from fixed-tier lot sizes + 5-acre boundary
  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
