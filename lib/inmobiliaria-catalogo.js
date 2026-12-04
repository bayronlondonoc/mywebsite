/* =============================================================
   INMOBILIARIA — catálogo de propiedades
   La parte de arriba se edita a mano (comodidades, operaciones).
   El bloque de propiedades lo escribe tools/generate-property.js a partir
   de data/properties.json: no se edita a mano.
   ============================================================= */
(function () {
  "use strict";

  window.__INMO__ = {
    /* TRM de respaldo. inmobiliaria.js pide la del día al portal de datos
       abiertos del Gobierno; si no responde usa esta, que el generador
       refresca cada vez que corre. Al dólar del día se le restan 50 pesos
       antes de dividir. */
    trm: { valor: 3517.43, ajuste: -50, fecha: "2026-12-04" },

    /* Operaciones: van SIEMPRE en el filtro, aunque no haya propiedades en
       alguna. También sirven de sello en la tarjeta y en la ficha. */
    operations: [
      { id: "venta",    es: "Venta" },
      { id: "arriendo", es: "Arriendo" },
      { id: "hotelera", es: "Operación hotelera" }
    ],

    /* Comodidades que se pueden filtrar. En el panel solo aparecen las que
       tenga alguna propiedad publicada. Para agregar una nueva se escribe
       aquí y se le pone el id a la propiedad en data/properties.json. */
    amenities: [
      { id: "terraza",     es: "Terraza" },
      { id: "balcon",      es: "Balcón" },
      { id: "jacuzzi",     es: "Jacuzzi" },
      { id: "piscina",     es: "Piscina" },
      { id: "gimnasio",    es: "Gimnasio" },
      { id: "asador",      es: "Zona de asador" },
      { id: "jardin",      es: "Jardín privado" },
      { id: "vista",       es: "Vista panorámica" },
      { id: "ascensor",    es: "Ascensor" },
      { id: "parqueadero", es: "Parqueadero" },
      { id: "deposito",    es: "Cuarto útil" },
      { id: "servicio",    es: "Habitación de servicio" },
      { id: "vestier",     es: "Vestier" },
      { id: "aire",        es: "Aire acondicionado" },
      { id: "amoblado",    es: "Amoblado" },
      { id: "mascotas",    es: "Acepta mascotas" },
      { id: "embalse",     es: "Acceso al embalse" },
      /* Del terreno: el panel las pone aparte, bajo "Terreno". */
      { id: "parcelable",  es: "Permite parcelar",             grupo: "terreno" },
      { id: "turistico",   es: "Apto para proyecto turístico", grupo: "terreno" },
      { id: "frutales",    es: "Árboles frutales",             grupo: "terreno" }
    ],

    /* GENERATED:PROPERTIES:START */
    properties: [
      {
        "slug": "cabanas-llanogrande",
        "estrato": 6,
        "anio": 1994,
        "zone": "Llanogrande",
        "pinned": true,
        "name": "Venta de 3 cabañas turísticas en operación y alta rentabilidad",
        "location": "Llanogrande, Rionegro, Antioquia",
        "type": "Alojamiento turístico",
        "operation": "venta",
        "price": "$1.600.000.000 COP",
        "priceCop": 1600000000,
        "parking": 1,
        "amenities": [
          "jacuzzi",
          "asador",
          "jardin",
          "parqueadero",
          "amoblado"
        ],
        "beds": 3,
        "baths": 3,
        "area": 180,
        "summary": "Casa de alojamiento turístico de tres cabañas en Llanogrande, con negocio de hospedaje activo desde 2024, reputación consolidada en Airbnb y operador profesional en marcha.",
        "intro": "Tres cabañas independientes sobre un mismo lote de 1.200 m² en Llanogrande. Así se ve por dentro.",
        "description": [
          "Tres cabañas privadas conviven dentro de un mismo lote en Llanogrande, cada una con jacuzzi, cocina completa y deck propio — un negocio de hospedaje que ya opera y ya genera caja, no un proyecto por construir.",
          "Casi dos años de operación real respaldan la cifra: reputación consolidada en Airbnb, calendario de reservas activo y un operador profesional que hoy administra el día a día. El nuevo propietario puede tomar el timón desde el primer día — pasivo, con el mismo operador, o asumiendo la administración él mismo.",
          "Las tres cabañas —Comfort, Luxe y Prestige— comparten el mismo lote de 1.200 m² y pueden reservarse por separado o en conjunto como una única casa de hasta 11 huéspedes. A quince minutos del Aeropuerto José María Córdova y a cinco del Club Campestre Llanogrande, en una zona de fincas privadas donde no hay ruido nocturno ni turismo masivo."
        ],
        "features": [
          "Jacuzzi privado en cada cabaña",
          "Cocina completa equipada",
          "Ropa de cama de 300 hilos",
          "Deck y zona de asador por cabaña",
          "Cerradura inteligente (entrada autónoma)",
          "Parqueadero privado",
          "Entorno de fincas privadas, sin ruido nocturno",
          "Política estricta de no-fiestas"
        ],
        "featuresGroups": {
          "internas": [
            "Jacuzzi privado en cada cabaña",
            "Cocina completa equipada",
            "Ropa de cama de 300 hilos",
            "Colchón pillow top",
            "Closet",
            "WiFi de alta velocidad",
            "Zona de trabajo privada"
          ],
          "externas": [
            "Deck y zona de asador por cabaña",
            "Jardines privados",
            "Cerradura inteligente (entrada autónoma)",
            "Parqueadero privado compartido",
            "Entorno de fincas privadas, sin ruido nocturno",
            "Política estricta de no-fiestas"
          ]
        },
        "specs": [
          {
            "label": "Área del lote",
            "value": "1.200 m²"
          },
          {
            "label": "Área construida",
            "value": "180 m²"
          },
          {
            "label": "Unidades",
            "value": "3 cabañas independientes"
          },
          {
            "label": "Año de construcción",
            "value": "1994, reformada por completo antes de abrir en 2024"
          },
          {
            "label": "Estrato",
            "value": "6 — el más alto"
          },
          {
            "label": "Capacidad",
            "value": "8 huéspedes (hasta 11 bajo solicitud)"
          },
          {
            "label": "Registro turístico",
            "value": "RNT 201944"
          },
          {
            "label": "Parqueadero",
            "value": "Privado, dentro del lote"
          },
          {
            "label": "Acceso",
            "value": "Vía pavimentada; últimos 500 m destapados en buen estado"
          },
          {
            "label": "Precio por m² (lote)",
            "value": "$1.333.333 COP"
          }
        ],
        "legal": [
          {
            "label": "Escrituras",
            "value": "Sí, al día y listas para transferencia"
          },
          {
            "label": "Situación jurídica",
            "value": "Construcción legalizada, con predial al día a nombre del propietario"
          },
          {
            "label": "Impuesto predial",
            "value": "$808.016 COP al año"
          },
          {
            "label": "Administración",
            "value": "No aplica — el lote es independiente, no hay unidad cerrada"
          },
          {
            "label": "Reformas",
            "value": "Red hidrosanitaria y red eléctrica nuevas; baños y cocinas actualizados; portón, parqueadero y tanques de agua nuevos"
          },
          {
            "label": "Licencia de construcción",
            "value": "La obra original es de 1994; las reformas fueron mejoras sobre lo existente, sin ampliación, y no requirieron licencia"
          },
          {
            "label": "Forma de pago",
            "value": "100% en dinero — no se reciben permutas"
          },
          {
            "label": "Documentos de estudio",
            "value": "Certificado de libertad, avalúo catastral y estados financieros mes a mes, bajo solicitud"
          }
        ],
        "entorno": [
          {
            "category": "Club y recreación",
            "items": [
              "5 min al Club Campestre Llanogrande"
            ]
          },
          {
            "category": "Comercio y gastronomía",
            "items": [
              "10 min al Mall Jardines y El Complex",
              "5–10 min a Carulla, cafés y restaurantes"
            ]
          },
          {
            "category": "Movilidad",
            "items": [
              "15 min al Aeropuerto Internacional José María Córdova",
              "15 min a San Antonio de Pereira",
              "20 min a La Ceja",
              "45 min a Medellín"
            ]
          },
          {
            "category": "Entorno",
            "items": [
              "Estrato 6, una de las zonas más seguras de Llanogrande",
              "Zona de fincas privadas, habitada todo el año",
              "No es zona de fiestas ni turismo masivo"
            ]
          }
        ],
        "units": [
          {
            "name": "Comfort",
            "summary": "La más acogedora de las tres — ideal para una escapada de pareja, con jacuzzi propio y deck privado frente al jardín.",
            "gallery": [
              "assets/inmobiliaria/cabanas-llanogrande/comfort-dec-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-z1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-sal-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-sal-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-k-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-k-6.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-hab-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-hab-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-hab-4.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-jac-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-jac-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-jac-4.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-ba-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/comfort-dec-2.jpg"
            ]
          },
          {
            "name": "Luxe",
            "summary": "La cabaña insignia: techos altos en madera y guadua, terraza cubierta con jacuzzi y la mejor luz de las tres.",
            "gallery": [
              "assets/inmobiliaria/cabanas-llanogrande/luxe-z1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-dec-5.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-sala-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-sala-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-k-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-k-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-hab-3.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-hab-6.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-hab-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-jac-3.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-jac-4.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-jac-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-dec-7.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-ba-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/luxe-jar-1.jpg"
            ]
          },
          {
            "name": "Prestige",
            "summary": "La más amplia, con sala independiente y una atmósfera cálida pensada para estadías largas.",
            "gallery": [
              "assets/inmobiliaria/cabanas-llanogrande/prestige-dec-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-dec-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-sal-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-sal-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-sal-4.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-k-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-k-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-hab-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-jac-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-jac-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-gar-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-gar-4.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-ba-2.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-ba-1.jpg",
              "assets/inmobiliaria/cabanas-llanogrande/prestige-z3.jpg"
            ]
          }
        ],
        "investment": {
          "badge": "Negocio en operación desde 2024",
          "stats": [
            {
              "value": "41,5%",
              "label": "Ocupación promedio 2025"
            },
            {
              "value": "$136,6M",
              "label": "Facturación bruta COP en 2025 — USD 33.707"
            },
            {
              "value": "$77,5M",
              "label": "Utilidad neta COP en 2025, con el operador administrando"
            },
            {
              "value": "4,8%",
              "label": "Rentabilidad neta anual sobre el precio de venta, sin mover un dedo"
            }
          ],
          "social": [
            {
              "value": "4,94★ / 4,96★ / 4,91★",
              "label": "Calificación por cabaña — 2 con insignia \"Favorito entre huéspedes\""
            },
            {
              "value": "Superanfitrión",
              "label": "Operador profesional, 4 años de anfitrionaje, 524 reseñas acumuladas"
            },
            {
              "value": "244 reseñas",
              "label": "Acumuladas entre las tres cabañas en Airbnb"
            },
            {
              "value": "$808.016 al año",
              "label": "Predial. Sin cuota de administración: el lote es independiente."
            }
          ],
          "note": "Estas cifras salen del estado de resultados mes a mes de 2025, no de una proyección. De los $136,6 millones facturados se descuentan la comisión de administración del 15%, el personal de aseo y los insumos, los servicios públicos, el mantenimiento y el predial: quedan $77,5 millones limpios, que son $6,45 millones al mes. No hay cuota de administración. Tampoco entran en la cuenta el arriendo del lote ni la cuota del crédito de adecuación, que son los dos gastos que hoy carga la operación y que el comprador no va a tener: recibe el terreno en propiedad y las cabañas construidas y dotadas. Los estados financieros mes a mes están disponibles bajo solicitud."
        },
        "projection": {
          "title": "Esta puede ser tu próxima rentabilidad",
          "lead": "El 4,8% de arriba es lo que rindió el negocio en 2025 con el operador administrando y cobrando su 15%, que es el gasto más grande de la operación. El dueño que asuma la administración —calendario, precios y atención al huésped— o contrate un cohost local no paga esa comisión: con esas mismas cifras de 2025, el año habría cerrado en 6,1% neto y de cada $100 facturados le habrían quedado $72. Esta es la estructura de costos completa, tal como se pagó:",
          "costs": [
            {
              "label": "Personal de aseo e insumos",
              "value": "$15.856.032 en todo 2025 — sube y baja con la ocupación"
            },
            {
              "label": "Servicios públicos",
              "value": "≈$1.000.000 al mes — agua, luz, gas e internet"
            },
            {
              "label": "Mantenimiento básico",
              "value": "$500.000 al mes"
            },
            {
              "label": "Mantenimiento mayor",
              "value": "$1.000.000 cada tres meses"
            },
            {
              "label": "Impuesto predial",
              "value": "$808.016 al año"
            },
            {
              "label": "Administración",
              "value": "$0 — el lote es independiente"
            }
          ],
          "total": {
            "value": "$38.664.048",
            "label": "Lo que costó operar las tres cabañas en todo 2025, predial y aseo incluidos, sin la comisión del operador. Contra $136.613.876 facturados en el año, todo lo que entra por encima de esa cifra es tuyo."
          },
          "extra": {
            "title": "Y todavía queda lote",
            "text": "1.200 m² de terreno con apenas 180 m² construidos: el 85% está libre. Una inversión adicional de $50 a $100 millones alcanza para ampliar las cabañas o levantar una cuarta, subiendo la capacidad instalada sin comprar un metro más de tierra. Sujeta a licencia de construcción ante la curaduría de Rionegro."
          },
          "note": "Contra esa base corre tu propia curva de ocupación. El promedio de 2025 fue 41,5%, pero los dos últimos meses del año cerraron en 56,7% y 57,3%, y fueron los dos de mayor facturación: el calendario venía subiendo, no bajando. Sostener un 55% —un nivel que la propiedad ya alcanzó— y administrar uno mismo deja cerca de $133 millones al año, 8,3% neto sobre el precio de venta. Los estados financieros mes a mes están disponibles bajo solicitud para que hagas el número tú mismo."
        },
        "map": "Llanogrande, Rionegro, Antioquia",
        "cover": "assets/inmobiliaria/cabanas-llanogrande/luxe-z1.jpg",
        "heroVideo": "assets/inmobiliaria/cabanas-llanogrande/hero-v3.mp4",
        "gallery": [
          "assets/inmobiliaria/cabanas-llanogrande/luxe-z1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-gar-1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-dec-1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-dec-1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-k-1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-sal-2.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-sal-1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-sala-1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-k-2.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-k-1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-hab-3.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-hab-1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-hab-2.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-jac-3.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-jac-2.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-jac-2.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-jac-4.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-dec-7.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-gar-4.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-dec-5.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-dec-2.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-dec-2.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-ba-1.jpg",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-z3.jpg"
        ]
      },
      {
        "slug": "penthouse-poblado",
        "zone": "El Poblado",
        "name": "Penthouse El Poblado",
        "location": "El Poblado, Medellín, Antioquia",
        "type": "Penthouse",
        "operation": "venta",
        "price": "$2.470.000.000 COP",
        "priceCop": 2470000000,
        "parking": 2,
        "amenities": [
          "terraza",
          "jacuzzi",
          "piscina",
          "gimnasio",
          "asador",
          "vista",
          "ascensor",
          "parqueadero",
          "vestier",
          "aire"
        ],
        "beds": 1,
        "baths": 1,
        "area": 249,
        "summary": "Penthouse de 249 m² en piso 21 de El Poblado, con 100 m² de terraza, jacuzzi frente al skyline, jardines interiores y acabados en madera y piedra. Uso exclusivamente residencial.",
        "intro": "Un penthouse de un solo dormitorio pensado como casa de adulto: piso 21, doble altura en el acceso, la zona social entera abierta sobre El Poblado y una terraza de 100 m² con jacuzzi mirando la montaña.",
        "description": [
          "Se entra por un vacío a doble altura. Del techo cuelga un racimo de lámparas esféricas en vidrio espejado y la escalera interior va forrada en listones de roble que siguen subiendo por el muro. Es la única antesala del apartamento: dos pasos después ya se está en la zona social, sin corredores intermedios.",
          "La zona social es un solo volumen de piso en roble claro, vigas negras a la vista e iluminación en riel. Al fondo, ventanales de piso a techo en esquina abren sobre El Poblado y la cordillera. Un muro completo de biblioteca en roble —con cava de vinos integrada— separa el comedor de la cocina sin cerrarla: mesa ovalada en mármol para seis, isla en grafito, salpicadero en madera ranurada y barra de desayuno en roble con bancos. Dos jardines interiores plantados detrás de vidrio, con palmas, cícadas, canto rodado y luz rasante, entran a la sala y al dormitorio.",
          "La zona privada es una sola, pero generosa: el dormitorio resuelve el cabecero como muro completo en madera ranurada, con cama baja sobre plataforma de roble, credenzas flotantes a lado y lado, aire acondicionado y ventanal en esquina sobre la ciudad. Comunica con un vestier amplio de puertas en espejo bronce y entrepaños en roble iluminados, y con el baño: dos lavamanos ovalados en piedra sobre mesón claro, espejo de pared a pared y ducha con mampara de vidrio.",
          "La terraza son 100 m² en piedra oscura bajo vigas negras, con jacuzzi frente al skyline y la montaña, cocina exterior con asador a gas, poceta y mesón en piedra, solárium con asoleadoras en madera, zona de estar y siembra tropical densa en jardineras corridas. El edificio suma piscina, jacuzzi, coworking y gimnasio, y la unidad tiene dos parqueaderos en paralelo. Es un edificio estrictamente residencial: el reglamento no permite rentas cortas tipo Airbnb. El precio es negociable."
        ],
        "features": [
          "Terraza de 100 m² con jacuzzi",
          "Cocina exterior con asador a gas",
          "Doble altura en el acceso",
          "Dos jardines interiores iluminados",
          "Muro de biblioteca en roble con cava",
          "Vestier amplio con puertas en espejo",
          "Ventanales de piso a techo en esquina",
          "Dos parqueaderos en paralelo"
        ],
        "featuresGroups": {
          "internas": [
            "Piso en roble claro",
            "Vigas a la vista e iluminación en riel",
            "Cocina en grafito con isla y barra en roble",
            "Salpicadero y muros en madera ranurada",
            "Muro de biblioteca con cava de vinos",
            "Cabecero en madera ranurada de muro completo",
            "Vestier iluminado con puertas en espejo bronce",
            "Baño con doble lavamanos en piedra",
            "Aire acondicionado en la habitación"
          ],
          "externas": [
            "Terraza de 100 m² en piedra oscura",
            "Jacuzzi frente al skyline y la montaña",
            "Cocina exterior con asador a gas, poceta y mesón",
            "Solárium con asoleadoras en madera",
            "Jardineras corridas con siembra tropical",
            "Jardines interiores detrás de vidrio",
            "Piscina, jacuzzi, coworking y gimnasio en el edificio",
            "Dos parqueaderos en paralelo"
          ]
        },
        "specs": [
          {
            "label": "Área total",
            "value": "249 m²"
          },
          {
            "label": "Terraza",
            "value": "100 m² con jacuzzi"
          },
          {
            "label": "Piso",
            "value": "21, con ascensor"
          },
          {
            "label": "Habitaciones",
            "value": "1"
          },
          {
            "label": "Baños",
            "value": "1 privado"
          },
          {
            "label": "Parqueaderos",
            "value": "2 en paralelo"
          },
          {
            "label": "Zonas comunes",
            "value": "Piscina, jacuzzi, coworking y gimnasio"
          },
          {
            "label": "Uso",
            "value": "Residencial — no se permiten rentas cortas"
          },
          {
            "label": "Precio",
            "value": "Negociable"
          }
        ],
        "legal": [
          {
            "label": "Administración",
            "value": "$1.339.348 COP al mes"
          },
          {
            "label": "Impuesto predial",
            "value": "$10.000.000 COP al año"
          },
          {
            "label": "Uso permitido",
            "value": "Solo residencial. El reglamento no permite rentas cortas (Airbnb)."
          },
          {
            "label": "Forma de pago",
            "value": "Contado o con crédito hipotecario aprobado"
          }
        ],
        "map": "El Poblado, Medellín, Antioquia",
        "cover": "assets/inmobiliaria/penthouse-poblado/pp-jacuzzi-1.jpg",
        "gallery": [
          "assets/inmobiliaria/penthouse-poblado/pp-jacuzzi-1.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-terraza-1.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-sala-1.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-comedor-1.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-habitacion-1.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-terraza-2.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-terraza-cocina.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-terraza-solarium.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-sala-2.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-sala-3.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-sala-4.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-sala-5.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-sala-6.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-comedor-2.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-cocina-1.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-cocina-2.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-habitacion-2.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-habitacion-3.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-vestier.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-bano.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-jardin-1.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-jardin-2.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-doble-altura.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-entrada.jpg",
          "assets/inmobiliaria/penthouse-poblado/pp-parqueaderos.jpg"
        ]
      },
      {
        "slug": "penthouse-esmeraldal-jacuzzi",
        "zone": "Envigado",
        "name": "Penthouse con terraza y jacuzzi",
        "location": "Loma El Esmeraldal, Envigado, Antioquia",
        "type": "Penthouse",
        "operation": "venta",
        "price": "$2.898.534.520 COP",
        "priceCop": 2898534520,
        "parking": 4,
        "amenities": [
          "terraza",
          "jacuzzi",
          "vista",
          "ascensor",
          "parqueadero",
          "deposito",
          "servicio",
          "vestier"
        ],
        "beds": 3,
        "baths": 5,
        "area": 361,
        "summary": "Apartamento de 289 m² con 73 m² de terraza y jacuzzi en la Loma El Esmeraldal, Envigado. Tres habitaciones más servicio, cinco baños y cuatro parqueaderos, con el valle de Aburrá de frente.",
        "intro": "Trescientos sesenta y un metros cuadrados entre interior y terraza, con jacuzzi al aire libre, cocina abierta en piedra y madera, y ventanales de esquina sobre Envigado y la montaña.",
        "description": [
          "La planta social son 289 m² que se recorren sin tropiezos: el salón, el comedor y la cocina comparten un mismo piso en porcelanato claro de gran formato y terminan contra un ventanal corredizo que abre la casa entera a la terraza. En la esquina, dos paños de vidrio de piso a techo se encuentran sin columna y dejan el valle de Aburrá y la montaña dentro del apartamento.",
          "La cocina es el centro de la vivienda y está resuelta como mueble de exhibición: isla larga en piedra veteada con frente en madera, cooktop a gas integrado, campana cilíndrica negra suspendida, torre de hornos empotrada y alacena alta en vidrio ahumado. Al otro lado, una barra en L con salpicadero en el mismo mármol y una zona húmeda independiente para el trabajo pesado.",
          "Son tres habitaciones más una de servicio y cinco baños. La principal tiene piso en madera, ventanal corrido sobre la jardinera y baño abierto: bañera exenta, ducha con mampara, muros en mármol de veta gruesa y doble lavamanos tipo vasija en acabado dorado sobre mueble en madera oscura. El vestier va en roble claro con entrepaños abiertos, y las demás habitaciones repiten piso en madera, closet integrado y baño propio.",
          "La terraza son 73 m² con jacuzzi empotrado en el piso, rodeado de jardineras con heliconias y platanillos que hacen de cortina verde. Corre a lo largo de la fachada y desde ella se ve el edificio como es: un volumen con jardines colgantes en cada balcón, en pleno bosque de la Loma El Esmeraldal. El apartamento incluye cuatro parqueaderos y un cuarto útil."
        ],
        "features": [
          "Jacuzzi en la terraza",
          "Terraza de 73 m²",
          "Ventanales de esquina sin columna",
          "Cocina con isla en piedra veteada",
          "Baño principal con bañera exenta",
          "Habitación de servicio independiente",
          "Cuatro parqueaderos",
          "Cuarto útil"
        ],
        "featuresGroups": {
          "internas": [
            "Porcelanato claro de gran formato en zona social",
            "Piso en madera en las habitaciones",
            "Isla en piedra veteada con frente en madera",
            "Cooktop a gas y torre de hornos empotrada",
            "Campana cilíndrica y alacena en vidrio ahumado",
            "Bañera exenta y ducha con mampara",
            "Doble lavamanos en acabado dorado",
            "Vestier en roble con entrepaños abiertos",
            "Cinco baños, uno por habitación"
          ],
          "externas": [
            "Terraza de 73 m² a lo largo de la fachada",
            "Jacuzzi empotrado en el piso",
            "Jardineras con heliconias y platanillos",
            "Ventanal corredizo de piso a techo",
            "Vista al valle de Aburrá y la montaña",
            "Fachada con jardines colgantes",
            "Cuatro parqueaderos",
            "Cuarto útil"
          ]
        },
        "specs": [
          {
            "label": "Área total",
            "value": "361 m²"
          },
          {
            "label": "Terraza",
            "value": "73 m² con jacuzzi"
          },
          {
            "label": "Área construida",
            "value": "289 m²"
          },
          {
            "label": "Habitaciones",
            "value": "3, más una de servicio"
          },
          {
            "label": "Baños",
            "value": "5"
          },
          {
            "label": "Parqueaderos",
            "value": "4"
          },
          {
            "label": "Cuarto útil",
            "value": "1"
          },
          {
            "label": "Sector",
            "value": "Loma El Esmeraldal, Envigado"
          }
        ],
        "map": "Loma El Esmeraldal, Envigado, Antioquia",
        "cover": "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-jacuzzi.jpg",
        "gallery": [
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-jacuzzi.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-salon-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-cocina-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-terraza-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-bano-principal-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-salon-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-salon-3.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-salon-4.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-cocina-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-cocina-3.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-habitacion-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-habitacion-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-habitacion-3.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-habitacion-4.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-bano-principal-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-bano-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-bano-3.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-vestier.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-hall.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-jacuzzi/pej-fachada.jpg"
        ]
      },
      {
        "slug": "penthouse-esmeraldal-terraza",
        "zone": "Envigado",
        "name": "Penthouse con terraza",
        "location": "Loma El Esmeraldal, Envigado, Antioquia",
        "type": "Penthouse",
        "operation": "venta",
        "price": "$1.863.521.695 COP",
        "priceCop": 1863521695,
        "parking": 3,
        "amenities": [
          "terraza",
          "asador",
          "vista",
          "ascensor",
          "parqueadero",
          "deposito",
          "vestier"
        ],
        "beds": 2,
        "baths": 3,
        "area": 229,
        "summary": "147 m² construidos y 81 m² de terraza con pérgola y asador a gas en la Loma El Esmeraldal, Envigado: 229 m² en total, dos habitaciones, tres baños, tres parqueaderos y cuarto útil.",
        "intro": "La terraza es la mitad del plan: 81 metros resueltos como comedor exterior, con pérgola en acero y vidrio, asador a gas empotrado y el bosque de la Loma El Esmeraldal por delante. Adentro, 147 metros de un solo espacio en madera.",
        "description": [
          "La terraza son 81 m² pensados para comer afuera: pérgola en acero y vidrio que filtra el sol, muro en ladrillo a la vista, asador a gas empotrado y una baranda metálica que no le quita nada a la vista sobre los árboles y la ciudad. Con los 147 m² construidos, la vivienda suma 229 m².",
          "Adentro, la zona social es un solo espacio en piso de madera con el ventanal corredizo abierto de lado a lado. La cocina va en madera clara de piso a techo, con isla y barra, iluminación bajo mueble, lámparas colgantes negras y cooktop a gas. El salón queda contra la terraza y las jardineras interiores, sembradas con platanillos, entran por los ventanales.",
          "La zona privada son dos habitaciones y tres baños. El vestier principal es un pasillo completo con entrepaños y barras en roble a lado y lado; los baños repiten el mueble en madera con mesón claro, espejo de pared a pared y luz indirecta.",
          "Desde la terraza se ve la fachada del edificio con sus jardines colgantes y la vegetación sembrada en jardineras corridas. La vivienda incluye tres parqueaderos y un cuarto útil."
        ],
        "features": [
          "Terraza de 81 m² con pérgola",
          "Asador a gas empotrado",
          "Cocina en madera con isla y barra",
          "Vestier principal tipo pasillo",
          "Ventanal corredizo de lado a lado",
          "Jardineras interiores sembradas",
          "Tres parqueaderos",
          "Cuarto útil"
        ],
        "featuresGroups": {
          "internas": [
            "Piso en madera en toda la vivienda",
            "Cocina en madera clara de piso a techo",
            "Isla con barra e iluminación bajo mueble",
            "Cooktop a gas y lámparas colgantes",
            "Vestier tipo pasillo en roble",
            "Baños con mueble en madera y mesón claro",
            "Espejos de pared a pared con luz indirecta",
            "Tres baños",
            "Jardineras interiores con platanillos"
          ],
          "externas": [
            "Terraza de 81 m² a lo largo de la fachada",
            "Pérgola en acero y vidrio",
            "Asador a gas empotrado en muro de ladrillo",
            "Jardineras corridas con siembra tropical",
            "Vista al bosque y a la ciudad",
            "Fachada con jardines colgantes",
            "Tres parqueaderos",
            "Cuarto útil"
          ]
        },
        "specs": [
          {
            "label": "Área total",
            "value": "229 m²"
          },
          {
            "label": "Área construida",
            "value": "147 m²"
          },
          {
            "label": "Terraza",
            "value": "81 m² con pérgola y asador"
          },
          {
            "label": "Habitaciones",
            "value": "2"
          },
          {
            "label": "Baños",
            "value": "3"
          },
          {
            "label": "Parqueaderos",
            "value": "3"
          },
          {
            "label": "Cuarto útil",
            "value": "1"
          },
          {
            "label": "Sector",
            "value": "Loma El Esmeraldal, Envigado"
          }
        ],
        "map": "Loma El Esmeraldal, Envigado, Antioquia",
        "cover": "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-terraza-1.jpg",
        "gallery": [
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-terraza-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-cocina-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-terraza-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-salon-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-terraza-3.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-terraza-4.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-cocina-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-cocina-3.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-habitacion-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-habitacion-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-vestier-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-vestier-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-bano-1.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-bano-2.jpg",
          "assets/inmobiliaria/penthouse-esmeraldal-terraza/pet-bano-3.jpg"
        ]
      },
      {
        "slug": "apartamento-esmeraldal-vista",
        "zone": "Envigado",
        "name": "Apartamento con vista al valle",
        "location": "Loma El Esmeraldal, Envigado, Antioquia",
        "type": "Apartamento",
        "operation": "venta",
        "price": "$998.453.100 COP",
        "priceCop": 998453100,
        "parking": 2,
        "amenities": [
          "balcon",
          "vista",
          "ascensor",
          "parqueadero",
          "deposito"
        ],
        "beds": 2,
        "baths": 2,
        "area": 78,
        "summary": "Apartamento de 78 m² con dos habitaciones, dos baños, balcón sobre el valle de Aburrá y dos parqueaderos, en la Loma El Esmeraldal, Envigado.",
        "intro": "Setenta y ocho metros bien resueltos: zona social corrida hasta el balcón, cocina abierta en madera y las dos habitaciones mirando a jardineras sembradas, con la montaña de fondo.",
        "description": [
          "La zona social es un solo tramo en piso de madera que arranca en la cocina y termina en el balcón. El ventanal corredizo ocupa el ancho completo, de modo que el salón y el comedor trabajan como una sola pieza con el exterior; desde el sofá se ve el bosque de la quebrada, los techos en ladrillo del sector y la cordillera al fondo.",
          "La cocina va abierta al salón, en madera clara de piso a techo, con mesón continuo, cooktop a gas, lavaplatos bajo ventana y una barra que hace de comedor diario y de separación con la sala. Los electrodomésticos quedan empotrados y no rompen la línea del mueble.",
          "Son dos habitaciones y dos baños. Las dos habitaciones abren a ventanales de piso a techo con jardineras sembradas de palmas al otro lado del vidrio, de manera que la vista nunca da contra un muro vecino. El closet principal es de piso a techo en madera y los baños llevan mueble en madera, mesón claro y espejo grande con luz indirecta.",
          "El balcón corre a lo largo de la fachada, con baranda metálica y piso continuo con el interior. Desde este piso se aprecia lo que rodea al edificio: la Loma El Esmeraldal es un sector de ladera, con bosque y quebradas entre las torres. El apartamento incluye dos parqueaderos y un cuarto útil."
        ],
        "features": [
          "Balcón con vista al valle de Aburrá",
          "Ventanal corredizo de ancho completo",
          "Cocina abierta en madera con barra",
          "Jardineras sembradas frente a las habitaciones",
          "Closet de piso a techo",
          "Dos parqueaderos",
          "Cuarto útil",
          "Proyecto de obra nueva"
        ],
        "featuresGroups": {
          "internas": [
            "Piso en madera en toda la vivienda",
            "Cocina abierta en madera clara",
            "Mesón continuo con cooktop a gas",
            "Barra de comedor diario",
            "Electrodomésticos empotrados",
            "Closet de piso a techo en madera",
            "Baños con mueble en madera y mesón claro",
            "Espejos grandes con luz indirecta"
          ],
          "externas": [
            "Balcón a lo largo de la fachada",
            "Vista al valle de Aburrá y la cordillera",
            "Jardineras sembradas con palmas",
            "Ventanales de piso a techo",
            "Entorno de ladera con bosque y quebradas",
            "Dos parqueaderos",
            "Cuarto útil"
          ]
        },
        "specs": [
          {
            "label": "Área",
            "value": "78 m²"
          },
          {
            "label": "Habitaciones",
            "value": "2"
          },
          {
            "label": "Baños",
            "value": "2"
          },
          {
            "label": "Balcón",
            "value": "Con vista al valle"
          },
          {
            "label": "Parqueaderos",
            "value": "2"
          },
          {
            "label": "Cuarto útil",
            "value": "1"
          },
          {
            "label": "Sector",
            "value": "Loma El Esmeraldal, Envigado"
          }
        ],
        "map": "Loma El Esmeraldal, Envigado, Antioquia",
        "cover": "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-salon-1.jpg",
        "gallery": [
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-salon-1.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-salon-2.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-balcon.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-entorno.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-habitacion-1.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-habitacion-2.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-cocina-1.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-cocina-2.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-closet.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-bano-1.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-bano-2.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-hall.jpg",
          "assets/inmobiliaria/apartamento-esmeraldal-vista/aev-proyecto.jpg"
        ]
      },
      {
        "slug": "apartaestudio-esmeraldal",
        "zone": "Envigado",
        "name": "Apartaestudio de gran formato",
        "location": "Loma El Esmeraldal, Envigado, Antioquia",
        "type": "Apartaestudio",
        "operation": "venta",
        "price": "$764.896.000 COP",
        "priceCop": 764896000,
        "parking": 2,
        "amenities": [
          "vista",
          "ascensor",
          "parqueadero",
          "deposito",
          "vestier"
        ],
        "beds": 1,
        "baths": 2,
        "area": 60,
        "summary": "Apartamento de 60 m² con una habitación, dos baños, vestier y dos parqueaderos, en la Loma El Esmeraldal, Envigado. Cocina abierta con isla y ventanal a la montaña.",
        "intro": "Sesenta metros para una persona o una pareja, con la cocina como protagonista: isla larga con cooktop a gas, lavavajillas y un ventanal corrido que da al bosque y a la montaña.",
        "description": [
          "El apartamento se organiza alrededor de la cocina, que es más grande de lo que se esperaría en 60 m². La isla es larga, en madera clara con mesón gris continuo, y lleva el cooktop a gas incorporado; enfrente queda la zona húmeda con lavaplatos bajo alacena, lavavajillas y horno empotrado. Dos lámparas colgantes negras marcan la barra y la iluminación bajo mueble deja el mesón limpio de sombras.",
          "El salón-comedor comparte espacio con la cocina en un solo piso de madera. El ventanal corredizo ocupa un paño completo y da a una jardinera sembrada con heliconias: detrás se ven los árboles del sector y la cordillera, sin edificios vecinos de por medio.",
          "La habitación es una sola, con acceso directo al vestier —un cuarto propio en madera, con entrepaños abiertos y barras— y al baño principal, que tiene mueble en madera con mesón claro, espejo de pared a pared y ducha con mampara. El segundo baño queda del lado social, lo que permite recibir sin abrir la zona privada.",
          "Toda la carpintería es la misma en todo el edificio: madera clara de piso a techo, tiradores negros y luz indirecta. El apartamento incluye dos parqueaderos y un cuarto útil."
        ],
        "features": [
          "Cocina abierta con isla larga",
          "Cooktop a gas y lavavajillas",
          "Vestier independiente",
          "Segundo baño en la zona social",
          "Ventanal corredizo a jardinera sembrada",
          "Vista al bosque y a la cordillera",
          "Dos parqueaderos",
          "Cuarto útil"
        ],
        "featuresGroups": {
          "internas": [
            "Piso en madera en toda la vivienda",
            "Isla en madera con mesón gris continuo",
            "Cooktop a gas, horno y lavavajillas empotrados",
            "Barra con lámparas colgantes",
            "Iluminación bajo mueble",
            "Vestier en madera con entrepaños y barras",
            "Baño principal con ducha con mampara",
            "Espejos de pared a pared",
            "Carpintería de piso a techo con tiradores negros"
          ],
          "externas": [
            "Ventanal corredizo de paño completo",
            "Jardinera sembrada con heliconias",
            "Vista despejada al bosque y la montaña",
            "Entorno de ladera en la Loma El Esmeraldal",
            "Dos parqueaderos",
            "Cuarto útil"
          ]
        },
        "specs": [
          {
            "label": "Área",
            "value": "60 m²"
          },
          {
            "label": "Habitaciones",
            "value": "1"
          },
          {
            "label": "Baños",
            "value": "2"
          },
          {
            "label": "Vestier",
            "value": "Independiente"
          },
          {
            "label": "Parqueaderos",
            "value": "2"
          },
          {
            "label": "Cuarto útil",
            "value": "1"
          },
          {
            "label": "Sector",
            "value": "Loma El Esmeraldal, Envigado"
          }
        ],
        "map": "Loma El Esmeraldal, Envigado, Antioquia",
        "cover": "assets/inmobiliaria/apartaestudio-esmeraldal/ae-cocina-1.jpg",
        "gallery": [
          "assets/inmobiliaria/apartaestudio-esmeraldal/ae-cocina-1.jpg",
          "assets/inmobiliaria/apartaestudio-esmeraldal/ae-ventanal.jpg",
          "assets/inmobiliaria/apartaestudio-esmeraldal/ae-cocina-2.jpg",
          "assets/inmobiliaria/apartaestudio-esmeraldal/ae-salon-1.jpg",
          "assets/inmobiliaria/apartaestudio-esmeraldal/ae-cocina-3.jpg",
          "assets/inmobiliaria/apartaestudio-esmeraldal/ae-habitacion.jpg",
          "assets/inmobiliaria/apartaestudio-esmeraldal/ae-vestier.jpg",
          "assets/inmobiliaria/apartaestudio-esmeraldal/ae-bano-1.jpg",
          "assets/inmobiliaria/apartaestudio-esmeraldal/ae-bano-2.jpg"
        ]
      },
      {
        "slug": "casa-las-palmas",
        "zone": "Las Palmas",
        "name": "Casa de dos niveles en Las Palmas",
        "location": "Vía Las Palmas, Medellín, Antioquia",
        "type": "Casa",
        "operation": "venta",
        "price": "$1.750.000.000 COP",
        "priceCop": 1750000000,
        "parking": 2,
        "amenities": [
          "terraza",
          "jacuzzi",
          "vista",
          "parqueadero",
          "servicio"
        ],
        "beds": 4,
        "baths": 4,
        "area": 268,
        "summary": "Casa de dos pisos con 267,65 m² construidos sobre la vía Las Palmas, en Medellín: cuatro habitaciones, estudio tipo biblioteca, jacuzzi en la principal, terraza con vista a la ciudad y portería 24 horas.",
        "intro": "Doscientos sesenta y siete metros repartidos en dos niveles, con pisos en mármol, arcos, biblioteca en madera y una terraza que se abre sobre el valle. Vía Las Palmas al frente y el centro de Medellín a la vista.",
        "description": [
          "La casa se organiza alrededor de un hall de doble altura con escalera en mármol y baranda en hierro forjado. Desde ahí se reparte la zona social del primer nivel: sala, comedor y un salón de arcos que termina en el ventanal de la terraza. Los pisos son en mármol claro con guardaescoba en madera, y las alturas son las de una casa hecha para recibir.",
          "La cocina es integral, amplia, con mesón en piedra, horno y cooktop empotrados y carpintería blanca de piso a techo. Trabaja con la zona de ropa y con el cuarto de empleada con baño propio, de manera que el servicio queda resuelto sin cruzarse con la zona social.",
          "Son cuatro habitaciones grandes en el segundo nivel, todas con clóset y ventanal, más un estudio tipo biblioteca con carpintería en madera de piso a techo: el mejor cuarto de la casa para trabajar en serio. La alcoba principal tiene jacuzzi en el baño. En total son cuatro baños.",
          "La terraza es lo que termina de explicar el precio: piso en ladrillo, baranda en hierro y la ciudad enfrente, con las torres de El Poblado y la cordillera al fondo. Hay además un solárium cubierto con techo en vidrio, parqueaderos paralelos para dos carros, y la unidad tiene portería y vigilancia 24 horas."
        ],
        "features": [
          "Terraza con vista a la ciudad",
          "Jacuzzi en la alcoba principal",
          "Estudio tipo biblioteca en madera",
          "Cocina integral con mesón en piedra",
          "Cuarto de empleada con baño",
          "Zona de ropa independiente",
          "Parqueaderos paralelos para dos carros",
          "Portería y vigilancia 24 horas"
        ],
        "featuresGroups": {
          "internas": [
            "Pisos en mármol claro con guardaescoba en madera",
            "Hall de doble altura con escalera en mármol",
            "Baranda en hierro forjado",
            "Salón de arcos con ventanal a la terraza",
            "Cocina integral blanca de piso a techo",
            "Horno y cooktop empotrados",
            "Biblioteca en madera de piso a techo",
            "Jacuzzi en el baño principal",
            "Cuatro habitaciones con clóset y ventanal"
          ],
          "externas": [
            "Terraza en ladrillo con baranda en hierro",
            "Vista a las torres de El Poblado y la cordillera",
            "Solárium cubierto con techo en vidrio",
            "Fachada en ladrillo a la vista con balcón",
            "Antejardín sembrado",
            "Parqueaderos paralelos para dos carros",
            "Portería y vigilancia 24 horas",
            "Sobre la vía Las Palmas, con conexión directa al aeropuerto"
          ]
        },
        "specs": [
          {
            "label": "Área construida",
            "value": "267,65 m²"
          },
          {
            "label": "Habitaciones",
            "value": "4 + servicio"
          },
          {
            "label": "Baños",
            "value": "4"
          },
          {
            "label": "Niveles",
            "value": "2"
          },
          {
            "label": "Jacuzzi",
            "value": "En la alcoba principal"
          },
          {
            "label": "Parqueaderos",
            "value": "2 paralelos"
          },
          {
            "label": "Vigilancia",
            "value": "Portería 24 horas"
          },
          {
            "label": "Sector",
            "value": "Vía Las Palmas, Medellín"
          }
        ],
        "map": "Vía Las Palmas, Medellín, Antioquia",
        "cover": "assets/inmobiliaria/casa-las-palmas/clp-fachada.jpg",
        "gallery": [
          "assets/inmobiliaria/casa-las-palmas/clp-fachada.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-terraza-1.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-terraza-2.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-salon-1.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-salon-2.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-comedor.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-cocina-1.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-cocina-2.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-estudio-1.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-estudio-2.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-jacuzzi.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-bano.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-escalera.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-habitacion-1.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-habitacion-2.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-solarium.jpg",
          "assets/inmobiliaria/casa-las-palmas/clp-parqueadero.jpg"
        ]
      },
      {
        "slug": "casa-campestre-el-retiro",
        "adminCop": 878000,
        "zone": "El Retiro",
        "name": "Casa campestre contemporánea en El Retiro",
        "location": "El Retiro, Oriente Antioqueño, Antioquia",
        "type": "Casa campestre",
        "operation": "venta",
        "price": "$2.850.000.000 COP",
        "priceCop": 2850000000,
        "parking": 5,
        "amenities": [
          "terraza",
          "balcon",
          "jacuzzi",
          "asador",
          "jardin",
          "vista",
          "parqueadero",
          "servicio",
          "vestier",
          "amoblado"
        ],
        "beds": 4,
        "baths": 5,
        "area": 300,
        "summary": "Casa campestre de arquitectura minimalista contemporánea en El Retiro: 300 m² construidos sobre un lote de 2.500 m², cuatro habitaciones con baño y vestier privados, dos salas con chimenea, salón de juegos, casita bar y vista panorámica.",
        "intro": "Dos niveles de ventanales, piedra y madera sobre 2.500 metros de lote sembrado. Adentro, chimeneas encendidas y doble altura; afuera, la montaña del Oriente antioqueño sin nada que la interrumpa.",
        "description": [
          "La casa es contemporánea de verdad: volúmenes limpios, muro en piedra que sube los dos niveles y ventanales de piso a techo que dejan entrar el lote entero. La zona social es de doble altura, con la chimenea a gas en el muro de piedra y la escalera en madera y metal cruzando el vacío. Desde el sofá se ve el jardín, la montaña y el cielo.",
          "Hay dos salas con chimenea a gas, comedor con salida a terraza abierta y cocina abierta estilo americano con isla, mesón en superficie oscura y electrodomésticos en acero. La zona de oficios va independiente, y el salón de juegos tiene su propio baño, de modo que la casa puede estar llena de gente sin que se sienta.",
          "Son cuatro habitaciones amplias, todas con baño privado y vestier. La principal tiene jacuzzi, balcón y un vestier grande; hay además una habitación auxiliar en el primer nivel, que es la que resuelve las visitas y a quien ya no quiere subir escaleras. En total son cinco baños.",
          "Afuera están el patio y las zonas verdes, la casita bar independiente, el parqueadero cubierto y espacio para cuatro o cinco vehículos adicionales. También hay casa para mayordomo. La administración es de $878.000 mensuales e incluye el servicio de acueducto."
        ],
        "features": [
          "Lote de 2.500 m² con zonas verdes",
          "Cuatro habitaciones con baño y vestier privados",
          "Principal con jacuzzi, balcón y vestier",
          "Dos salas con chimenea a gas",
          "Cocina abierta estilo americano",
          "Salón de juegos con baño independiente",
          "Casita bar independiente",
          "Casa para mayordomo",
          "Parqueadero cubierto y espacio para 4 o 5 vehículos más"
        ],
        "featuresGroups": {
          "internas": [
            "Doble altura en la zona social",
            "Muro en piedra de dos niveles con chimenea a gas",
            "Escalera en madera y metal",
            "Ventanales de piso a techo",
            "Cocina abierta con isla y mesón oscuro",
            "Zona de oficios independiente",
            "Habitación auxiliar en el primer nivel",
            "Todas las habitaciones con baño privado y vestier",
            "Jacuzzi en la alcoba principal",
            "Acabados de lujo y excelente iluminación natural"
          ],
          "externas": [
            "Lote de 2.500 m² sembrado",
            "Vista panorámica a la montaña",
            "Comedor con terraza abierta",
            "Balcón en la alcoba principal",
            "Patio y amplias zonas verdes",
            "Casita bar independiente",
            "Casa para mayordomo",
            "Parqueadero cubierto",
            "Espacio para 4 o 5 vehículos adicionales",
            "Administración de $878.000 mensuales, con acueducto incluido"
          ]
        },
        "specs": [
          {
            "label": "Área construida",
            "value": "300 m²"
          },
          {
            "label": "Área del lote",
            "value": "2.500 m²"
          },
          {
            "label": "Habitaciones",
            "value": "4, todas con baño y vestier"
          },
          {
            "label": "Baños",
            "value": "5"
          },
          {
            "label": "Niveles",
            "value": "2"
          },
          {
            "label": "Parqueaderos",
            "value": "Cubierto + 4 o 5 vehículos"
          },
          {
            "label": "Sector",
            "value": "El Retiro, Oriente Antioqueño"
          }
        ],
        "map": "El Retiro, Oriente Antioqueño, Antioquia",
        "cover": "assets/inmobiliaria/casa-campestre-el-retiro/ccr-fachada.jpg",
        "gallery": [
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-fachada.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-salon-1.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-chimenea.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-salon-2.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-doble-altura.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-comedor.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-cocina.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-habitacion-1.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-jacuzzi.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-habitacion-2.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-habitacion-3.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-habitacion-4.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-balcon.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-nivel-2.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-escalera.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-entrada.jpg",
          "assets/inmobiliaria/casa-campestre-el-retiro/ccr-jardin.jpg"
        ]
      },
      {
        "slug": "casa-la-ceja",
        "adminCop": 361000,
        "estrato": 4,
        "zone": "La Ceja",
        "name": "Casa moderna de dos niveles en La Ceja",
        "location": "La Ceja, Oriente Antioqueño, Antioquia",
        "type": "Casa",
        "operation": "venta",
        "price": "$840.000.000 COP",
        "priceCop": 840000000,
        "parking": 1,
        "amenities": [
          "balcon",
          "gimnasio",
          "parqueadero",
          "vestier"
        ],
        "beds": 3,
        "baths": 3,
        "summary": "Casa moderna de dos niveles en La Ceja, con tres habitaciones, tres baños, patio interior cubierto por una pérgola automática de vidrio, estudio en el segundo nivel y garaje interno. Unidad cerrada con portería 24 horas, gimnasio y salón social.",
        "intro": "Una sola pieza continua en el primer nivel —patio, sala, comedor y cocina—, bajo una cubierta de vidrio que se abre con un botón. Arriba, vigas de madera a la vista, un estudio abierto y un balcón sobre la calle.",
        "description": [
          "El primer nivel es un solo espacio: el patio interior, la sala, el comedor y la cocina corren sin puertas de por medio, con un muro largo en microcemento y una jardinera sembrada que atraviesa la casa. La luz baja desde arriba, porque el patio es de doble altura y está cubierto por una pérgola automática de vidrio que se abre cuando hace sol y se cierra cuando llueve. Eso es lo que hace que la casa se sienta fresca, abierta y acogedora al mismo tiempo.",
          "La cocina es integral, con isla y cubierta en cuarzo, cooktop vitrocerámico, campana sobre la isla, horno empotrado y lavavajillas eléctrico incorporado. Al lado quedan la alacena y la zona de ropas, resueltas en el patio interior, con instalación de gas. Los pisos son en porcelanato.",
          "La escalera es flotante, en madera y con baranda en vidrio, y sube a un segundo nivel de vigas a la vista. Son tres habitaciones: la principal con vestier y balcón a la calle, y dos más con clóset y ventanal. Los tres baños van enchapados de piso a techo, con ducha en vidrio, mueble flotante en madera y lavamanos de vasija. En la zona común del segundo piso hay un estudio con escritorio y mueble superior en madera: un puesto de trabajo de verdad, sin sacrificar una habitación.",
          "La casa está dentro de una unidad cerrada con portería 24 horas, salón social, gimnasio, hermosos espejos de agua y vías internas en excelente estado. Tiene garaje interno. La administración es de $361.000 mensuales y el predial de $250.000 al mes. Estrato 4."
        ],
        "features": [
          "Patio interior con pérgola automática de vidrio",
          "Espacio integrado entre cocina, sala, comedor y patio",
          "Cocina integral con isla y lavavajillas incorporado",
          "Alcoba principal con vestier y balcón a la calle",
          "Estudio en la zona común del segundo nivel",
          "Pisos en porcelanato e instalación de gas",
          "Garaje interno",
          "Portería 24 horas, gimnasio y salón social"
        ],
        "featuresGroups": {
          "internas": [
            "Espacio integrado entre cocina, sala, comedor y patio interior",
            "Patio interior de doble altura con pérgola automática",
            "Muro en microcemento con jardinera sembrada",
            "Cocina integral con isla y cubierta en cuarzo",
            "Lavavajillas eléctrico incorporado",
            "Cooktop vitrocerámico, horno empotrado y campana de isla",
            "Alacena y zona de ropas en el patio interior",
            "Instalación de gas",
            "Escalera flotante en madera con baranda en vidrio",
            "Vigas de madera a la vista en el segundo nivel",
            "Alcoba principal con vestier",
            "Estudio con escritorio y mueble superior en madera",
            "Tres baños enchapados de piso a techo, con ducha en vidrio",
            "Pisos en porcelanato"
          ],
          "externas": [
            "Balcón en la alcoba principal con vista a la calle",
            "Pérgola automática sobre el patio interior",
            "Garaje interno",
            "Hermosos espejos de agua en las zonas comunes",
            "Salón social",
            "Gimnasio",
            "Portería 24 horas",
            "Vías internas en excelente estado",
            "Administración de $361.000 mensuales",
            "Estrato 4, con predial de $250.000 mensuales"
          ]
        },
        "specs": [
          {
            "label": "Habitaciones",
            "value": "3"
          },
          {
            "label": "Baños",
            "value": "3"
          },
          {
            "label": "Niveles",
            "value": "2"
          },
          {
            "label": "Estrato",
            "value": "4"
          },
          {
            "label": "Parqueadero",
            "value": "Garaje interno"
          },
          {
            "label": "Administración",
            "value": "$361.000 al mes"
          },
          {
            "label": "Predial",
            "value": "$250.000 al mes"
          },
          {
            "label": "Sector",
            "value": "La Ceja, Oriente Antioqueño"
          }
        ],
        "map": "La Ceja, Oriente Antioqueño, Antioquia",
        "cover": "assets/inmobiliaria/casa-la-ceja/clc-patio-pergola.jpg",
        "gallery": [
          "assets/inmobiliaria/casa-la-ceja/clc-patio-pergola.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-sala-1.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-integrado.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-sala-2.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-cocina-1.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-cocina-2.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-escalera.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-alcoba-principal.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-estudio.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-alcoba-2.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-alcoba-3.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-bano-1.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-bano-social.jpg",
          "assets/inmobiliaria/casa-la-ceja/clc-nivel-2.jpg"
        ]
      },
      {
        "slug": "lote-el-penol",
        "zone": "El Peñol",
        "name": "Lote de una hectárea con acceso al embalse en El Peñol",
        "location": "El Peñol, Oriente Antioqueño, Antioquia",
        "type": "Lote",
        "operation": "venta",
        "price": "$2.542.000.000 COP",
        "priceCop": 2542000000,
        "area": 10168,
        "amenities": [
          "vista",
          "embalse",
          "parcelable",
          "turistico"
        ],
        "summary": "Lote de 10.168 m² en El Peñol, en la zona turística del embalse, con vista directa a la Piedra del Peñol y acceso directo al agua. Libre de gravámenes, permite parcelar y la norma actual admite un proyecto turístico de unas 14 cabañas.",
        "intro": "Más de una hectárea que baja hasta el agua, con la Piedra del Peñol a la vista y una norma que ya permite levantar un proyecto turístico.",
        "description": [
          "Son 10.168 metros cuadrados —algo más de una hectárea— en El Peñol, en la zona turística que comparte con Guatapé alrededor del embalse, una de las de mayor valorización y demanda del país. El terreno baja en ladera, entre potrero y un guadual, hasta la orilla del embalse, con acceso directo al agua: ideal para actividades náuticas o para un muelle privado.",
          "Queda a siete minutos de la Réplica del Viejo Peñol y al lado del Hotel Castillo del Lago, el nuevo atractivo turístico de la zona. Desde el lote, la vista a la Piedra del Peñol es directa y despejada.",
          "La norma urbanística actual permite un proyecto turístico de aproximadamente 14 cabañas, glampings, un hotel boutique o cualquier proyecto productivo y ecológico de alto nivel. El lote se puede subdividir o parcelar, está 100% libre de gravámenes y listo para escriturar.",
          "El precio es de $2.542.000.000, que equivale a $250.000 por metro cuadrado."
        ],
        "features": [
          "10.168 m², más de una hectárea",
          "Vista directa a la Piedra del Peñol",
          "Acceso directo al embalse",
          "A 7 minutos de la Réplica del Viejo Peñol",
          "Al lado del Hotel Castillo del Lago",
          "Norma para un proyecto turístico de unas 14 cabañas",
          "Permite subdividir o parcelar",
          "100% libre de gravámenes, listo para escriturar"
        ],
        "specs": [
          {
            "label": "Área del lote",
            "value": "10.168 m²"
          },
          {
            "label": "Potencial según la norma",
            "value": "Proyecto turístico de unas 14 cabañas, glampings u hotel boutique"
          },
          {
            "label": "Acceso al agua",
            "value": "Directo al embalse"
          },
          {
            "label": "Vista",
            "value": "Piedra del Peñol, directa y despejada"
          },
          {
            "label": "Sector",
            "value": "El Peñol, Oriente Antioqueño"
          }
        ],
        "legal": [
          {
            "label": "Gravámenes",
            "value": "Ninguno: 100% libre de gravámenes"
          },
          {
            "label": "Escrituración",
            "value": "Listo para escriturar"
          },
          {
            "label": "Subdivisión",
            "value": "Permite subdividir o parcelar"
          }
        ],
        "entorno": [
          {
            "category": "Cerca del lote",
            "items": [
              "7 min a la Réplica del Viejo Peñol",
              "Al lado del Hotel Castillo del Lago"
            ]
          },
          {
            "category": "Paisaje",
            "items": [
              "Vista directa a la Piedra del Peñol",
              "Acceso directo al embalse"
            ]
          }
        ],
        "map": "Réplica del Viejo Peñol, El Peñol, Antioquia",
        "cover": "assets/inmobiliaria/lote-el-penol/lep-aereo.jpg",
        "gallery": [
          "assets/inmobiliaria/lote-el-penol/lep-aereo.jpg",
          "assets/inmobiliaria/lote-el-penol/lep-linderos.jpg",
          "assets/inmobiliaria/lote-el-penol/lep-ladera.jpg",
          "assets/inmobiliaria/lote-el-penol/lep-vista-embalse.jpg"
        ]
      },
      {
        "slug": "finca-marinilla",
        "estrato": 3,
        "anio": 2018,
        "zone": "Marinilla",
        "name": "Finca campestre amoblada con vista en Marinilla",
        "location": "Marinilla, Oriente Antioqueño, Antioquia",
        "type": "Finca",
        "operation": "venta",
        "price": "$2.650.000.000 COP",
        "priceCop": 2650000000,
        "area": 223,
        "parking": 12,
        "amenities": [
          "terraza",
          "balcon",
          "jacuzzi",
          "piscina",
          "jardin",
          "vista",
          "parqueadero",
          "amoblado",
          "frutales"
        ],
        "beds": 4,
        "baths": 5,
        "summary": "Finca campestre de 12.081 m² en Marinilla, amoblada y lista para habitar: casa de 222,93 m² con cuatro habitaciones con baño privado, piscina, jacuzzi, mirador con vista panorámica, árboles frutales y huerta.",
        "intro": "Más de una hectárea de prados y frutales alrededor de una casa de dos pisos, con balcones y una terraza cubierta que miran a las montañas del Oriente antioqueño.",
        "description": [
          "Es una finca de 12.081 m² en Marinilla que junta la tranquilidad del campo con la comodidad de una casa moderna, y con internet para no desconectarse del mundo. Se entrega amoblada: está lista para disfrutarla desde el primer día.",
          "La casa tiene 222,93 m² construidos en dos pisos y ocho años de construida. Son cuatro habitaciones, cada una con su baño privado, más un baño social, y los niños tienen su propia casita, independiente de la casa principal.",
          "Los espacios sociales son amplios y se abren al paisaje: piscina y jacuzzi para los días de sol, y un mirador con una vista panorámica que enamora. Alrededor hay árboles frutales en producción y una huerta casera.",
          "Tiene parqueadero cubierto para dos vehículos y espacio descubierto para diez más. El agua viene del acueducto veredal, el predial es de $390.000 al año y es estrato 3.",
          "Queda a 15 km del casco urbano de Marinilla —6 km pavimentados por la vía a El Peñol y 9 km de vía destapada en buen estado— y a unos 50 minutos de El Peñol."
        ],
        "featuresGroups": {
          "internas": [
            "Cuatro habitaciones, cada una con baño privado",
            "Baño social",
            "Cocina con isla, abierta a la sala",
            "Casa de dos pisos con balcones hacia el paisaje",
            "Se entrega amoblada",
            "Internet"
          ],
          "externas": [
            "Lote de 12.081 m²",
            "Piscina y jacuzzi",
            "Mirador con vista panorámica",
            "Terraza cubierta",
            "Árboles frutales en producción",
            "Huerta casera",
            "Casa de niños independiente",
            "Parqueadero cubierto para 2 vehículos",
            "Parqueadero descubierto para 10 vehículos",
            "Agua de acueducto veredal"
          ]
        },
        "specs": [
          {
            "label": "Área del lote",
            "value": "12.081 m²"
          },
          {
            "label": "Área construida",
            "value": "222,93 m²"
          },
          {
            "label": "Habitaciones",
            "value": "4, cada una con baño privado"
          },
          {
            "label": "Baños",
            "value": "5 (4 privados y 1 social)"
          },
          {
            "label": "Parqueaderos",
            "value": "2 cubiertos y 10 descubiertos"
          },
          {
            "label": "Antigüedad",
            "value": "8 años"
          },
          {
            "label": "Estrato",
            "value": "3"
          },
          {
            "label": "Predial",
            "value": "$390.000 al año"
          },
          {
            "label": "Servicios",
            "value": "Acueducto veredal e internet"
          },
          {
            "label": "Sector",
            "value": "Marinilla, Oriente Antioqueño"
          }
        ],
        "entorno": [
          {
            "category": "Cómo se llega",
            "items": [
              "15 km del casco urbano de Marinilla",
              "6 km pavimentados por la vía a El Peñol y 9 km de vía destapada en buen estado",
              "Unos 50 min a El Peñol"
            ]
          }
        ],
        "map": "Marinilla, Antioquia",
        "cover": "assets/inmobiliaria/finca-marinilla/fm-paisaje.jpg",
        "gallery": [
          "assets/inmobiliaria/finca-marinilla/fm-paisaje.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-jacuzzi-vista.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-terraza.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-sala.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-casa.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-jacuzzi.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-fachada.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-terraza-2.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-comedor-exterior.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-sala-2.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-cocina.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-habitacion-1.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-habitacion-2.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-bano-tina.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-habitacion-3.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-habitacion-4.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-bano.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-estar.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-balcon-vista.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-vista.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-parqueadero.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-frutales.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-casa-ninos.jpg",
          "assets/inmobiliaria/finca-marinilla/fm-juegos.jpg"
        ]
      },
      {
        "slug": "apartamento-loma-lalinde",
        "zone": "El Poblado",
        "name": "Apartamento con vista panorámica en El Poblado",
        "location": "Loma Lalinde, El Poblado, Medellín",
        "type": "Apartamento",
        "operation": "venta",
        "price": "$1.450.000.000 COP",
        "priceCop": 1450000000,
        "area": 110,
        "parking": 2,
        "amenities": [
          "balcon",
          "piscina",
          "gimnasio",
          "vista",
          "ascensor",
          "parqueadero",
          "deposito",
          "mascotas"
        ],
        "beds": 2,
        "baths": 3,
        "summary": "Apartamento de 110 m² en el piso 11, en Loma Lalinde, El Poblado: dos habitaciones con baño privado, baño social, cocina abierta, balcón y vista hacia el sur, el occidente y el norte de Medellín. Parqueadero doble lineal, cuarto útil y zonas comunes con piscina, gimnasio y coworking.",
        "intro": "Desde el piso 11, la ciudad en tres direcciones —sur, occidente y norte— y un balcón curvo que se asoma sobre los techos de Loma Lalinde.",
        "description": [
          "Queda en Loma Lalinde, en el corazón de El Poblado, un sector privilegiado por su cercanía a supermercados, restaurantes, cafés, bares y teatros, y a todo lo que ofrece la vida social y cosmopolita de Medellín. El edificio es un proyecto contemporáneo y exclusivo, pensado para quienes valoran la privacidad, la comodidad y un estilo de vida moderno y urbano.",
          "El apartamento tiene 110 m² en el piso 11. Son dos habitaciones, cada una con su baño, más un baño social; sala y comedor, cocina abierta y balcón. Tiene parqueadero doble lineal y cuarto útil.",
          "Lo que lo distingue es la vista, garantizada en tres orientaciones: hacia el sur, el occidente y el norte de Medellín.",
          "Las zonas comunes incluyen piscina, gimnasio, solárium, coworking, cocina social, salón social, juegos infantiles y zona de mascotas.",
          "El precio es de $1.450.000.000. La administración se estima entre $770.000 y $880.000 mensuales —de $7.000 a $8.000 por m²—, sujeta a la definición final de la copropiedad."
        ],
        "featuresGroups": {
          "internas": [
            "Dos habitaciones, cada una con baño privado",
            "Baño social",
            "Sala y comedor",
            "Cocina abierta",
            "Balcón",
            "Piso 11",
            "Cuarto útil"
          ],
          "externas": [
            "Vista garantizada al sur, occidente y norte de Medellín",
            "Parqueadero doble lineal",
            "Piscina",
            "Gimnasio",
            "Solárium",
            "Coworking",
            "Cocina social",
            "Salón social",
            "Juegos infantiles",
            "Zona de mascotas"
          ]
        },
        "specs": [
          {
            "label": "Área",
            "value": "110 m²"
          },
          {
            "label": "Piso",
            "value": "11"
          },
          {
            "label": "Habitaciones",
            "value": "2, cada una con baño privado"
          },
          {
            "label": "Baños",
            "value": "3 (2 privados y 1 social)"
          },
          {
            "label": "Parqueadero",
            "value": "Doble lineal, para 2 vehículos"
          },
          {
            "label": "Cuarto útil",
            "value": "Sí"
          },
          {
            "label": "Vista",
            "value": "Sur, occidente y norte de Medellín"
          },
          {
            "label": "Administración estimada",
            "value": "$770.000 a $880.000 al mes, sujeta a la copropiedad"
          },
          {
            "label": "Sector",
            "value": "Loma Lalinde, El Poblado"
          }
        ],
        "map": "Loma Lalinde, El Poblado, Medellín",
        "cover": "assets/inmobiliaria/apartamento-loma-lalinde/al-balcon-vista.jpg",
        "gallery": [
          "assets/inmobiliaria/apartamento-loma-lalinde/al-balcon-vista.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-vista-1.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-sala-comedor.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-cocina.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-sala-balcon.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-balcon.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-cocina-2.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-habitacion-1.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-bano-principal.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-vestier.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-habitacion-2.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-habitacion-closet.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-bano.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-vista-2.jpg",
          "assets/inmobiliaria/apartamento-loma-lalinde/al-vista-3.jpg"
        ]
      },
      {
        "slug": "apartamento-milla-de-oro",
        "adminCop": 728000,
        "anio": 1988,
        "zone": "El Poblado",
        "name": "Apartamento remodelado en la Milla de Oro",
        "location": "Milla de Oro, El Poblado, Medellín",
        "type": "Apartamento",
        "operation": "venta",
        "price": "$998.000.000 COP",
        "priceCop": 998000000,
        "area": 110,
        "parking": 2,
        "amenities": [
          "balcon",
          "ascensor",
          "parqueadero",
          "deposito",
          "servicio"
        ],
        "beds": 3,
        "baths": 3,
        "summary": "Apartamento de 110 m² completamente remodelado en la Milla de Oro de El Poblado, sobre la avenida El Poblado: tres habitaciones más habitación de servicio, tres baños, cocina integral en isla y balcón. Piso 5 con ascensor, parqueadero doble y cuarto útil.",
        "intro": "Completamente remodelado: cocina abierta con isla, tres habitaciones, balcón y la avenida El Poblado a la puerta, a cinco minutos del parque.",
        "description": [
          "Queda en la Milla de Oro, sobre la avenida El Poblado, una de las mejores ubicaciones de Medellín, a cinco minutos del parque de El Poblado.",
          "El apartamento tiene 110 m² en el piso 5, con ascensor, y fue remodelado por completo. Son tres habitaciones más una habitación de servicio, tres baños, sala comedor, cocina integral en isla, zona de ropas y balcón. Tiene parqueadero doble y cuarto útil.",
          "Está en una unidad pequeña, con portería 24 horas, parqueadero de visitantes, zona infantil y terraza común. La construcción tiene entre 35 y 40 años; el apartamento está remodelado de punta a punta.",
          "El precio es de $998.000.000 y la administración, de $728.000 al mes."
        ],
        "featuresGroups": {
          "internas": [
            "Completamente remodelado",
            "Tres habitaciones",
            "Habitación de servicio",
            "Tres baños",
            "Sala comedor",
            "Cocina integral en isla",
            "Zona de ropas",
            "Balcón",
            "Piso 5 con ascensor"
          ],
          "externas": [
            "Parqueadero doble",
            "Cuarto útil",
            "Portería 24 horas",
            "Parqueadero de visitantes",
            "Zona infantil",
            "Terraza común",
            "Sobre la avenida El Poblado, en la Milla de Oro",
            "A 5 minutos del parque de El Poblado"
          ]
        },
        "specs": [
          {
            "label": "Área",
            "value": "110 m²"
          },
          {
            "label": "Piso",
            "value": "5, con ascensor"
          },
          {
            "label": "Habitaciones",
            "value": "3 más habitación de servicio"
          },
          {
            "label": "Baños",
            "value": "3"
          },
          {
            "label": "Parqueadero",
            "value": "Doble"
          },
          {
            "label": "Cuarto útil",
            "value": "Sí"
          },
          {
            "label": "Antigüedad",
            "value": "35 a 40 años, remodelado por completo"
          },
          {
            "label": "Sector",
            "value": "Milla de Oro, El Poblado"
          }
        ],
        "map": "Milla de Oro, El Poblado, Medellín",
        "cover": "assets/inmobiliaria/apartamento-milla-de-oro/mo-isla.jpg",
        "gallery": [
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-isla.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-sala.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-cocina.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-habitacion-principal.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-bano-principal.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-sala-2.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-isla-balcon.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-habitacion-closet.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-habitacion-2.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-escritorio.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-habitacion-3.jpg",
          "assets/inmobiliaria/apartamento-milla-de-oro/mo-bano.jpg"
        ]
      }
    ],
    /* GENERATED:PROPERTIES:END */

    end: true
  };
})();
