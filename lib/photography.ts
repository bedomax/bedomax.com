export const photoFilters = ["all", "mountains", "cities"] as const

export type PhotoFilter = (typeof photoFilters)[number]
export type PhotoCategory = Exclude<PhotoFilter, "all">

export type Photo = {
  id: string
  title: string
  label: string
  alt: string
  src: string
  width: number
  height: number
  category: PhotoCategory
  date?: string
}

export const PHOTO_PAGE_SIZE = 6

export function gallerySrc(src: string) {
  return src.replace("/images/photo-", "/images/gallery/photo-")
}

export const photos: Photo[] = [
  {
    id: "snow-light",
    title: "Climbing Chimborazo, 5:50 am, I felt like I was on another planet.",
    label: "LANDSCAPES",
    alt: "Warm light crossing a cracked snow ridge on Chimborazo under a dark sky.",
    src: "/images/photo-snow-light.jpg",
    width: 2000,
    height: 1500,
    category: "mountains",
    date: "2023-07-22",
  },
  {
    id: "rock-spire",
    title: "El Meteorito, a climbing area near Zumbahua. Visiting it with Quilotoa makes a good trip.",
    label: "LANDSCAPES",
    alt: "El Meteorito, a tall rock spire rising from a grassy mountain slope under a blue sky.",
    src: "/images/photo-rock-spire.jpg",
    width: 1500,
    height: 2000,
    category: "mountains",
    date: "2023-09-02",
  },
  {
    id: "ridge-camp",
    title: "Walking in the Elqui Valley, we went as far as we could with my friend Iñigo, and camped in the mountains.",
    label: "LANDSCAPES",
    alt: "An orange tent and a person on a rocky ridge above a misty mountain valley in the Elqui Valley.",
    src: "/images/photo-ridge-camp.jpg",
    width: 2000,
    height: 1125,
    category: "mountains",
    date: "2018-10-20",
  },
  {
    id: "above-clouds",
    title: "The day before Chimborazo, before reaching base camp. A good view to think about going for the summit.",
    label: "LANDSCAPES",
    alt: "A person sitting on a rocky summit above a sea of clouds, with the sun breaking through, the day before Chimborazo.",
    src: "/images/photo-above-clouds.jpg",
    width: 2000,
    height: 1506,
    category: "mountains",
  },
  {
    id: "seated-ridge",
    title: "Making the most of a mini-summer after many rains in Quito, with the back of Rucu Pichincha in the background.",
    label: "LANDSCAPES",
    alt: "A person in a blue jacket sitting on rocks in front of the snow-covered back of Rucu Pichincha.",
    src: "/images/photo-seated-ridge.jpg",
    width: 1280,
    height: 720,
    category: "mountains",
    date: "2025-01-02",
  },
  {
    id: "volcano-slope",
    title: "I live two hours from Cotopaxi volcano. I took my friend Leonie from Berlin; it was a reunion after 10 years.",
    label: "LANDSCAPES",
    alt: "Cotopaxi volcano rising beyond a dry mountain slope.",
    src: "/images/photo-volcano-slope.jpg",
    width: 2000,
    height: 1125,
    category: "mountains",
    date: "2025-12-02",
  },
  {
    id: "volcano-town",
    title: "Antigua Guatemala. After visiting coffee growers I flew the drone and saw Agua volcano. If I lived in Guatemala, I would live in Antigua.",
    label: "LANDSCAPES",
    alt: "Antigua Guatemala and a green valley beneath Agua volcano.",
    src: "/images/photo-volcano-town.jpg",
    width: 2000,
    height: 1125,
    category: "mountains",
    date: "2026-07-17",
  },
  {
    id: "stone-peak",
    title: "El Cojitambo, my favorite rock, a beautiful town around the best climbing spot in Ecuador.",
    label: "LANDSCAPES",
    alt: "El Cojitambo, a broad rocky mountain above fields, houses, and a small town.",
    src: "/images/photo-stone-peak.jpg",
    width: 2000,
    height: 1125,
    category: "mountains",
    date: "2026-10-08",
  },
  {
    id: "detroit-skyline",
    title: "Detroit from the river. I have been to the United States five times, but my ESTA was canceled because of my remote work. I went to Windsor to visit my beautiful Kayla. This was the view from a place where I was, and now I cannot go back.",
    label: "CITIES",
    alt: "The Detroit skyline across the river under a blue sky with scattered clouds.",
    src: "/images/photo-detroit-skyline.jpg",
    width: 2000,
    height: 1500,
    category: "cities",
    date: "2024-12-28",
  },
  {
    id: "venice-canal",
    title: "My first trip to Venice. I was 19, traveling in the days before smartphones. I arrived just by asking and looking at maps.",
    label: "CITIES",
    alt: "A stone walkway beside a Venice canal, with boats, a bridge, and weathered buildings.",
    src: "/images/photo-venice-canal.jpg",
    width: 1000,
    height: 667,
    category: "cities",
    date: "2010-01-22",
  },
  {
    id: "montevideo-salvo",
    title: "In Montevideo, visiting tech friends with Andrés. We were surprised by Uruguay's quality of life; it is very good.",
    label: "CITIES",
    alt: "Palacio Salvo rising above palm trees and a green square in Montevideo.",
    src: "/images/photo-montevideo-salvo.jpg",
    width: 1500,
    height: 2000,
    category: "cities",
    date: "2018-06-16",
  },
  {
    id: "santiago-metro",
    title: "Line 5, Bellas Artes station. This was my work station for 3 years while I was building a startup with Startup Chile.",
    label: "CITIES",
    alt: "A train arriving at Bellas Artes station on Line 5 of the Santiago Metro.",
    src: "/images/photo-santiago-metro.jpg",
    width: 2000,
    height: 1125,
    category: "cities",
    date: "2019-04-26",
  },
  {
    id: "philly-mural",
    title: "The Philly murals. I was in Philadelphia for 3 months, I had a bicycle, and I saw a lot of street art that reminded me of Valparaíso.",
    label: "CITIES",
    alt: "A large colorful mural of a smiling man covering the side of a Philadelphia building.",
    src: "/images/photo-philly-mural.jpg",
    width: 1500,
    height: 2000,
    category: "cities",
    date: "2023-10-15",
  },
  {
    id: "philly-night",
    title: "I always rode my bike to the climbing gym and crossed a bridge. I always had this view at night.",
    label: "CITIES",
    alt: "The Philadelphia skyline at night, seen from a bridge over the river.",
    src: "/images/photo-philly-night.jpg",
    width: 2000,
    height: 1500,
    category: "cities",
    date: "2023-10-18",
  },
  {
    id: "napoli-street",
    title: "Street in Naples. After climbing, or before, we would go into the city for coffee or to buy a pizza or calzone.",
    label: "CITIES",
    alt: "A narrow Naples street lined with shops, flags, and blue Napoli banners.",
    src: "/images/photo-napoli-street.jpg",
    width: 1500,
    height: 2000,
    category: "cities",
    date: "2024-02-14",
  },
  {
    id: "bamberg-rathaus",
    title: "The town hall on the river in Bamberg. I fulfilled the dream of traveling around Germany by train. I paid for a monthly ticket and traveled all over Germany with it.",
    label: "CITIES",
    alt: "The half-timbered town hall of Bamberg standing on a bridge over the river.",
    src: "/images/photo-bamberg-rathaus.jpg",
    width: 1500,
    height: 2000,
    category: "cities",
    date: "2024-02-25",
  },
  {
    id: "detroit-market",
    title: "I was living in Detroit near a climbing gym, and I was lucky to be very close to Eastern Market. The area has a lot of history, and I enjoyed market Saturdays. This was my last photo, and I just captured an old American car.",
    label: "CITIES",
    alt: "A brown vintage car parked in front of Eastern Market in Detroit under a cloudy sky.",
    src: "/images/photo-detroit-market.jpg",
    width: 1500,
    height: 2000,
    category: "cities",
    date: "2024-11-09",
  },
  {
    id: "village-court",
    title: "A trip to the Sinangoe community in Sucumbíos, near the Aguarico River. We played soccer with the people there. Afterward we spent time with the community, sharing together. I have many memories of playing soccer with a community in the Amazon.",
    label: "LANDSCAPES",
    alt: "People on a covered court in the Sinangoe community in the Amazon, with wooden houses behind the field.",
    src: "/images/photo-village-court.jpg",
    width: 2000,
    height: 1500,
    category: "mountains",
    date: "2022-09-09",
  },
  {
    id: "snow-trail",
    title: "Come on, Sunny, we're going for the summit of Puigmal, at 2,909 meters.",
    label: "LANDSCAPES",
    alt: "A lone hiker in a pink jacket walking a snowy mountain path.",
    src: "/images/photo-snow-trail.jpg",
    width: 2000,
    height: 2667,
    category: "mountains",
    date: "2022-01-02",
  },
  {
    id: "alpine-snow",
    title: "A trip to the Basque Pyrenees. I have a deep friendship with the Basque people, and visiting those mountains was like a dream. The snow was incredible.",
    label: "LANDSCAPES",
    alt: "A snow-covered peak in the Basque Pyrenees under a deep blue sky, with small figures crossing the slope.",
    src: "/images/photo-alpine-snow.jpg",
    width: 2000,
    height: 1500,
    category: "mountains",
    date: "2022-01-22",
  },
  {
    id: "bar-tutxo",
    title: "After a long day in the mountains, we ended up drinking outside a bar and eating pintxos. I was surprised to find such a beautiful town so close to the mountains.",
    label: "CITIES",
    alt: "A black-and-white night scene of people gathered outside Bar Tutxo in a European village.",
    src: "/images/photo-bar-tutxo.jpg",
    width: 2000,
    height: 2667,
    category: "cities",
    date: "2022-01-23",
  },
  {
    id: "summit-line",
    title: "With the Barcelona mountain club I took courses to improve my mountain skills, enjoying the Catalan Pyrenees.",
    label: "LANDSCAPES",
    alt: "A line of mountaineers hiking up a rocky path toward a snow-capped peak in fog.",
    src: "/images/photo-summit-line.jpg",
    width: 2000,
    height: 2667,
    category: "mountains",
  },
  {
    id: "wallberg-chapel",
    title: "Trekking in the German winter. A hiking culture different from what I knew, and another ecosystem for me.",
    label: "LANDSCAPES",
    alt: "A snowy path leading to a small wooden chapel on the Wallberg with mountains beyond.",
    src: "/images/photo-wallberg-chapel.jpg",
    width: 2000,
    height: 1500,
    category: "mountains",
    date: "2022-03-06",
  },
  {
    id: "green-ridge",
    title: "I traveled a lot through the Amazon. Here I captured the moment when Reventador volcano sends a plume of volcanic ash.",
    label: "LANDSCAPES",
    alt: "A white plume of volcanic ash rising from Reventador behind a lush green forested ridge under a blue sky.",
    src: "/images/photo-green-ridge.jpg",
    width: 2000,
    height: 2667,
    category: "mountains",
    date: "2022-09-09",
  },
  {
    id: "volcano-dawn",
    title: "I woke up at 5:30 am to go to the Amazon. On the way, Antisana says good morning.",
    label: "LANDSCAPES",
    alt: "Antisana, a snow-capped volcano at golden hour above grassy hills.",
    src: "/images/photo-volcano-dawn.jpg",
    width: 2000,
    height: 1500,
    category: "mountains",
    date: "2022-09-09",
  },
  {
    id: "andean-valley",
    title: "El Cabrerío. I have a lot of affection for this place, in the Cajón del Maipo in the Andes, near San José volcano, where they sell excellent cheese and there are good hot springs.",
    label: "LANDSCAPES",
    alt: "A rocky Andean valley with a herd driven on horseback under harsh midday light.",
    src: "/images/photo-andean-valley.jpg",
    width: 1440,
    height: 1081,
    category: "mountains",
  },
  {
    id: "cusco",
    title: "Cusco, my backpacking trip, walking without hurry.",
    label: "CITIES",
    alt: "Cusco seen from a green hillside, with red-tiled roofs filling the valley and mountains beyond.",
    src: "/images/photo-cusco.jpg",
    width: 2000,
    height: 1500,
    category: "cities",
    date: "2013-12-29",
  },
  {
    id: "cumbaya-castle",
    title: "Light up the castle. An Andean festival where the fireworks make you dance.",
    label: "CITIES",
    alt: "A wooden castle frame burning with fireworks and colored wheels during a night festival in Cumbayá.",
    src: "/images/photo-cumbaya-castle.jpg",
    width: 2000,
    height: 2000,
    category: "cities",
    date: "2015-06-07",
  },
  {
    id: "isla-del-sol",
    title: "Isla del Sol, the best place to disconnect and live without luxuries. I hope to return with my family, Kayla and Anello Sol.",
    label: "LANDSCAPES",
    alt: "Isla del Sol on Lake Titicaca, with green fields, a village, boats, and mountains under bright clouds.",
    src: "/images/photo-isla-del-sol.jpg",
    width: 2000,
    height: 1500,
    category: "mountains",
    date: "2013-12-27",
  },
  {
    id: "la-paz",
    title: "La Paz, my grandmother lived here and worked selling gold. I had many memories of her in this city, and I tried to visit the places where she had been.",
    label: "CITIES",
    alt: "The La Paz skyline rising from a steep valley, with roads, a bridge, and mountains under a blue sky.",
    src: "/images/photo-la-paz.jpg",
    width: 2000,
    height: 1500,
    category: "cities",
    date: "2013-12-26",
  },
  {
    id: "titicaca-family",
    title: "Family by Lake Titicaca",
    label: "LANDSCAPES",
    alt: "A woman, a child, and an older woman sitting by a stone wall, holding colorful woven textiles.",
    src: "/images/photo-titicaca-family.jpg",
    width: 2000,
    height: 1500,
    category: "mountains",
    date: "2013-12-27",
  },
  {
    id: "casa-moujou",
    title: "Casa Moujou",
    label: "CITIES",
    alt: "A dim room at Casa Moujou with stacked glowing screens, red light, and two people standing in the back.",
    src: "/images/photo-casa-moujou.jpg",
    width: 2000,
    height: 1500,
    category: "cities",
    date: "2015-05-16",
  },
  {
    id: "amazon-boat",
    title: "Traveling in the Amazon, that kid had a good view.",
    label: "LANDSCAPES",
    alt: "A child in an orange life vest sitting at the bow of a boat on a wide Amazon river, facing the forested shore.",
    src: "/images/photo-amazon-boat.jpg",
    width: 571,
    height: 1024,
    category: "mountains",
  },
]

