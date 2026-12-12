const WHATSAPP_NUMBER = '51932074034';

const CATEGORIES = [
  {
    name: 'Laptops',
    desc: 'Equipos portátiles para juego y trabajo',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Cases Gamer',
    desc: 'Chasis ventilados y estructura sólida',
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Monitores',
    desc: 'Alta tasa de refresco y respuesta rápida',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Teclados',
    desc: 'Teclados mecánicos de respuesta precisa',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Mouse',
    desc: 'Precisión óptica y control en escritorio',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Audífonos',
    desc: 'Audio claro y comodidad prolongada',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  }
];

const PRODUCTS = [
  // LAPTOPS (10)
  {
    id: 1,
    name: 'Laptop Gamer Nitro RTX 16"',
    brand: 'Acer',
    category: 'Laptops',
    price: 4599,
    oldPrice: 5199,
    discount: 12,
    isDeal: true,
    isBestSeller: true,
    desc: 'Pantalla de 16" a 165Hz, 16GB RAM DDR5 y unidad SSD NVMe de 1TB.',
    specs: ['Pantalla: 16" WUXGA 165Hz', 'Procesador: Intel Core i7 / Ryzen 7', 'RAM: 16GB DDR5', 'Almacenamiento: 1TB SSD NVMe', 'Gráfica: NVIDIA RTX 4060'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    name: 'Laptop ASUS TUF Gaming F15',
    brand: 'ASUS',
    category: 'Laptops',
    price: 4299,
    oldPrice: 4799,
    discount: 10,
    isDeal: false,
    isBestSeller: true,
    desc: 'Chasis resistente con pantalla FHD 144Hz y refrigeración de alto flujo.',
    specs: ['Pantalla: 15.6" FHD 144Hz', 'Procesador: Intel Core i7-13620H', 'RAM: 16GB DDR5', 'Almacenamiento: 512GB SSD NVMe', 'Gráfica: NVIDIA RTX 4050'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    name: 'Laptop Lenovo LOQ 15IRX9',
    brand: 'Lenovo',
    category: 'Laptops',
    price: 3899,
    oldPrice: 4399,
    discount: 11,
    isDeal: false,
    desc: 'Diseño sobrio con control térmico inteligente y teclado retroiluminado.',
    specs: ['Pantalla: 15.6" FHD 144Hz IPS', 'Procesador: Intel Core i5-13450HX', 'RAM: 16GB DDR5', 'Almacenamiento: 512GB SSD NVMe', 'Gráfica: NVIDIA RTX 3050 6GB'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    name: 'Laptop HP Victus 16 Gaming',
    brand: 'HP',
    category: 'Laptops',
    price: 4149,
    oldPrice: 4699,
    discount: 12,
    isDeal: false,
    desc: 'Pantalla amplia de 16.1 pulgadas ideal para juegos competitivos y edición.',
    specs: ['Pantalla: 16.1" FHD 144Hz', 'Procesador: AMD Ryzen 7 7840HS', 'RAM: 16GB DDR5', 'Almacenamiento: 512GB SSD NVMe', 'Gráfica: NVIDIA RTX 4060'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    name: 'Laptop MSI Katana 15 B13V',
    brand: 'MSI',
    category: 'Laptops',
    price: 4799,
    oldPrice: 5299,
    discount: 9,
    isDeal: false,
    desc: 'Rendimiento sostenido con disipación Cooler Boost 5 y teclado gamer.',
    specs: ['Pantalla: 15.6" FHD 144Hz', 'Procesador: Intel Core i7-13700H', 'RAM: 16GB DDR5', 'Almacenamiento: 1TB SSD NVMe', 'Gráfica: NVIDIA RTX 4060 8GB'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 6,
    name: 'Laptop Dell G15 5530',
    brand: 'Dell',
    category: 'Laptops',
    price: 3999,
    oldPrice: 4499,
    discount: 11,
    isDeal: false,
    desc: 'Estructura robusta con puertos completos y modo de alto rendimiento.',
    specs: ['Pantalla: 15.6" FHD 120Hz', 'Procesador: Intel Core i5-13450HX', 'RAM: 16GB DDR5', 'Almacenamiento: 512GB SSD NVMe', 'Gráfica: NVIDIA RTX 4050'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 7,
    name: 'Laptop Gigabyte G5 MF',
    brand: 'Gigabyte',
    category: 'Laptops',
    price: 3599,
    oldPrice: 4099,
    discount: 12,
    isDeal: false,
    desc: 'Equipo ligero para su categoría con conectividad Wi-Fi 6E y pantalla fluida.',
    specs: ['Pantalla: 15.6" FHD 144Hz', 'Procesador: Intel Core i5-12500H', 'RAM: 16GB DDR4', 'Almacenamiento: 512GB SSD NVMe', 'Gráfica: NVIDIA RTX 4050'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 8,
    name: 'Laptop ASUS ROG Strix G16',
    brand: 'ASUS',
    category: 'Laptops',
    price: 5899,
    oldPrice: 6499,
    discount: 9,
    isDeal: false,
    desc: 'Potencia de gama alta con panel 16:10 y sistema térmico de triple ventilador.',
    specs: ['Pantalla: 16" FHD+ 165Hz', 'Procesador: Intel Core i7-13650HX', 'RAM: 16GB DDR5', 'Almacenamiento: 1TB SSD NVMe', 'Gráfica: NVIDIA RTX 4070'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 9,
    name: 'Laptop Lenovo IdeaPad Slim 5',
    brand: 'Lenovo',
    category: 'Laptops',
    price: 2799,
    oldPrice: 3199,
    discount: 13,
    isDeal: false,
    desc: 'Portátil delgada para productividad, estudios y multitarea diaria.',
    specs: ['Pantalla: 15.6" FHD IPS Antirreflejo', 'Procesador: AMD Ryzen 7 7730U', 'RAM: 16GB LPDDR4X', 'Almacenamiento: 512GB SSD NVMe', 'Gráfica: AMD Radeon Integrada'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 10,
    name: 'Laptop MacBook Air 13" M2',
    brand: 'Apple',
    category: 'Laptops',
    price: 4199,
    oldPrice: 4699,
    discount: 11,
    isDeal: false,
    desc: 'Chasis de aluminio silencioso sin ventiladores y larga autonomía de batería.',
    specs: ['Pantalla: 13.6" Liquid Retina', 'Procesador: Apple M2 (8 núcleos CPU)', 'RAM: 8GB Memoria Unificada', 'Almacenamiento: 256GB SSD', 'Autonomía: Hasta 18 horas'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
  },

  // CASES GAMER (10)
  {
    id: 11,
    name: 'Case Gamer Vortex Mid-Tower',
    brand: 'Corsair',
    category: 'Cases Gamer',
    price: 349,
    oldPrice: 419,
    discount: 17,
    isDeal: true,
    isBestSeller: true,
    desc: 'Estructura mid-tower con ventilación frontal, panel lateral y 4 ventiladores.',
    specs: ['Formato: Mid-Tower (ATX / mATX / ITX)', 'Ventiladores incluidos: 4x 120mm', 'Panel lateral: Vidrio templado', 'Espacio GPU: Hasta 360mm', 'Puertos frontales: USB 3.0 + Audio'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 12,
    name: 'Case NZXT H5 Flow Airflow',
    brand: 'NZXT',
    category: 'Cases Gamer',
    price: 389,
    oldPrice: 449,
    discount: 13,
    isDeal: false,
    isBestSeller: true,
    desc: 'Panel frontal perforado y canal inferior dedicado para enfriar la GPU.',
    specs: ['Formato: Mid-Tower ATX', 'Ventiladores incluidos: 2x 120mm', 'Soporte radiador: Hasta 280mm frontal', 'Espacio GPU: Hasta 365mm', 'Gestión de cables: Canales traseros'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 13,
    name: 'Case Lian Li Lancool 216',
    brand: 'Lian Li',
    category: 'Cases Gamer',
    price: 429,
    oldPrice: 489,
    discount: 12,
    isDeal: false,
    desc: 'Amplio flujo de aire con ventiladores frontales de gran tamaño y modularidad.',
    specs: ['Formato: Mid-Tower (E-ATX / ATX)', 'Ventiladores incluidos: 2x 160mm + 1x 140mm', 'Soporte radiador: Hasta 360mm superior', 'Espacio GPU: Hasta 392mm', 'Panel lateral: Vidrio templado'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 14,
    name: 'Case Cooler Master TD500 Mesh',
    brand: 'Cooler Master',
    category: 'Cases Gamer',
    price: 379,
    oldPrice: 429,
    discount: 12,
    isDeal: false,
    desc: 'Malla tridimensional de alto caudal y diseño geométrico en el panel frontal.',
    specs: ['Formato: Mid-Tower ATX', 'Ventiladores incluidos: 3x 120mm ARGB', 'Soporte radiador: Hasta 360mm', 'Espacio GPU: Hasta 410mm', 'Filtros antipolvo: Extraíbles'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 15,
    name: 'Case DeepCool CC560 V2',
    brand: 'DeepCool',
    category: 'Cases Gamer',
    price: 239,
    oldPrice: 279,
    discount: 14,
    isDeal: false,
    desc: 'Gabinete económico y funcional con buen espacio interno para armados completos.',
    specs: ['Formato: Mid-Tower (ATX / mATX / Mini-ITX)', 'Ventiladores incluidos: 4x 120mm', 'Soporte radiador: Hasta 360mm frontal', 'Espacio GPU: Hasta 370mm', 'Altura cooler CPU: Hasta 165mm'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 16,
    name: 'Case Thermaltake S200 TG',
    brand: 'Thermaltake',
    category: 'Cases Gamer',
    price: 259,
    oldPrice: 299,
    discount: 13,
    isDeal: false,
    desc: 'Cubierta de fuente integrada y ventana lateral de vidrio templado.',
    specs: ['Formato: Mid-Tower ATX', 'Ventiladores incluidos: 3x 120mm frontales', 'Soporte radiador: Hasta 360mm', 'Espacio GPU: Hasta 330mm', 'Bahías: 2x 3.5" + 2x 2.5"'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 17,
    name: 'Case Cougar Duoface RGB',
    brand: 'Cougar',
    category: 'Cases Gamer',
    price: 289,
    oldPrice: 329,
    discount: 12,
    isDeal: false,
    desc: 'Doble panel frontal intercambiable de vidrio y malla metálica.',
    specs: ['Formato: Mid-Tower ATX', 'Ventiladores incluidos: 3x 120mm + 1x 140mm', 'Paneles frontales: Vidrio y Mesh incluidos', 'Espacio GPU: Hasta 330mm', 'Controlador: Botón RGB integrado'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 18,
    name: 'Case MSI MAG Forge 112R',
    brand: 'MSI',
    category: 'Cases Gamer',
    price: 269,
    oldPrice: 309,
    discount: 13,
    isDeal: false,
    desc: 'Diseño compacto con ventilación frontal y acceso rápido a componentes.',
    specs: ['Formato: Mid-Tower ATX', 'Ventiladores incluidos: 4x 120mm ARGB', 'Soporte radiador: Hasta 240mm', 'Espacio GPU: Hasta 330mm', 'Panel lateral: Vidrio templado 4mm'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 19,
    name: 'Case Antec NX410 Mid-Tower',
    brand: 'Antec',
    category: 'Cases Gamer',
    price: 229,
    oldPrice: 269,
    discount: 15,
    isDeal: false,
    desc: 'Estructura equilibrada con flujo de aire directo y panel lateral transparente.',
    specs: ['Formato: Mid-Tower ATX', 'Ventiladores incluidos: 3x ARGB', 'Soporte radiador: Hasta 360mm frontal', 'Espacio GPU: Hasta 335mm', 'Altura cooler CPU: Hasta 165mm'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 20,
    name: 'Case XPG Valor Air Mid-Tower',
    brand: 'XPG',
    category: 'Cases Gamer',
    price: 219,
    oldPrice: 259,
    discount: 15,
    isDeal: false,
    desc: 'Panel frontal magnético desmontable para limpieza sencilla y buena entrada de aire.',
    specs: ['Formato: Mid-Tower ATX', 'Ventiladores incluidos: 4x 120mm', 'Soporte radiador: Hasta 360mm frontal', 'Espacio GPU: Hasta 305mm', 'Panel frontal: Magnético con malla'],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80'
  },

  // MONITORES (10)
  {
    id: 21,
    name: 'Monitor Gamer 27" QHD 180Hz IPS',
    brand: 'ASUS',
    category: 'Monitores',
    price: 1189,
    oldPrice: 1399,
    discount: 15,
    isDeal: true,
    isBestSeller: true,
    desc: 'Panel IPS de 27 pulgadas, 180Hz, 1ms de respuesta y definición nítida.',
    specs: ['Tamaño y resolución: 27" QHD (2560x1440)', 'Frecuencia: 180Hz | Respuesta: 1ms MPRT', 'Panel: Fast IPS', 'Puertos: 2x HDMI 2.0, 1x DisplayPort 1.4', 'Sincronización: FreeSync / G-Sync Compatible'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 22,
    name: 'Monitor LG UltraGear 24" 144Hz',
    brand: 'LG',
    category: 'Monitores',
    price: 679,
    oldPrice: 779,
    discount: 13,
    isDeal: false,
    isBestSeller: true,
    desc: 'Pantalla de 24 pulgadas con colores vivos y respuesta rápida para shooters.',
    specs: ['Tamaño y resolución: 24" Full HD (1920x1080)', 'Frecuencia: 144Hz | Respuesta: 1ms MBR', 'Panel: IPS', 'Puertos: HDMI, DisplayPort, Salida auriculares', 'Funciones: Dynamic Action Sync, Black Stabilizer'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 23,
    name: 'Monitor Samsung Odyssey G5 27"',
    brand: 'Samsung',
    category: 'Monitores',
    price: 999,
    oldPrice: 1149,
    discount: 13,
    isDeal: false,
    desc: 'Curvatura envolvente 1000R con resolución QHD y alto contraste.',
    specs: ['Tamaño y resolución: 27" WQHD Curvo 1000R', 'Frecuencia: 165Hz | Respuesta: 1ms (MPRT)', 'Panel: VA', 'Puertos: 1x HDMI, 1x DisplayPort', 'Tecnología: AMD FreeSync Premium'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 24,
    name: 'Monitor AOC 24G2SP 24" 165Hz',
    brand: 'AOC',
    category: 'Monitores',
    price: 649,
    oldPrice: 739,
    discount: 12,
    isDeal: false,
    desc: 'Base ergonómica con ajuste de altura y panel IPS de gran ángulo de visión.',
    specs: ['Tamaño y resolución: 23.8" Full HD', 'Frecuencia: 165Hz | Respuesta: 1ms MPRT', 'Panel: IPS', 'Puertos: 2x HDMI 1.4, 1x DisplayPort 1.2', 'Ergonomía: Altura, inclinación y giro'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 25,
    name: 'Monitor MSI G274F 27" 180Hz',
    brand: 'MSI',
    category: 'Monitores',
    price: 789,
    oldPrice: 899,
    discount: 12,
    isDeal: false,
    desc: 'Alta tasa de refresco de 180Hz con marcos delgados y modo nocturno.',
    specs: ['Tamaño y resolución: 27" Full HD', 'Frecuencia: 180Hz | Respuesta: 1ms GTG', 'Panel: Rapid IPS', 'Puertos: 2x HDMI 2.0b, 1x DisplayPort 1.2a', 'Compatibilidad: Adaptive-Sync'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 26,
    name: 'Monitor Gigabyte M27Q 27" QHD',
    brand: 'Gigabyte',
    category: 'Monitores',
    price: 1249,
    oldPrice: 1399,
    discount: 11,
    isDeal: false,
    desc: 'Resolución QHD con conmutador KVM para alternar entre dos equipos.',
    specs: ['Tamaño y resolución: 27" QHD (2560x1440)', 'Frecuencia: 170Hz | Respuesta: 0.5ms MPRT', 'Panel: Super Speed IPS', 'Puertos: 2x HDMI 2.0, 1x DP 1.2, USB Hub', 'Extra: KVM integrado'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 27,
    name: 'Monitor BenQ Zowie XL2411K 24"',
    brand: 'BenQ',
    category: 'Monitores',
    price: 829,
    oldPrice: 929,
    discount: 11,
    isDeal: false,
    desc: 'Enfocado en juegos competitivos con tecnología DyAc para nitidez en movimiento.',
    specs: ['Tamaño y resolución: 24" Full HD', 'Frecuencia: 144Hz | Respuesta: 1ms', 'Panel: TN', 'Puertos: 3x HDMI 2.0, 1x DisplayPort 1.2', 'Funciones: DyAc, Black eQualizer, Color Vibrance'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 28,
    name: 'Monitor ViewSonic Omni VX2428',
    brand: 'ViewSonic',
    category: 'Monitores',
    price: 659,
    oldPrice: 749,
    discount: 12,
    isDeal: false,
    desc: 'Respuesta ágil de 0.5ms con cobertura de color amplia y soporte VESA.',
    specs: ['Tamaño y resolución: 23.8" Full HD', 'Frecuencia: 165Hz | Respuesta: 0.5ms MPRT', 'Panel: Fast IPS', 'Puertos: 2x HDMI 1.4, 1x DisplayPort 1.4', 'Montaje: Compatible VESA 100x100mm'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 29,
    name: 'Monitor Xiaomi Gaming G27i 27"',
    brand: 'Xiaomi',
    category: 'Monitores',
    price: 699,
    oldPrice: 789,
    discount: 11,
    isDeal: false,
    desc: 'Pantalla de 27 pulgadas con baja luz azul certificada y 165Hz.',
    specs: ['Tamaño y resolución: 27" Full HD', 'Frecuencia: 165Hz | Respuesta: 1ms MPRT', 'Panel: IPS', 'Puertos: 1x DisplayPort 1.2, 1x HDMI', 'Certificación: TÜV baja luz azul'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 30,
    name: 'Monitor Acer Nitro KG241Y 23.8"',
    brand: 'Acer',
    category: 'Monitores',
    price: 599,
    oldPrice: 679,
    discount: 12,
    isDeal: false,
    desc: 'Opción práctica de 165Hz con diseño sin bordes y FreeSync.',
    specs: ['Tamaño y resolución: 23.8" Full HD', 'Frecuencia: 165Hz | Respuesta: 1ms VRB', 'Panel: VA', 'Puertos: 2x HDMI, 1x DisplayPort', 'Sincronización: AMD FreeSync'],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },

  // TECLADOS (10)
  {
    id: 31,
    name: 'Teclado Mecánico K68 Switches Red',
    brand: 'Redragon',
    category: 'Teclados',
    price: 229,
    oldPrice: 269,
    discount: 15,
    isDeal: false,
    isBestSeller: true,
    desc: 'Switches mecánicos rojos, teclas anti-ghosting y construcción firme.',
    specs: ['Switches: Mecánicos Red (lineales)', 'Anti-ghosting: 100% N-Key Rollover', 'Estructura: Placa metálica reforzada', 'Conexión: Cable USB desmontable', 'Iluminación: Retroiluminación LED'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 32,
    name: 'Teclado Logitech G Pro TKL',
    brand: 'Logitech',
    category: 'Teclados',
    price: 389,
    oldPrice: 449,
    discount: 13,
    isDeal: false,
    isBestSeller: true,
    desc: 'Formato compacto sin teclado numérico para mayor espacio del mouse.',
    specs: ['Formato: TKL (80%, sin numpad)', 'Switches: GX táctiles / clicky', 'Iluminación: LIGHTSYNC RGB', 'Cable: Micro-USB desmontable', 'Patas: 3 ángulos de inclinación'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 33,
    name: 'Teclado HyperX Alloy Origins 65',
    brand: 'HyperX',
    category: 'Teclados',
    price: 329,
    oldPrice: 379,
    discount: 13,
    isDeal: false,
    desc: 'Tamaño reducido del 65% con cuerpo completo de aluminio aeronáutico.',
    specs: ['Formato: 65% con teclas de dirección', 'Cuerpo: Aluminio completo', 'Keycaps: PBT de doble inyección', 'Conexión: USB-C a USB-A desmontable', 'Memoria: Hasta 3 perfiles integrados'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 34,
    name: 'Teclado Razer BlackWidow V3',
    brand: 'Razer',
    category: 'Teclados',
    price: 369,
    oldPrice: 429,
    discount: 14,
    isDeal: false,
    desc: 'Teclas duraderas con rueda multimedia y canalizado inferior de cables.',
    specs: ['Formato: Full Size con rueda multimedia', 'Switches: Mecánicos táctiles / verdes', 'Keycaps: ABS de doble inyección', 'Iluminación: Razer Chroma RGB', 'Cable: Mallado con guías inferiores'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 35,
    name: 'Teclado Keychron K2 Wireless',
    brand: 'Keychron',
    category: 'Teclados',
    price: 359,
    oldPrice: 399,
    discount: 10,
    isDeal: false,
    desc: 'Compatible con Windows y macOS, con conectividad Bluetooth y cable.',
    specs: ['Formato: 75% (84 teclas)', 'Conectividad: Bluetooth 5.1 / USB-C', 'Compatibilidad: Windows y macOS', 'Batería: 4000 mAh recargable', 'Distribución: Compacta con teclas F'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 36,
    name: 'Teclado Corsair K60 RGB Pro',
    brand: 'Corsair',
    category: 'Teclados',
    price: 299,
    oldPrice: 349,
    discount: 14,
    isDeal: false,
    desc: 'Marco de aluminio cepillado y teclas mecánicas de accionamiento rápido.',
    specs: ['Formato: Full Size', 'Estructura: Aluminio cepillado', 'Anti-ghosting: 100% N-Key Rollover', 'Iluminación: RGB por tecla', 'Conexión: USB 2.0 Type-A'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 37,
    name: 'Teclado Anne Pro 2 60%',
    brand: 'Anne Pro',
    category: 'Teclados',
    price: 289,
    oldPrice: 329,
    discount: 12,
    isDeal: false,
    desc: 'Minimalista del 60% con función Tap Layer para usar flechas en teclas derechas.',
    specs: ['Formato: 60% (61 teclas)', 'Conectividad: Bluetooth / USB-C', 'Función: Tap Layer inteligente', 'Iluminación: RGB personalizable', 'Peso: Ligero y portátil'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 38,
    name: 'Teclado Redragon Kumara K552',
    brand: 'Redragon',
    category: 'Teclados',
    price: 159,
    oldPrice: 189,
    discount: 16,
    isDeal: false,
    desc: 'Clásico compacto resistente a salpicaduras y de respuesta firme.',
    specs: ['Formato: TKL (87 teclas)', 'Switches: Mecánicos Blue / Red', 'Resistencia: Diseño anti-salpicaduras', 'Conexión: USB con filtro anti-interferencia', 'Tecla Windows: Bloqueable'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 39,
    name: 'Teclado ASUS ROG Falchion',
    brand: 'ASUS',
    category: 'Teclados',
    price: 399,
    oldPrice: 449,
    discount: 11,
    isDeal: false,
    desc: 'Formato del 65% con panel táctil lateral para volumen o accesos rápidos.',
    specs: ['Formato: 65% (68 teclas)', 'Panel lateral: Táctil interactivo', 'Cubierta: Protectora de policarbonato', 'Conectividad: 2.4GHz RF / USB-C', 'Iluminación: Aura Sync RGB'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 40,
    name: 'Teclado Epomaker TH66',
    brand: 'Epomaker',
    category: 'Teclados',
    price: 319,
    oldPrice: 359,
    discount: 11,
    isDeal: false,
    desc: 'Perilla giratoria para volumen y zócalos hot-swappable para cambiar switches.',
    specs: ['Formato: 65% + perilla rotatoria', 'Hot-swap: Compatible 3 y 5 pines', 'Conexión: Bluetooth / 2.4GHz / USB-C', 'Keycaps: Perfil PBT', 'Batería: 2000 mAh'],
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
  },

  // MOUSE (10)
  {
    id: 41,
    name: 'Mouse Gamer Ultraligero 26,000 DPI',
    brand: 'Logitech',
    category: 'Mouse',
    price: 189,
    oldPrice: 229,
    discount: 17,
    isDeal: false,
    isBestSeller: true,
    desc: 'Sensor de hasta 26,000 DPI, chasis liviano y cable flexible.',
    specs: ['Sensor: Hasta 26,000 DPI óptico', 'Peso: Diseño ultraligero', 'Aceleración: >40G | Velocidad: >400 IPS', 'Botones: Programables de baja latencia', 'Deslizantes: PTFE de baja fricción'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 42,
    name: 'Mouse Razer Viper V2 Pro',
    brand: 'Razer',
    category: 'Mouse',
    price: 449,
    oldPrice: 519,
    discount: 13,
    isDeal: false,
    isBestSeller: true,
    desc: 'Peso pluma de 58g con switches ópticos de tercera generación y 30,000 DPI.',
    specs: ['Peso: 58g ultraligero', 'Sensor: Focus Pro 30K DPI', 'Switches: Ópticos Gen-3 (90M clics)', 'Conexión: HyperSpeed Wireless / USB-C', 'Batería: Hasta 80 horas'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 43,
    name: 'Mouse Logitech G502 Hero',
    brand: 'Logitech',
    category: 'Mouse',
    price: 199,
    oldPrice: 239,
    discount: 17,
    isDeal: false,
    desc: '11 botones programables y pesas ajustables para adaptar el balance.',
    specs: ['Sensor: HERO 25K (100 - 25,600 DPI)', 'Botones: 11 programables', 'Peso ajustable: Pesas de 3.6g incluidas', 'Rueda: Modo dual (rápido / paso a paso)', 'Conexión: Cable USB'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 44,
    name: 'Mouse HyperX Pulsefire Haste',
    brand: 'HyperX',
    category: 'Mouse',
    price: 169,
    oldPrice: 199,
    discount: 15,
    isDeal: false,
    desc: 'Carcasa tipo panal de 59g con cinta de agarre incluida en la caja.',
    specs: ['Peso: 59g', 'Sensor: Hasta 16,000 DPI', 'Switches: TTC Golden Micro (60M clics)', 'Cable: HyperFlex ultraligero', 'Extra: Cintas antideslizantes incluidas'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 45,
    name: 'Mouse SteelSeries Rival 3',
    brand: 'SteelSeries',
    category: 'Mouse',
    price: 139,
    oldPrice: 169,
    discount: 18,
    isDeal: false,
    desc: 'Diseño ergonómico versátil con sensor TrueMove Core y memoria interna.',
    specs: ['Sensor: TrueMove Core hasta 8,500 DPI', 'Durabilidad: Switches de 60 millones de clics', 'Iluminación: 3 zonas RGB', 'Memoria: Guarda CPI y configuración', 'Construcción: Polímero resistente'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 46,
    name: 'Mouse Corsair Harpoon RGB Pro',
    brand: 'Corsair',
    category: 'Mouse',
    price: 119,
    oldPrice: 145,
    discount: 18,
    isDeal: false,
    desc: 'Forma contorneada de 85g con laterales de goma para mejor sujeción.',
    specs: ['Peso: 85g', 'Sensor: Hasta 12,000 DPI', 'Botones: 6 totalmente programables', 'Agarre: Laterales texturizados de goma', 'Conexión: USB plug-and-play'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 47,
    name: 'Mouse Glorious Model O',
    brand: 'Glorious',
    category: 'Mouse',
    price: 219,
    oldPrice: 259,
    discount: 15,
    isDeal: false,
    desc: 'Estructura perforada de 67g con cable trenzado Ascended muy flexible.',
    specs: ['Peso: 67g', 'Sensor: BAMF hasta 12,000 DPI', 'Polling rate: Hasta 1,000Hz (1ms)', 'Cable: Ascended paracord', 'Pies: G-Skates 100% PTFE'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 48,
    name: 'Mouse Razer DeathAdder V3',
    brand: 'Razer',
    category: 'Mouse',
    price: 279,
    oldPrice: 319,
    discount: 13,
    isDeal: false,
    desc: 'Ergonomía clásica refinada para palma o garra con peso de 59g.',
    specs: ['Peso: 59g', 'Sensor: Focus Pro 30K DPI', 'Forma: Ergonómica para diestros', 'Tasa de sondeo: Hasta 8,000Hz (con dongle)', 'Botones: 5 botones independientes'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 49,
    name: 'Mouse Redragon Cobra M711',
    brand: 'Redragon',
    category: 'Mouse',
    price: 99,
    oldPrice: 125,
    discount: 21,
    isDeal: false,
    desc: 'DPI ajustable hasta 10,000 con 7 botones y cable mallado resistente.',
    specs: ['Sensor: Hasta 10,000 DPI (5 niveles)', 'Botones: 7 botones programables', 'Aceleración: 20G', 'Cable: Mallado de 1.8m con USB dorado', 'Diseño: Ergonómico ambidiestro'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 50,
    name: 'Mouse ASUS TUF Gaming M3',
    brand: 'ASUS',
    category: 'Mouse',
    price: 109,
    oldPrice: 135,
    discount: 19,
    isDeal: false,
    desc: 'Recubrimiento especial resistente al desgaste y 7 botones configurables.',
    specs: ['Sensor: Hasta 7,000 DPI', 'Botones: 7 programables', 'Recubrimiento: Especial de alta durabilidad', 'Base: Pies de teflón de baja fricción', 'Software: Compatible con Armoury II'],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'
  },

  // AUDÍFONOS (10)
  {
    id: 51,
    name: 'Audífonos Gamer 7.1 Surround',
    brand: 'HyperX',
    category: 'Audífonos',
    price: 249,
    oldPrice: 299,
    discount: 17,
    isDeal: false,
    isBestSeller: true,
    desc: 'Sonido envolvente 7.1, almohadillas acolchadas y micrófono claro.',
    specs: ['Audio: Sonido envolvente 7.1', 'Almohadillas: Espuma viscoelástica suave', 'Micrófono: Flexible con cancelación de ruido', 'Estructura: Marco ajustable resistente', 'Compatibilidad: PC y consolas'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 52,
    name: 'Audífonos Logitech G733 Lightspeed',
    brand: 'Logitech',
    category: 'Audífonos',
    price: 469,
    oldPrice: 529,
    discount: 11,
    isDeal: false,
    isBestSeller: true,
    desc: 'Inalámbricos ligeros de 278g con cinta de suspensión reversible y 20m de alcance.',
    specs: ['Peso: 278g inalámbricos', 'Conexión: LIGHTSPEED 2.4GHz (hasta 20m)', 'Batería: Hasta 29 horas', 'Micrófono: Desmontable con Blue VO!CE', 'Transductores: PRO-G de 40mm'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 53,
    name: 'Audífonos Razer BlackShark V2 X',
    brand: 'Razer',
    category: 'Audífonos',
    price: 219,
    oldPrice: 259,
    discount: 15,
    isDeal: false,
    desc: 'Diafragmas TriForce de 50mm y peso liviano de 240g para largas sesiones.',
    specs: ['Peso: 240g', 'Diafragmas: TriForce de 50mm', 'Micrófono: Cardioide HyperClear', 'Aislamiento: Almohadillas de espuma transpirable', 'Conexión: Jack 3.5mm'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 54,
    name: 'Audífonos Corsair HS65 Surround',
    brand: 'Corsair',
    category: 'Audífonos',
    price: 299,
    oldPrice: 349,
    discount: 14,
    isDeal: false,
    desc: 'Diadema reforzada con aluminio y adaptador USB para sonido envolvente.',
    specs: ['Transductores: Neodimio de 50mm', 'Micrófono: Omnidireccional abatible', 'Conexión: Jack 3.5mm + adaptador USB', 'Estructura: Refuerzo de aluminio', 'Controles: Volumen en copa y mute'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 55,
    name: 'Audífonos SteelSeries Arctis Nova 1',
    brand: 'SteelSeries',
    category: 'Audífonos',
    price: 239,
    oldPrice: 279,
    discount: 14,
    isDeal: false,
    desc: 'Sistema de suspensión ComfortMAX y micrófono bidireccional retráctil.',
    specs: ['Transductores: Alta fidelidad de 40mm', 'Micrófono: ClearCast Gen 2 retráctil', 'Ajuste: 4 puntos de regulación', 'Conexión: Jack 3.5mm multiplataforma', 'Peso: Ligero para uso continuo'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 56,
    name: 'Audífonos JBL Quantum 400',
    brand: 'JBL',
    category: 'Audífonos',
    price: 339,
    oldPrice: 389,
    discount: 13,
    isDeal: false,
    desc: 'Sonido espacial con dial de balance entre chat y juego en la copa.',
    specs: ['Transductores: 50mm JBL QuantumSOUND', 'Micrófono: Abatible con enfoque en voz', 'Control: Rueda game-chat balance', 'Almohadillas: Cuero sintético con espuma', 'Conexión: USB'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 57,
    name: 'Audífonos Redragon Zeus X',
    brand: 'Redragon',
    category: 'Audífonos',
    price: 189,
    oldPrice: 219,
    discount: 14,
    isDeal: false,
    desc: 'Altavoces de 53mm, iluminación RGB en copas y micrófono desmontable.',
    specs: ['Transductores: 53mm', 'Micrófono: Desmontable con reducción de ruido', 'Iluminación: RGB en laterales', 'Almohadillas: Tela y espuma suave', 'Conexión: USB'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 58,
    name: 'Audífonos Astro A10 Gen 2',
    brand: 'Astro',
    category: 'Audífonos',
    price: 209,
    oldPrice: 249,
    discount: 16,
    isDeal: false,
    desc: 'Micrófono tipo boom abatible para silenciar y almohadillas reemplazables.',
    specs: ['Transductores: Dinámicos de 32mm', 'Micrófono: Flip-to-mute de 6mm', 'Almohadillas: Intercambiables de espuma', 'Cable: Con control de volumen en línea', 'Conexión: Jack 3.5mm'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 59,
    name: 'Audífonos ASUS TUF Gaming H3',
    brand: 'ASUS',
    category: 'Audífonos',
    price: 179,
    oldPrice: 209,
    discount: 14,
    isDeal: false,
    desc: 'Diadema de acero inoxidable y copas con enfriamiento rápido.',
    specs: ['Transductores: ASUS Essence de 50mm', 'Diadema: Acero inoxidable', 'Copas: Enfriamiento rápido y cuero suave', 'Botones: Volumen y mute en copa', 'Conexión: Jack 3.5mm'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 60,
    name: 'Audífonos Sony INZONE H3',
    brand: 'Sony',
    category: 'Audífonos',
    price: 289,
    oldPrice: 329,
    discount: 12,
    isDeal: false,
    desc: 'Diseño cómodo para sesiones largas con micrófono articulado abatible.',
    specs: ['Audio: Spatial Sound para gaming', 'Micrófono: Brazo articulado abatible', 'Almohadillas: Nylon suave y espuma', 'Control: Volumen y mute en copa', 'Conexión: Jack 3.5mm / USB Box'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
  }
];

const state = {
  category: 'Más vendidos',
  search: '',
  sort: 'featured',
  cart: JSON.parse(localStorage.getItem('rat_cart_v1') || '[]')
};

const formatPEN = (amount) =>
  'S/ ' + Number(amount).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-message').textContent = msg;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 2200);
}

function saveCart() {
  localStorage.setItem('rat_cart_v1', JSON.stringify(state.cart));
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...product, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Agregado: ${product.name}`);
}

function changeQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function removeItem(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveCart();
  renderCart();
}

function selectCategory(cat) {
  state.category = cat;
  renderCategoryPills();
  renderProducts();
  if (cat !== 'Todas') {
    document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
  }
}

function renderCategories() {
  const grid = document.getElementById('categories-grid');
  grid.innerHTML = CATEGORIES.map((cat) => `
    <button
      type="button"
      data-category="${cat.name}"
      class="category-card group relative h-56 overflow-hidden rounded-2xl border border-mono-line bg-mono-surface text-left transition hover:border-white"
    >
      <img src="${cat.image}" alt="${cat.name}" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
      <div class="absolute bottom-4 left-4 right-4">
        <span class="font-comic text-2xl tracking-wider text-white">${cat.name}</span>
        <p class="mt-0.5 text-sm text-neutral-200">${cat.desc}</p>
      </div>
    </button>
  `).join('');

  grid.querySelectorAll('.category-card').forEach((btn) => {
    btn.addEventListener('click', () => selectCategory(btn.dataset.category));
  });
}

function renderCategoryPills() {
  const pillContainer = document.getElementById('category-pills');
  const allCats = ['Más vendidos', ...CATEGORIES.map((c) => c.name)];
  pillContainer.innerHTML = allCats.map((cat) => {
    const active = state.category === cat;
    return `
      <button
        type="button"
        data-pill="${cat}"
        class="category-pill rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
          active
            ? 'border-2 border-white bg-white text-black'
            : 'border border-mono-line bg-mono-surface text-neutral-300 hover:border-white hover:text-white'
        }"
      >
        ${cat}
      </button>
    `;
  }).join('');

  pillContainer.querySelectorAll('.category-pill').forEach((btn) => {
    btn.addEventListener('click', () => selectCategory(btn.dataset.pill));
  });
}

function getFilteredProducts() {
  const list = PRODUCTS.filter((p) => {
    const matchesCat = state.category === 'Más vendidos' ? p.isBestSeller === true : p.category === state.category;
    const q = state.search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.specs.some((s) => s.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (state.sort === 'discount') list.sort((a, b) => b.discount - a.discount);

  return list;
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const items = getFilteredProducts();

  if (!items.length) {
    grid.innerHTML = `
      <div class="col-span-full rounded-2xl border border-mono-line bg-mono-surface p-10 text-center">
        <p class="font-comic text-2xl tracking-wider text-white">NO HAY RESULTADOS</p>
        <p class="mt-1 text-sm text-neutral-400">Intenta con otra palabra o selecciona otra categoría.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map((p) => {
    const specItems = p.specs
      .map((spec) => `<li class="flex items-start gap-2 text-xs leading-relaxed text-neutral-200"><span class="font-bold text-white">•</span><span>${spec}</span></li>`)
      .join('');

    return `
      <article class="flip-card min-h-[435px]">
        <div class="flip-card-inner">
          <!-- CARA FRONTAL DE LA TARJETA -->
          <div class="flip-card-front flex flex-col justify-between rounded-2xl border border-mono-line bg-mono-surface p-4">
            <div>
              <div class="relative mb-4 h-48 overflow-hidden rounded-xl bg-black">
                <img src="${p.image}" alt="${p.name}" class="h-full w-full object-cover" />
                <span class="absolute left-3 top-3 rounded-lg border border-white/30 bg-black/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  ${p.category}
                </span>
                <span class="absolute right-3 top-3 rounded-lg border border-white bg-white px-2.5 py-1 font-comicSub text-xs font-bold text-black">
                  -${p.discount}%
                </span>
              </div>

              <div class="text-xs font-semibold uppercase tracking-wider text-neutral-400">${p.brand}</div>
              <h3 class="font-comic mt-0.5 text-2xl tracking-wide text-white">${p.name}</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-neutral-300">${p.desc}</p>
            </div>

            <div class="mt-5 border-t border-mono-line pt-4">
              <div class="mb-3 flex items-baseline gap-2.5">
                <span class="font-comic text-2xl tracking-wide text-white">${formatPEN(p.price)}</span>
                <span class="text-xs text-neutral-500 line-through">${formatPEN(p.oldPrice)}</span>
              </div>
              <button
                type="button"
                data-add-id="${p.id}"
                class="add-cart-btn w-full rounded-xl border-2 border-white bg-white py-2 font-comic text-lg tracking-wider text-black transition hover:bg-neutral-200"
              >
                AGREGAR AL CARRITO
              </button>
            </div>
          </div>

          <!-- REVERSO DE LA MISMA TARJETA AL PASAR EL MOUSE -->
          <div class="flip-card-back flex flex-col justify-between rounded-2xl border-2 border-white bg-mono-surface p-5">
            <div>
              <div class="border-b border-mono-line pb-3">
                <span class="rounded-lg border border-white bg-white px-2.5 py-0.5 font-comicSub text-[11px] font-bold uppercase text-black">
                  Características
                </span>
                <h3 class="font-comic mt-1.5 text-2xl tracking-wide text-white">${p.name}</h3>
              </div>

              <ul class="mt-4 space-y-2">${specItems}</ul>
            </div>

            <div class="mt-4 border-t border-mono-line pt-4">
              <div class="mb-3 flex items-baseline justify-between">
                <span class="text-xs uppercase tracking-wider text-neutral-400">${p.brand} · ${p.category}</span>
                <span class="font-comic text-2xl tracking-wide text-white">${formatPEN(p.price)}</span>
              </div>
              <button
                type="button"
                data-add-id="${p.id}"
                class="add-cart-btn w-full rounded-xl border-2 border-white bg-white py-2 font-comic text-lg tracking-wider text-black transition hover:bg-neutral-200"
              >
                AGREGAR AL CARRITO
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.add-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.addId)));
  });
}

function renderDeals() {
  const dealsGrid = document.getElementById('deals-grid');
  const dealItems = PRODUCTS.filter((p) => p.isDeal);
  dealsGrid.innerHTML = dealItems.map((p) => `
    <div class="group flex flex-col justify-between rounded-2xl border border-mono-line bg-black p-4">
      <div>
        <div class="mb-3 flex items-center justify-between">
          <span class="rounded-lg border border-white/30 px-2.5 py-1 font-comicSub text-xs font-bold uppercase tracking-wider text-white">Oferta</span>
          <span class="font-comicSub text-xs font-bold text-neutral-300">Ahorra ${formatPEN(p.oldPrice - p.price)}</span>
        </div>
        <img src="${p.image}" alt="${p.name}" class="mb-3 h-36 w-full rounded-xl object-cover" />
        <h4 class="font-comic text-xl tracking-wide text-white">${p.name}</h4>
      </div>
      <div class="mt-4 flex items-center justify-between border-t border-mono-line pt-3">
        <span class="font-comic text-xl tracking-wide text-white">${formatPEN(p.price)}</span>
        <button type="button" data-deal-id="${p.id}" class="deal-cart-btn rounded-xl border border-white bg-white px-3.5 py-1.5 font-comic text-base tracking-wider text-black transition hover:bg-neutral-200">
          COMPRAR
        </button>
      </div>
    </div>
  `).join('');

  dealsGrid.querySelectorAll('.deal-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.dealId)));
  });
}

function getCartSummary() {
  const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 399 ? 0 : 19;
  const total = subtotal + shipping;
  return { subtotal, shipping, total };
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const countEl = document.getElementById('cart-count');
  const totalEl = document.getElementById('cart-total');
  const shippingEl = document.getElementById('shipping-label');

  const totalQty = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const { subtotal, shipping, total } = getCartSummary();

  countEl.textContent = totalQty;
  totalEl.textContent = formatPEN(total);
  shippingEl.textContent = subtotal === 0 ? 'S/ 0.00' : shipping === 0 ? 'Gratis' : formatPEN(shipping);

  if (!state.cart.length) {
    container.innerHTML = `
      <div class="rounded-2xl border border-mono-line bg-mono-surface p-8 text-center">
        <p class="font-comic text-xl tracking-wider text-white">EL CARRITO ESTÁ VACÍO</p>
        <p class="mt-1 text-xs text-neutral-400">Agrega productos para calcular el total.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart.map((item) => `
    <div class="flex items-center gap-3 rounded-2xl border border-mono-line bg-mono-surface p-3">
      <img src="${item.image}" alt="${item.name}" class="h-16 w-16 rounded-xl object-cover" />
      <div class="min-w-0 flex-1">
        <h4 class="truncate text-sm font-semibold text-white">${item.name}</h4>
        <p class="font-comicSub text-xs font-bold text-neutral-300">${formatPEN(item.price)}</p>
        <div class="mt-2 flex items-center gap-2">
          <button type="button" data-dec="${item.id}" class="qty-dec h-6 w-6 rounded-lg border border-mono-line bg-black text-xs font-bold text-white hover:border-white">-</button>
          <span class="text-xs font-bold text-white">${item.qty}</span>
          <button type="button" data-inc="${item.id}" class="qty-inc h-6 w-6 rounded-lg border border-mono-line bg-black text-xs font-bold text-white hover:border-white">+</button>
          <button type="button" data-rm="${item.id}" class="rm-item ml-auto text-xs text-neutral-400 hover:text-white">Quitar</button>
        </div>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.qty-dec').forEach((b) => b.addEventListener('click', () => changeQty(Number(b.dataset.dec), -1)));
  container.querySelectorAll('.qty-inc').forEach((b) => b.addEventListener('click', () => changeQty(Number(b.dataset.inc), 1)));
  container.querySelectorAll('.rm-item').forEach((b) => b.addEventListener('click', () => removeItem(Number(b.dataset.rm))));
}

function openCart() {
  document.getElementById('cart-backdrop').classList.remove('hidden');
  document.getElementById('cart-drawer').classList.remove('translate-x-full');
}

function closeCart() {
  document.getElementById('cart-backdrop').classList.add('hidden');
  document.getElementById('cart-drawer').classList.add('translate-x-full');
}

const checkoutBackdrop = document.getElementById('checkout-backdrop');
const checkoutForm = document.getElementById('checkout-form');

function renderReceiptPreview() {
  const preview = document.getElementById('receipt-preview');
  const { subtotal, shipping, total } = getCartSummary();
  const receiptType = document.getElementById('buyer-receipt').value;
  const name = document.getElementById('buyer-name').value.trim() || 'Por completar';
  const doc = document.getElementById('buyer-doc').value.trim() || 'Por completar';
  const delivery = document.getElementById('buyer-delivery').value;
  const payment = document.getElementById('buyer-payment').value;

  const rows = state.cart
    .map(
      (item) =>
        `<div class="flex justify-between gap-2"><span>${item.qty}x ${item.name}</span><span class="font-semibold text-white">${formatPEN(item.price * item.qty)}</span></div>`
    )
    .join('');

  preview.innerHTML = `
    <div class="mb-2 flex items-center justify-between border-b border-mono-line pb-2 font-comicSub text-sm font-bold text-white">
      <span>PRE-BOLETA Rat (${receiptType.toUpperCase()})</span>
      <span>${new Date().toLocaleDateString('es-PE')}</span>
    </div>
    <p><strong class="text-white">Cliente:</strong> ${name} | <strong class="text-white">Doc:</strong> ${doc}</p>
    <p class="mt-0.5"><strong class="text-white">Entrega:</strong> ${delivery} | <strong class="text-white">Pago:</strong> ${payment}</p>
    <div class="mt-3 space-y-1 border-t border-mono-line pt-2">${rows}</div>
    <div class="mt-3 space-y-1 border-t border-mono-line pt-2 text-neutral-200">
      <div class="flex justify-between"><span>Subtotal</span><span>${formatPEN(subtotal)}</span></div>
      <div class="flex justify-between"><span>Envío</span><span>${shipping === 0 ? 'Gratis' : formatPEN(shipping)}</span></div>
      <div class="flex justify-between pt-1 font-comicSub text-base font-bold text-white"><span>TOTAL</span><span>${formatPEN(total)}</span></div>
    </div>
  `;
}

function openCheckoutModal() {
  if (!state.cart.length) {
    showToast('Agrega un producto primero');
    return;
  }
  closeCart();
  renderReceiptPreview();
  checkoutBackdrop.classList.remove('hidden');
  checkoutBackdrop.classList.add('flex');
}

function closeCheckoutModal() {
  checkoutBackdrop.classList.add('hidden');
  checkoutBackdrop.classList.remove('flex');
}

function generarBoletaPDF(datos) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  // Encabezado negro estilo Rat
  doc.setFillColor(10, 10, 10);
  doc.rect(0, 0, 210, 42, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text('RAT', 16, 22);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('HARDWARE Y ACCESORIOS GAMER', 16, 29);
  doc.text('WhatsApp: +51 932 074 034  |  ventas@rattienda.pe', 16, 35);

  // Recuadro del comprobante (derecha)
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.5);
  doc.rect(134, 9, 60, 26);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(datos.receiptType.toUpperCase(), 164, 17, { align: 'center' });
  doc.setFontSize(12);
  doc.text(`N° ${datos.orderCode}`, 164, 24, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(datos.fecha, 164, 31, { align: 'center' });

  // Datos del cliente
  doc.setTextColor(20, 20, 20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('DATOS DEL CLIENTE', 16, 54);

  doc.setDrawColor(210, 210, 210);
  doc.line(16, 56, 194, 56);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Cliente:', 16, 64);
  doc.setFont('helvetica', 'normal');
  doc.text(datos.name, 42, 64);

  doc.setFont('helvetica', 'bold');
  doc.text('DNI / RUC:', 130, 64);
  doc.setFont('helvetica', 'normal');
  doc.text(datos.doc, 154, 64);

  doc.setFont('helvetica', 'bold');
  doc.text('Celular:', 16, 71);
  doc.setFont('helvetica', 'normal');
  doc.text(datos.phone, 42, 71);

  doc.setFont('helvetica', 'bold');
  doc.text('Pago:', 130, 71);
  doc.setFont('helvetica', 'normal');
  doc.text(datos.payment, 154, 71);

  doc.setFont('helvetica', 'bold');
  doc.text('Entrega:', 16, 78);
  doc.setFont('helvetica', 'normal');
  doc.text(`${datos.delivery} - ${datos.address}`, 42, 78, { maxWidth: 150 });

  // Cabecera de tabla de productos
  let y = 92;
  doc.setFillColor(20, 20, 20);
  doc.rect(16, y, 178, 9, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('CANT.', 20, y + 6);
  doc.text('DESCRIPCIÓN DEL PRODUCTO', 38, y + 6);
  doc.text('P. UNIT.', 142, y + 6, { align: 'right' });
  doc.text('IMPORTE', 190, y + 6, { align: 'right' });

  // Filas de productos
  y += 15;
  doc.setTextColor(20, 20, 20);
  doc.setFont('helvetica', 'normal');

  datos.items.forEach((item) => {
    if (y > 255) {
      doc.addPage();
      y = 20;
    }
    const nombreCorto = item.name.length > 48 ? item.name.slice(0, 45) + '...' : item.name;
    doc.text(String(item.qty), 23, y, { align: 'center' });
    doc.text(nombreCorto, 38, y);
    doc.text(formatPEN(item.price), 142, y, { align: 'right' });
    doc.text(formatPEN(item.price * item.qty), 190, y, { align: 'right' });

    doc.setDrawColor(235, 235, 235);
    doc.line(16, y + 3, 194, y + 3);
    y += 9;
  });

  // Totales
  y += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Subtotal:', 152, y, { align: 'right' });
  doc.text(formatPEN(datos.subtotal), 190, y, { align: 'right' });

  y += 7;
  doc.text('Envío:', 152, y, { align: 'right' });
  doc.text(datos.shipping === 0 ? 'Gratis' : formatPEN(datos.shipping), 190, y, { align: 'right' });

  y += 4;
  doc.setFillColor(10, 10, 10);
  doc.rect(124, y, 70, 11, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('TOTAL A PAGAR:', 128, y + 7.5);
  doc.text(formatPEN(datos.total), 190, y + 7.5, { align: 'right' });

  // Pie de página
  doc.setTextColor(120, 120, 120);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Gracias por tu compra en Rat. Conserva este comprobante para coordinación de entrega y garantía.', 105, 282, { align: 'center' });

  // Descarga directa del PDF
  doc.save(`${datos.orderCode}-Boleta-Rat.pdf`);
}

function startCountdown() {
  let remaining = 4 * 3600 + 59 * 60 + 59;
  const el = document.getElementById('countdown-timer');
  setInterval(() => {
    if (remaining > 0) remaining--;
    const h = String(Math.floor(remaining / 3600)).padStart(2, '0');
    const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    el.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

document.getElementById('open-cart-btn').addEventListener('click', openCart);
document.getElementById('close-cart-btn').addEventListener('click', closeCart);
document.getElementById('cart-backdrop').addEventListener('click', closeCart);
document.getElementById('show-all-categories-btn').addEventListener('click', () => selectCategory('Todas'));

document.getElementById('clear-cart-btn').addEventListener('click', () => {
  state.cart = [];
  saveCart();
  renderCart();
  showToast('Carrito vaciado');
});

document.getElementById('checkout-whatsapp-btn').addEventListener('click', openCheckoutModal);
document.getElementById('close-checkout-btn').addEventListener('click', closeCheckoutModal);

checkoutBackdrop.addEventListener('click', (e) => {
  if (e.target.id === 'checkout-backdrop') closeCheckoutModal();
});

['buyer-name', 'buyer-doc', 'buyer-receipt', 'buyer-delivery', 'buyer-payment'].forEach((id) => {
  document.getElementById(id).addEventListener('input', renderReceiptPreview);
  document.getElementById(id).addEventListener('change', renderReceiptPreview);
});

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!state.cart.length) return;

  const name = document.getElementById('buyer-name').value.trim();
  const doc = document.getElementById('buyer-doc').value.trim();
  const phone = document.getElementById('buyer-phone').value.trim();
  const receiptType = document.getElementById('buyer-receipt').value;
  const delivery = document.getElementById('buyer-delivery').value;
  const payment = document.getElementById('buyer-payment').value;
  const address = document.getElementById('buyer-address').value.trim();

  const { subtotal, shipping, total } = getCartSummary();
  const orderCode = 'RAT-' + String(Date.now()).slice(-6);
  const fecha = new Date().toLocaleString('es-PE');

  // 1. Genera y descarga automáticamente la boleta en PDF
  generarBoletaPDF({
    orderCode,
    fecha,
    receiptType,
    name,
    doc,
    phone,
    delivery,
    payment,
    address,
    items: state.cart,
    subtotal,
    shipping,
    total
  });

  // 2. Abre WhatsApp con el resumen del pedido
  const itemLines = state.cart.map(
    (item) => `- ${item.qty}x ${item.name} (${formatPEN(item.price)} c/u) = ${formatPEN(item.price * item.qty)}`
  );

  const message = [
    `COMPROBANTE DE PEDIDO - Rat`,
    `N° Orden: ${orderCode}`,
    `Comprobante: ${receiptType}`,
    `Fecha: ${fecha}`,
    `--------------------------------`,
    `Cliente: ${name}`,
    `DNI/RUC: ${doc}`,
    `Celular: ${phone}`,
    `Entrega: ${delivery}`,
    `Dirección: ${address}`,
    `Pago: ${payment}`,
    `--------------------------------`,
    `DETALLE:`,
    ...itemLines,
    `--------------------------------`,
    `Subtotal: ${formatPEN(subtotal)}`,
    `Envío: ${shipping === 0 ? 'Gratis' : formatPEN(shipping)}`,
    `TOTAL A PAGAR: ${formatPEN(total)}`,
    ``,
    `*(Adjunto mi boleta PDF descargada: ${orderCode}-Boleta-Rat.pdf)*`
  ].join('\n');

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  closeCheckoutModal();
  showToast(`Boleta ${orderCode}-Boleta-Rat.pdf descargada`);
  window.open(url, '_blank');
});

document.getElementById('search-input').addEventListener('input', (e) => {
  state.search = e.target.value;
  renderProducts();
});

document.getElementById('sort-select').addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderProducts();
});

document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('hidden');
});

document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.add('hidden');
  });
});

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('contact-feedback').classList.remove('hidden');
  e.target.reset();
});

renderCategories();
renderCategoryPills();
renderProducts();
renderDeals();
renderCart();
startCountdown();
initReveal();