export type VideoCategory = 'testimonios' | 'especialista';

export interface VideoEntry {
  id: string;
  youtubeId: string;
  url: string;
  category: VideoCategory;
  categoryLabel: string;
  orderLabel: string;
  title: string;
  question: string;
  description: string;
  postItTitle: string;
  postItBody: string;
  avatarPose: 'explicando' | 'pensando' | 'senalando-derecha' | 'senalando-izquierda' | 'aprobacion';
}

export interface ExternalResource {
  id: string;
  category: 'canal' | 'drive' | 'prensa' | 'mapa';
  categoryLabel: string;
  title: string;
  description: string;
  url: string;
  actionLabel: string;
}

export interface PostItItem {
  id: string;
  kicker: string;
  title: string;
  body: string;
  highlights?: { label: string; value: string }[];
  pose: 'saludando' | 'explicando' | 'pensando' | 'senalando-derecha' | 'senalando-izquierda' | 'aprobacion';
}

export interface GamePackItem {
  id: string;
  name: string;
  shortName: string;
  essential: boolean;
  points: number;
  weight: number; // 1 to 2 capacity units
  category: 'agua-alimentos' | 'salud' | 'herramientas' | 'documentos' | 'distractor';
  iconKey: string;
  tip: string;
}

export const CHAPTERS = [
  { id: 'inicio', code: '01', label: 'Introducción y huaico 2023' },
  { id: 'jicamarca', code: '02', label: 'Testimonios de Jicamarca' },
  { id: 'mochila', code: '03', label: 'Especialista y mochila' },
  { id: 'juego', code: '04', label: 'Escapa del huaico' },
  { id: 'rutas', code: '05', label: 'Rutas y videoteca' },
] as const;

export const VIDEOS: VideoEntry[] = [
  {
    id: 'testimonio-1',
    youtubeId: 'vG8XIi1gP7k',
    url: 'https://youtu.be/vG8XIi1gP7k?si=us_5qSw1zRbGhIIq',
    category: 'testimonios',
    categoryLabel: 'Testimonios · 2023',
    orderLabel: 'Testimonio 01',
    title: 'La llegada inesperada del lodo y el agua a El Valle',
    question: '¿Cómo vivieron la llegada del huaico de marzo de 2023 en su sector?',
    description:
      'Vecinos de Jicamarca relatan el estruendo desde la quebrada y los minutos críticos en los que el lodo cubrió calles y entradas de viviendas.',
    postItTitle: 'Actuar en los primeros minutos',
    postItBody:
      'Cuando la quebrada se activa, la fuerza del lodo y las piedras bloquea accesos rápidamente. Identificar con anticipación hacia qué parte alta subir evita quedar atrapado.',
    avatarPose: 'pensando',
  },
  {
    id: 'testimonio-2',
    youtubeId: 'lKtNXvdDn3c',
    url: 'https://youtu.be/lKtNXvdDn3c?si=JpnGA0FvK9dDXj7o',
    category: 'testimonios',
    categoryLabel: 'Testimonios · 2023',
    orderLabel: 'Testimonio 02',
    title: 'Vivir sin agua potable y con las viviendas cubiertas de barro',
    question: '¿Qué servicios faltaron primero y cómo afectó a las viviendas del Anexo 22?',
    description:
      'El corte de agua potable, el colapso de accesos y la humedad en muros precarios multiplicaron la vulnerabilidad de niños y adultos mayores.',
    postItTitle: 'La espera después del descenso',
    postItBody:
      'Más allá del impacto inicial, las familias pasaron días limpiando lodo seco sin agua corriente ni atención inmediata, dependiendo de ollas comunes y reservas.',
    avatarPose: 'explicando',
  },
  {
    id: 'testimonio-3',
    youtubeId: '50SsHLiCq-Q',
    url: 'https://youtu.be/50SsHLiCq-Q?si=wMHVTTLJPggRIjUl',
    category: 'testimonios',
    categoryLabel: 'Testimonios · 2023',
    orderLabel: 'Testimonio 03',
    title: 'Organización vecinal mientras llegaba el apoyo externo',
    question: '¿Cómo se organizaron entre vecinos durante las primeras 72 horas?',
    description:
      'Ante la demora de maquinaria y ayuda oficial, la comunidad levantó pircas improvisadas, compartió víveres y priorizó el resguardo de las familias más expuestas.',
    postItTitle: 'Redes vecinales y puntos de encuentro',
    postItBody:
      'Conocer a tus vecinos y acordar puntos de encuentro en zonas elevadas reduce la incertidumbre cuando se cortan la luz y las telecomunicaciones.',
    avatarPose: 'senalando-derecha',
  },
  {
    id: 'testimonio-4',
    youtubeId: 'm4oHbvW3cFI',
    url: 'https://youtu.be/m4oHbvW3cFI?si=13cIsKSHWH3E0GEK',
    category: 'testimonios',
    categoryLabel: 'Testimonios · 2023',
    orderLabel: 'Testimonio 04',
    title: 'Lecciones pendientes frente a próximas temporadas de lluvias',
    question: '¿Qué cambió en la prevención familiar y qué falta reforzar en Jicamarca?',
    description:
      'Pobladores comparten qué medidas empezaron a tomar en casa y advierten que la memoria del 2023 sigue vigente ante los pronósticos de El Niño.',
    postItTitle: 'Prevención antes de que suene la alerta',
    postItBody:
      'Preparar la mochila, proteger documentos y despejar las salidas del hogar convierte la memoria de la emergencia en protección real para la próxima temporada.',
    avatarPose: 'aprobacion',
  },
  {
    id: 'mochila-especialista',
    youtubeId: 'n6GW5NxBOrU',
    url: 'https://youtu.be/n6GW5NxBOrU',
    category: 'especialista',
    categoryLabel: 'Especialista y Mochila',
    orderLabel: 'Guía práctica',
    title: 'Cómo armar tu mochila de emergencia paso a paso',
    question: '¿Qué debe contener la mochila familiar para las primeras 24 a 72 horas?',
    description:
      'Guía audiovisual del equipo con la clasificación de elementos esenciales: botiquín, documentos protegidos, agua, alimentos no perecibles y herramientas de comunicación.',
    postItTitle: 'Mochila + Caja de reserva',
    postItBody:
      'La mochila cubre las primeras 24 horas durante la evacuación; la caja de reserva permanece en un punto seguro para sostener a la familia del segundo al cuarto día.',
    avatarPose: 'senalando-izquierda',
  },
];

