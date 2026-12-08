export const augustoCollection = {
  slug: "augusto-riverside-bungalows",
  path: "/properties/augusto-riverside-bungalows",

  location: {
    distanceFromLaFortunaKm: 16,
    drivingTimeMinutes: 24,
  },

  brandAssets: {
    lightLogo: null,
    darkLogo: null,
  },
} as const;

type AugustoPhotoFolder = "morpho" | "motmot" | "hummingbird";

const augustoPhotoPath = (slug: AugustoPhotoFolder, imageNumber: number) =>
  `/images/properties/augusto-riverside-bungalows/${slug}/${imageNumber}.webp`;

const augustoPhotoGallery = (slug: AugustoPhotoFolder, imageCount: number, missing: number[] = []) =>
  Array.from({ length: imageCount }, (_, index) => index + 1)
    .filter((imageNumber) => !missing.includes(imageNumber))
    .map((imageNumber) => augustoPhotoPath(slug, imageNumber));

export const augustoBungalows = [
  {
    slug: "morpho",
    name: "Morpho",

    title: {
      en: "Riverside Bungalow | Private Jacuzzi & Hanging Net",
      es: "Bungaló junto al río | Jacuzzi privado y malla colgante",
    },

    summary: {
      en: "A peaceful riverside retreat featuring two private bedrooms, a private jacuzzi and a suspended lounging net surrounded by tropical greenery.",
      es: "Un refugio tranquilo junto al río con dos habitaciones privadas, jacuzzi privado y malla aérea rodeada de vegetación tropical.",
    },

    description: {
      en: "Surrounded by tropical greenery and the gentle sound of the river, Morpho offers a peaceful setting to unwind and reconnect with nature.\n\nThis boutique bungalow at Augusto Riverside Bungalows features two private bedrooms, a comfortable living area and a fully equipped kitchen, offering additional privacy for guests traveling together.\n\nSpend your mornings enjoying the surrounding nature, relax on the suspended outdoor lounging net, or end your day in your private jacuzzi accompanied by the soothing sound of the river.",
      es: "Rodeado de vegetación tropical y del suave sonido del río, Morpho ofrece un entorno tranquilo para descansar y reconectar con la naturaleza.\n\nEste bungaló boutique de Augusto Riverside Bungalows cuenta con dos habitaciones privadas, una cómoda sala y una cocina completamente equipada, brindando mayor privacidad a quienes viajan juntos.\n\nDisfruta de la naturaleza por la mañana, relájate en la malla colgante exterior o termina el día en tu jacuzzi privado acompañado por el relajante sonido del río.",
    },

    layout: "privateBedrooms",
    layoutAssignmentConfirmed: false,
    setting: "riverside",

    image: augustoPhotoPath("morpho", 1),
    imageAlt: {
      en: "Morpho bungalow at Augusto Riverside Bungalows in San Isidro de Peñas Blancas, Costa Rica",
      es: "Bungaló Morpho de Augusto Riverside Bungalows en San Isidro de Peñas Blancas, Costa Rica",
    },
    galleryAlt: {
      en: "Photo of Morpho bungalow at Augusto Riverside Bungalows, Costa Rica",
      es: "Fotografía del bungaló Morpho en Augusto Riverside Bungalows, Costa Rica",
    },

    gallery: augustoPhotoGallery("morpho", 16),

    maxGuests: 4,
    bedrooms: 2,
    bedroomsPendingConfirmation: false,
    beds: 2,
    fullBathrooms: 1,
    checkIn: null,
    checkOut: null,

    sleepingArrangements: [
      {
        bedroom: 1,
        type: "bed",
        quantity: 1,
        size: null,
      },
      {
        bedroom: 2,
        type: "bed",
        quantity: 1,
        size: null,
      },
    ],

    amenities: [
      "outdoorShower",
      "privateJacuzzi",
      "suspendedNet",
      "riversideSetting",
      "forestViews",
      "riverAccess",
      "fullyEquippedKitchen",
      "coveredParking",
      "separateLivingArea",
    ],

    guestAccess: {
      en: "Guests have exclusive use of Morpho, its private jacuzzi, suspended lounging net and covered parking beneath the bungalow. Access is via a private road lined with almond trees, where guests may occasionally spot scarlet macaws. The riverside area is shared exclusively by guests staying at Augusto Riverside Bungalows.",
      es: "Los huéspedes disfrutan de uso exclusivo de Morpho, su jacuzzi privado, la malla colgante y el parqueo techado debajo del bungaló. Se ingresa por un camino privado bordeado de almendros, donde ocasionalmente es posible observar lapas rojas. El área junto al río es compartida exclusivamente por quienes se hospedan en Augusto Riverside Bungalows.",
    },

    booking: {
      airbnbUrl: null,
      bookingComUrl: null,
    },

    seo: {
      title: {
        en: "Morpho | Two-Bedroom Riverside Bungalow, Jacuzzi & Hanging Net",
        es: "Morpho | Bungaló de dos habitaciones junto al río con jacuzzi y malla colgante",
      },
      description: {
        en: "Discover Morpho, with two private bedrooms, a riverside setting, private jacuzzi and suspended lounging net near La Fortuna, Costa Rica.",
        es: "Descubre Morpho, con dos habitaciones privadas, entorno junto al río, jacuzzi privado y malla colgante cerca de La Fortuna, Costa Rica.",
      },
    },
  },

  {
    slug: "motmot",
    name: "Motmot",

    title: {
      en: "Riverside Bungalow | Private Jacuzzi & Hanging Net",
      es: "Bungaló junto al río | Jacuzzi privado y malla colgante",
    },

    summary: {
      en: "An open-concept riverside bungalow with a private jacuzzi, a suspended outdoor lounging net and tropical forest views.",
      es: "Un bungaló de concepto abierto junto al río, con jacuzzi privado, malla colgante exterior y vistas al bosque tropical.",
    },

    description: {
      en: "Wake up to the gentle sound of the river, surrounded by tropical greenery and the natural beauty of Costa Rica.\n\nMotmot is an intimate boutique bungalow at Augusto Riverside Bungalows, just 24 minutes from La Fortuna. Its open-concept design integrates the sleeping area, living space and fully equipped kitchen, creating a comfortable and inviting atmosphere.\n\nEnjoy a morning coffee surrounded by nature, spend an afternoon relaxing on the suspended outdoor lounging net, or unwind in your private jacuzzi while listening to the river flow.",
      es: "Despierta con el suave sonido del río, rodeado de vegetación tropical y de la belleza natural de Costa Rica.\n\nMotmot es un íntimo bungaló boutique de Augusto Riverside Bungalows, a solo 24 minutos de La Fortuna. Su diseño de concepto abierto integra el área de descanso, la sala y la cocina completamente equipada, creando un ambiente cómodo y acogedor.\n\nDisfruta de un café por la mañana rodeado de naturaleza, pasa la tarde descansando en la malla colgante exterior o relájate en tu jacuzzi privado mientras escuchas el sonido del río.",
    },

    layout: "openConcept",
    layoutAssignmentConfirmed: false,
    setting: "riverside",

    image: augustoPhotoPath("motmot", 1),
    imageAlt: {
      en: "Motmot bungalow at Augusto Riverside Bungalows in San Isidro de Peñas Blancas, Costa Rica",
      es: "Bungaló Motmot de Augusto Riverside Bungalows en San Isidro de Peñas Blancas, Costa Rica",
    },
    galleryAlt: {
      en: "Photo of Motmot bungalow at Augusto Riverside Bungalows, Costa Rica",
      es: "Fotografía del bungaló Motmot en Augusto Riverside Bungalows, Costa Rica",
    },

    gallery: augustoPhotoGallery("motmot", 21),

    maxGuests: 4,
    bedrooms: null,
    bedroomsPendingConfirmation: false,
    beds: 2,
    fullBathrooms: 1,
    checkIn: null,
    checkOut: null,

    sleepingArrangements: [
      {
        type: "bed",
        quantity: 1,
        size: null,
      },
      {
        type: "sofaBed",
        quantity: 1,
        size: "double",
      },
    ],

    amenities: [
      "outdoorShower",
      "privateJacuzzi",
      "suspendedNet",
      "riversideSetting",
      "forestViews",
      "riverAccess",
      "fullyEquippedKitchen",
      "coveredParking",
    ],

    guestAccess: {
      en: "Guests have exclusive use of Motmot, its private jacuzzi, suspended lounging net and covered parking beneath the bungalow. Access is via a private road lined with almond trees, where guests may occasionally spot scarlet macaws. The riverside area is shared exclusively by guests staying at Augusto Riverside Bungalows.",
      es: "Los huéspedes disfrutan de uso exclusivo de Motmot, su jacuzzi privado, la malla colgante y el parqueo techado debajo del bungaló. Se ingresa por un camino privado bordeado de almendros, donde ocasionalmente es posible observar lapas rojas. El área junto al río es compartida exclusivamente por quienes se hospedan en Augusto Riverside Bungalows.",
    },

    booking: {
      airbnbUrl: null,
      bookingComUrl: null,
    },

    seo: {
      title: {
        en: "Motmot | Riverside Bungalow, Private Jacuzzi & Hanging Net",
        es: "Motmot | Bungaló junto al río con jacuzzi privado y malla colgante",
      },
      description: {
        en: "Stay in Motmot, an open-concept riverside bungalow with a private jacuzzi, suspended lounging net and tropical forest views in Costa Rica.",
        es: "Hospédate en Motmot, un bungaló de concepto abierto junto al río, con jacuzzi privado, malla colgante y vistas al bosque tropical.",
      },
    },
  },

  {
    slug: "hummingbird",
    name: "Hummingbird",

    title: {
      en: "Forest Bungalow | Private Treetop Jacuzzi",
      es: "Bungaló en el bosque | Jacuzzi privado entre los árboles",
    },

    summary: {
      en: "An intimate forest retreat featuring a private elevated jacuzzi among the treetops, tropical forest views and the gentle sound of the nearby river.",
      es: "Un íntimo refugio en el bosque con jacuzzi privado elevado entre las copas de los árboles, vistas al bosque tropical y el suave sonido del río cercano.",
    },

    description: {
      en: "Wake up to the gentle sound of the river, surrounded by tropical greenery and the natural beauty of Costa Rica.\n\nHummingbird is an intimate boutique bungalow at Augusto Riverside Bungalows, just 24 minutes from La Fortuna. Featuring a private elevated jacuzzi among the treetops, beautiful forest views and access to the river, it offers a peaceful setting to reconnect with nature, unwind and experience Costa Rica at your own pace.",
      es: "Despierta con el suave sonido del río, rodeado de vegetación tropical y de la belleza natural de Costa Rica.\n\nHummingbird es un íntimo bungaló boutique de Augusto Riverside Bungalows, a solo 24 minutos de La Fortuna. Con un jacuzzi privado elevado entre las copas de los árboles, hermosas vistas al bosque y acceso al río, ofrece un entorno tranquilo para reconectar con la naturaleza, descansar y disfrutar Costa Rica a tu propio ritmo.",
    },

    layout: null,
    layoutAssignmentConfirmed: false,
    setting: "tropicalForest",

    image: augustoPhotoPath("hummingbird", 1),
    imageAlt: {
      en: "Hummingbird bungalow at Augusto Riverside Bungalows in San Isidro de Peñas Blancas, Costa Rica",
      es: "Bungaló Hummingbird de Augusto Riverside Bungalows en San Isidro de Peñas Blancas, Costa Rica",
    },
    galleryAlt: {
      en: "Photo of Hummingbird bungalow at Augusto Riverside Bungalows, Costa Rica",
      es: "Fotografía del bungaló Hummingbird en Augusto Riverside Bungalows, Costa Rica",
    },

    gallery: augustoPhotoGallery("hummingbird", 14, [2]),

    maxGuests: 4,
    bedrooms: 2,
    bedroomsPendingConfirmation: true,
    beds: 2,
    fullBathrooms: 1,
    checkIn: null,
    checkOut: null,

    sleepingArrangements: [],

    amenities: [
      "treetopJacuzzi",
      "forestSetting",
      "forestViews",
      "riverSounds",
      "riverAccess",
      "fullyEquippedKitchen",
      "uncoveredParking",
    ],

    guestAccess: {
      en: "Guests have exclusive use of Hummingbird, its private elevated jacuzzi and private uncovered parking. Access is via a private road lined with almond trees, where guests may occasionally spot scarlet macaws. The riverside area is shared exclusively by guests staying at Augusto Riverside Bungalows.",
      es: "Los huéspedes disfrutan de uso exclusivo de Hummingbird, su jacuzzi privado elevado y parqueo privado sin techo. Se ingresa por un camino privado bordeado de almendros, donde ocasionalmente es posible observar lapas rojas. El área junto al río es compartida exclusivamente por quienes se hospedan en Augusto Riverside Bungalows.",
    },

    booking: {
      airbnbUrl: null,
      bookingComUrl: null,
    },

    seo: {
      title: {
        en: "Hummingbird | Forest Bungalow with Private Treetop Jacuzzi",
        es: "Hummingbird | Bungaló en el bosque con jacuzzi privado entre los árboles",
      },
      description: {
        en: "Stay in Hummingbird, a forest bungalow with a private elevated treetop jacuzzi, forest views and shared river access near La Fortuna.",
        es: "Hospédate en Hummingbird, un bungaló en el bosque con jacuzzi privado elevado entre los árboles, vistas al bosque y acceso compartido al río.",
      },
    },
  },
] as const;

export type AugustoBungalowSlug =
  (typeof augustoBungalows)[number]["slug"];

export function getAugustoBungalow(slug: string) {
  return augustoBungalows.find(
    (bungalow) => bungalow.slug === slug
  );
}