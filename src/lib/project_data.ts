export type Project = {
  title: string,
  description: string,
  image: string,
  technologies: string[],
  links?: {
    playstore?: string,
    website?: string,
    github?: string,
  },
}

export const projects : Project[] = [
    {
      title: "Otori",
      description:
        "Otori App is an application designed for monitoring temperature, humidity, and other environmental parameters based on data transmitted by installed IoT devices.",
      image: "/logo_otori.png",
      technologies: ["Android", "Firebase"],
      links: {
        playstore: "https://play.google.com/store/apps/details?id=id.nonelab.introapp",
        website: "https://otori.id",
      },
    },
    {
      title: "RUPICASH",
      description:
        "RUPICASH is a forward-thinking digital wallet app designed to transition users from cash-based transactions to seamless digital payments.",
      image: "/logo_rupi.png",
      technologies: ["Android", "Kotlin", "Firebase", "RestApi", "Payment"],
      links: {
        playstore: "https://play.google.com/store/apps/details?id=id.rupicash.rupicash",
        website: "https://rupi.id",
      },
    },
    {
      title: "My JNE",
      description:
        "My JNE is the official Android application of PT. Tiki Jalur Nugraha Ekakurir (JNE), designed to help users easily track shipments, check delivery rates, and monitor packages automatically using their phone number. It also offers access to JNE Loyalty Card (JLC) membership benefits for frequent senders.",
      image: "/logo_myjne.png",
      technologies: ["Android","Kotlin", "Firebase", "RestApi"],
      links: {
        playstore: "https://play.google.com/store/apps/details?id=com.indivara.jneone&hl=id",
        website: "https://www.jne.co.id/myjne-id",
      },
    },
    {
      title: "NFTOne",
      description:
        "NFTONE bridges the world of art with NFT collectors, offering them an immersive digital art experience. Through a carefully curated process, NFTONE Gallery provides artists with the opportunity to showcase their work in metropolitan cities with vibrant urban cultures. Serving as a gateway for traditional artists to step into the NFT space, NFTONE also attracts emerging digital creators, fostering a diverse and dynamic art community.",
      image: "/logo_nftone.webp",
      technologies: ["Flutter", "AWS", "RestApi"],
      links: {
        playstore: "https://play.google.com/store/apps/details?id=io.nftone.mobile&hl=id",
        website: "https://www.nftone.io",
      },
    },
    {
      title: "Cocoride",
      description:
        "Cocoride is offers a seamless and eco-conscious solution for urban and rural transportation. Designed to simplify the user experience, the app lets you rent e-motorcycles with ease, allowing you to focus on your journey.",
      image: "/logo_cocoride.png",
      technologies: ["Flutter", "AWS", "Firebase", "Cloud Messaging", "Payment", "RestApi"],
      links: {
        playstore: "https://play.google.com/store/apps/details?id=id.cocoride.app",
        website: "https://www.cocoride.id",
      },
    },
    {
      title: "BKM Mobile",
      description:
        "BKM is an efficient tool designed for streamlined collection and reporting of data. It supports offline-first workflows.",
      image: "/logo_bkm.webp",
      technologies: ["Flutter", "AWS", "Firebase", "Local Storage", "Offline First", "RestApi"],
      links: {
        playstore: "https://play.google.com/store/apps/details?id=com.bagubagu.bkmreport&hl=id",
        website: "https://www.pohonpintar.com",
      },
    },
  ]