export const EXTERNAL_RESOURCES: ExternalResource[] = [
  {
    id: 'youtube-channel',
    category: 'canal',
    categoryLabel: 'Canal de YouTube',
    title: 'Canal de testimonios · Axel Miranda',
    description:
      'Repositorio completo de entrevistas y registros audiovisuales de testimonios vecinales en YouTube.',
    url: 'https://youtube.com/@axelmiranda7063?si=Pj2XkYuoljs_QntP',
    actionLabel: 'Abrir canal en YouTube',
  },
  {
    id: 'drive-contenido',
    category: 'drive',
    categoryLabel: 'Google Drive · Contenido',
    title: 'Archivo de imágenes y videos (Sofía)',
    description:
      'Carpeta compartida con fotografías de campo, material visual de apoyo y clips de preparación.',
    url: 'https://drive.google.com/drive/folders/1fKJqGmkLjrrl5rrr_XDVZpE4h_CxsF_X?usp=sharing',
    actionLabel: 'Abrir carpeta Drive',
  },
  {
    id: 'drive-beta',
    category: 'drive',
    categoryLabel: 'Google Drive · Prototipo',
    title: 'Código y maqueta página beta (Tofi · ZIP)',
    description:
      'Carpeta de respaldo con los entregables originales de la maqueta web preliminar.',
    url: 'https://drive.google.com/drive/folders/1vAc5xq53-k0tUm3jStrzMeq8CeG2l-f4?usp=sharing',
    actionLabel: 'Ver carpeta de maqueta',
  },
  {
    id: 'prensa-elcomercio',
    category: 'prensa',
    categoryLabel: 'Cobertura periodística',
    title: 'Balance de la Defensoría recogido por El Comercio',
    description:
      'Crónica y balance de daños del huaico de marzo de 2023 en Jicamarca (Anexo 22, Huarochirí / SJL).',
    url: 'https://elcomercio.pe/lima/sucesos/lluvias-y-huaicos-sin-comida-ni-vivienda-los-fatidicos-efectos-del-huaico-en-jicamarca-huarochiri-ciclon-yaku-inundaciones-aludes-viviendas-damnificados-lima-noticia/',
    actionLabel: 'Leer informe en El Comercio',
  },
  {
    id: 'mapa-coordenadas',
    category: 'mapa',
    categoryLabel: 'Geolocalización',
    title: 'Ubicación exacta: Anexo 22 · Sector El Valle',
    description:
      'Coordenadas verificadas del sector de estudio en Jicamarca (-11.880209, -76.953531) para consulta topográfica.',
    url: 'https://www.google.com/maps/search/?api=1&query=-11.880209,-76.953531',
    actionLabel: 'Abrir coordenadas en Maps',
  },
];

