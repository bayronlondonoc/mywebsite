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
    trm: { valor: 3472.7, ajuste: -50, fecha: "2026-12-23" },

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
        "price": "$1.480.000.000 COP",
        "priceCop": 1480000000,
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
            "value": "$1.233.333 COP"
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
              "value": "5,2%",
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
          "lead": "El 5,2% de arriba es lo que rindió el negocio en 2025 con el operador administrando y cobrando su 15%, que es el gasto más grande de la operación. El dueño que asuma la administración —calendario, precios y atención al huésped— o contrate un cohost local no paga esa comisión: con esas mismas cifras de 2025, el año habría cerrado en 6,6% neto y de cada $100 facturados le habrían quedado $72. Esta es la estructura de costos completa, tal como se pagó:",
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
          "note": "Contra esa base corre tu propia curva de ocupación. El promedio de 2025 fue 41,5%, pero los dos últimos meses del año cerraron en 56,7% y 57,3%, y fueron los dos de mayor facturación: el calendario venía subiendo, no bajando. Sostener un 55% —un nivel que la propiedad ya alcanzó— y administrar uno mismo deja cerca de $133 millones al año, 9% neto sobre el precio de venta. Los estados financieros mes a mes están disponibles bajo solicitud para que hagas el número tú mismo."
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
        ],
        "inicio": {
          "titulo": "Tres cabañas con jacuzzi en Llanogrande",
          "texto": "Un hospedaje que ya está funcionando, con huéspedes y buenas calificaciones en Airbnb. Se venden las tres juntas, con su lote.",
          "datos": [
            "3 cabañas independientes",
            "1.200 m² de lote",
            "En operación desde 2024"
          ],
          "linea": "3 cabañas en venta en Llanogrande",
          "foto": "assets/inmobiliaria/cabanas-llanogrande/inicio-terraza.webp",
          "fotoAlt": "Terraza de madera con jacuzzi y luces cálidas al anochecer",
          "foto2": "assets/inmobiliaria/cabanas-llanogrande/inicio-sala.webp",
          "foto2Alt": "Sala de una de las cabañas, con sofá claro y mesa de madera"
        },
        "seo": {
          "titulo": "3 cabañas en venta en Llanogrande, Rionegro | Bayron Londoño",
          "descripcion": "Venta de 3 cabañas con jacuzzi en Llanogrande, Rionegro: lote de 1.200 m² y hospedaje en operación desde 2024. $1.480.000.000. Mira fotos, cifras y agenda visita.",
          "foto": "assets/inmobiliaria/cabanas-llanogrande/compartir.jpg",
          "fotoAlt": "Terraza con jacuzzi de una de las tres cabañas en venta en Llanogrande"
        },
        "altFotos": {
          "assets/inmobiliaria/cabanas-llanogrande/luxe-z1.jpg": "Terraza de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-gar-1.jpg": "Jardín de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-dec-1.jpg": "Terraza de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-dec-1.jpg": "Terraza de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-k-1.jpg": "Cocina de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-sal-2.jpg": "Sala de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-sal-1.jpg": "Sala de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-sala-1.jpg": "Sala de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-k-2.jpg": "Cocina de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-k-1.jpg": "Cocina de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-hab-3.jpg": "Habitación de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-hab-1.jpg": "Habitación de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-hab-2.jpg": "Habitación de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-jac-3.jpg": "Jacuzzi de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-jac-2.jpg": "Jacuzzi de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-jac-2.jpg": "Jacuzzi de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-jac-4.jpg": "Jacuzzi de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-dec-7.jpg": "Terraza de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-gar-4.jpg": "Jardín de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-dec-5.jpg": "Terraza de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-dec-2.jpg": "Terraza de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-dec-2.jpg": "Terraza de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-ba-1.jpg": "Baño de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-z3.jpg": "Terraza de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-z1.jpg": "Terraza de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-sal-2.jpg": "Sala de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-k-6.jpg": "Cocina de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-hab-1.jpg": "Habitación de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-hab-4.jpg": "Habitación de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-jac-1.jpg": "Jacuzzi de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/comfort-ba-1.jpg": "Baño de la cabaña Comfort en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-sala-2.jpg": "Sala de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-k-2.jpg": "Cocina de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-hab-6.jpg": "Habitación de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-hab-1.jpg": "Habitación de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-jac-4.jpg": "Jacuzzi de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-jac-1.jpg": "Jacuzzi de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/luxe-jar-1.jpg": "Jardín de la cabaña Luxe en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-sal-1.jpg": "Sala de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-sal-4.jpg": "Sala de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-k-1.jpg": "Cocina de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-jac-1.jpg": "Jacuzzi de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-ba-2.jpg": "Baño de la cabaña Prestige en Llanogrande",
          "assets/inmobiliaria/cabanas-llanogrande/prestige-ba-1.jpg": "Baño de la cabaña Prestige en Llanogrande"
        }
      }
    ],
    /* GENERATED:PROPERTIES:END */

    end: true
  };
})();