export function isPhotoFilter(value: string | null): value is PhotoFilter {
  return photoFilters.includes(value as PhotoFilter)
}

export function getPhotoById(id: string) {
  return photos.find((photo) => photo.id === id) ?? null
}

export function getPhotosByFilter(filter: PhotoFilter) {
  return filter === "all" ? photos : photos.filter((photo) => photo.category === filter)
}

export function getPhotoPage(filter: PhotoFilter, offset: number, limit: number) {
  const items = getPhotosByFilter(filter)
  const start = Math.max(0, offset)
  const size = Math.min(Math.max(1, limit), 12)
  const page = items.slice(start, start + size)
  const nextOffset = start + page.length
  return {
    photos: page,
    total: items.length,
    nextOffset: nextOffset < items.length ? nextOffset : null,
  }
}

export function getAdjacentPhotos(id: string) {
  const index = photos.findIndex((photo) => photo.id === id)
  if (index < 0) return { previous: null, next: null }
  return {
    previous: photos[(index - 1 + photos.length) % photos.length],
    next: photos[(index + 1) % photos.length],
  }
}

export function formatPhotoDate(date: string, locale: "en" | "es") {
  const [year, month, day] = date.split("-")
  return locale === "es" ? `${day}/${month}/${year}` : `${month}/${day}/${year}`
}