export const CHAPTER_POSTITS = {
  cap1Sjl: {
    id: 'cap1-sjl',
    kicker: 'Dato distrital · CENEPRED',
    title: 'San Juan de Lurigancho: una población expuesta al riesgo',
    body: 'La vulnerabilidad no es uniforme. Según el escenario de riesgo por inundaciones y aniegos recopilado por el equipo, más de un cuarto de millón de personas habita zonas con distinto nivel de exposición.',
    highlights: [
      { label: 'Población total aproximada', value: '1 125 000 hab.' },
      { label: 'Personas expuestas', value: '280 688' },
      { label: 'Riesgo muy alto', value: '115 756' },
      { label: 'Riesgo alto / medio', value: '83 618 / 81 314' },
    ],
    pose: 'explicando',
  } satisfies PostItItem,
  cap2Balance: {
    id: 'cap2-balance',
    kicker: '15 de marzo de 2023 · Anexo 22, El Valle',
    title: 'La magnitud del impacto en Jicamarca',
    body: 'Las lluvias del ciclón Yaku activaron quebradas que bajaron con lodo y rocas sobre calles, casas y el centro de salud El Valle.',
    highlights: [
      { label: 'Viviendas afectadas', value: '500' },
      { label: 'Personas damnificadas', value: 'Más de 3 500' },
    ],
    pose: 'pensando',
  } satisfies PostItItem,
  cap3List: [
    {
      id: 'cap3-a',
      kicker: 'Post-it A · Días 2 al 4',
      title: 'La caja de reserva',
      body: 'Mientras la mochila de emergencia cubre las primeras 24 horas de evacuación, la caja de reserva permite abastecer a la familia del segundo al cuarto día con alimentos no perecibles, agua embotellada, ropa y artículos de higiene.',
      pose: 'senalando-derecha',
    },
    {
      id: 'cap3-b',
      kicker: 'Post-it B · Mantenimiento',
      title: 'Revisar y renovar los productos',
      body: 'Es fundamental revisar periódicamente la fecha de vencimiento de enlatados, agua, pastillas potabilizadoras y medicamentos del botiquín para evitar sorpresas en plena emergencia.',
      pose: 'explicando',
    },
    {
      id: 'cap3-c',
      kicker: 'Post-it C · Enfoque familiar',
      title: 'Una mochila adaptada a cada familia',
      body: 'Cada hogar tiene necesidades específicas: pañales o leche para bebés, medicinas de uso diario para adultos mayores, gafas de repuesto o insumos para personas con discapacidad y mascotas.',
      pose: 'aprobacion',
    },
  ] satisfies PostItItem[],
  cap4List: [
    {
      id: 'cap4-1',
      kicker: 'Post-it 01 · Coordinación',
      title: '¿Qué pasa si tu familia está separada?',
      body: 'Acuerden con anticipación un punto de encuentro elevado fuera de la quebrada y un contacto de referencia en otro distrito en caso de saturación de líneas móviles.',
      pose: 'pensando',
    },
    {
      id: 'cap4-2',
      kicker: 'Post-it 02 · Alerta temprana',
      title: 'La naturaleza también puede advertirnos',
      body: 'Aumento repentino del caudal, agua turbia en zonas altas, olor a tierra removida, vibraciones o caída de piedras en los cerros son señales inmediatas para evacuar sin esperar confirmación.',
      pose: 'senalando-izquierda',
    },
    {
      id: 'cap4-3',
      kicker: 'Post-it 03 · Seguridad en casa',
      title: 'Tu casa también puede ser una zona de riesgo',
      body: 'Asegura balones de gas y estantes pesados, evita cables eléctricos expuestos a la humedad, mantén libres los pasadizos y cierra llaves de agua y energía antes de salir.',
      pose: 'explicando',
    },
  ] satisfies PostItItem[],
  cap5Enfen: {
    id: 'cap5-enfen',
    kicker: 'Pronóstico ENFEN · 2026 – 2027',
    title: '¿Qué se pronostica para 2026 y 2027?',
    body: 'Los escenarios climáticos de vigilancia advierten sobre la importancia de sostener la preparación comunitaria antes de nuevos picos de lluvias en la costa y quebradas de Lima.',
    highlights: [
      { label: 'Dic 2026 – Feb 2027', value: 'El Niño Costero extraordinario' },
      { label: 'Mar 2027 – May 2027', value: 'Debilitamiento progresivo' },
      { label: 'Hasta Jul 2027', value: 'Posible cierre del evento' },
    ],
    pose: 'senalando-derecha',
  } satisfies PostItItem,
};

export const GAME_ITEMS: GamePackItem[] = [
  {
    id: 'agua',
    name: 'Botella de agua',
    shortName: 'Agua 2L',
    essential: true,
    points: 120,
    weight: 1,
    category: 'agua-alimentos',
    iconKey: 'droplet',
    tip: 'Indispensable para hidratarse las primeras 24 horas si se corta el suministro.',
  },
  {
    id: 'alimentos',
    name: 'Alimentos no perecibles',
    shortName: 'Enlatados',
    essential: true,
    points: 110,
    weight: 1,
    category: 'agua-alimentos',
    iconKey: 'utensils',
    tip: 'Conservas, galletas y barras energéticas fáciles de abrir.',
  },
  {
    id: 'botiquin',
    name: 'Botiquín de primeros auxilios',
    shortName: 'Botiquín',
    essential: true,
    points: 130,
    weight: 1,
    category: 'salud',
    iconKey: 'cross',
    tip: 'Gasas, alcohol, vendas y medicinas básicas para heridas o golpes.',
  },
  {
    id: 'linterna',
    name: 'Linterna LED',
    shortName: 'Linterna',
    essential: true,
    points: 100,
    weight: 1,
    category: 'herramientas',
    iconKey: 'flashlight',
    tip: 'Vital para evacuar de noche o durante cortes eléctricos.',
  },
  {
    id: 'radio',
    name: 'Radio portátil',
    shortName: 'Radio AM/FM',
    essential: true,
    points: 100,
    weight: 1,
    category: 'herramientas',
    iconKey: 'radio',
    tip: 'Recibe alertas oficiales cuando fallan las redes móviles e internet.',
  },
  {
    id: 'pilas',
    name: 'Pilas de repuesto',
    shortName: 'Pilas',
    essential: true,
    points: 85,
    weight: 1,
    category: 'herramientas',
    iconKey: 'battery',
    tip: 'Mantiene encendida la linterna y la radio durante la espera.',
  },
  {
    id: 'documentos',
    name: 'Documentos protegidos',
    shortName: 'Documentos',
    essential: true,
    points: 120,
    weight: 1,
    category: 'documentos',
    iconKey: 'file',
    tip: 'Copias de DNI, partidas y pólizas dentro de una bolsa hermética.',
  },
  {
    id: 'silbato',
    name: 'Silbato de emergencia',
    shortName: 'Silbato',
    essential: true,
    points: 95,
    weight: 1,
    category: 'herramientas',
    iconKey: 'megaphone',
    tip: 'Permite pedir auxilio sin agotar la voz entre escombros o polvo.',
  },
  {
    id: 'mascarillas',
    name: 'Mascarillas',
    shortName: 'Mascarillas',
    essential: true,
    points: 90,
    weight: 1,
    category: 'salud',
    iconKey: 'shield',
    tip: 'Protegen las vías respiratorias del polvo y barro seco.',
  },
  {
    id: 'manta',
    name: 'Manta ligera o abrigo',
    shortName: 'Manta',
    essential: true,
    points: 95,
    weight: 1,
    category: 'salud',
    iconKey: 'shirt',
    tip: 'Evita la pérdida de calor corporal al pasar la noche en zona segura.',
  },
  {
    id: 'efectivo',
    name: 'Dinero en efectivo',
    shortName: 'Efectivo',
    essential: true,
    points: 90,
    weight: 1,
    category: 'documentos',
    iconKey: 'coins',
    tip: 'Billetes pequeños y monedas cuando no hay POS ni red bancaria.',
  },
  {
    id: 'higiene',
    name: 'Artículos de higiene',
    shortName: 'Higiene',
    essential: true,
    points: 85,
    weight: 1,
    category: 'salud',
    iconKey: 'sparkles',
    tip: 'Gel desinfectante, papel y toallitas para prevenir infecciones.',
  },
  // Distractors (waste weight & subtract points)
  {
    id: 'juguete',
    name: 'Juguete de plástico grande',
    shortName: 'Juguete',
    essential: false,
    points: -50,
    weight: 1,
    category: 'distractor',
    iconKey: 'gamepad',
    tip: 'Ocupa espacio valioso que debería destinarse a agua o botiquín.',
  },
  {
    id: 'adorno',
    name: 'Adorno de cerámica',
    shortName: 'Adorno',
    essential: false,
    points: -60,
    weight: 1,
    category: 'distractor',
    iconKey: 'vase',
    tip: 'Frágil, pesado e innecesario durante una evacuación urgente.',
  },
  {
    id: 'consola',
    name: 'Consola de videojuegos',
    shortName: 'Videojuego',
    essential: false,
    points: -70,
    weight: 1,
    category: 'distractor',
    iconKey: 'tv',
    tip: 'No sirve sin electricidad y añade peso inútil al correr.',
  },
  {
    id: 'parlante',
    name: 'Parlante bluetooth pesado',
    shortName: 'Parlante',
    essential: false,
    points: -50,
    weight: 1,
    category: 'distractor',
    iconKey: 'speaker',
    tip: 'Prioriza una radio AM/FM liviana antes que accesorios recreativos.',
  },
  {
    id: 'cuadro',
    name: 'Cuadro decorativo',
    shortName: 'Cuadro',
    essential: false,
    points: -60,
    weight: 1,
    category: 'distractor',
    iconKey: 'frame',
    tip: 'Lleva copias de documentos importantes, no objetos decorativos.',
  },
];
