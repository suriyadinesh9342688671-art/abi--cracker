export interface Product {
  id: string;
  name: string;
  content: string;
  mrp: number;
  price: number;
  image?: string;
  description?: string;
  stock?: number;
}

export interface Category {
  id: string;
  name: string;
  products: Product[];
}

let idCounter = 0;
const p = (name: string, content: string, mrp: number): Product => {
  idCounter++;
  return { id: `p${idCounter}`, name, content, mrp, price: Math.round(mrp * 0.1) };
};

export const categories: Category[] = [
  {
    id: "sound",
    name: "🔊 Sound Crackers",
    products: [
      p("Lakshmi Vedi (Big)", "1 Pkt", 120),
      p("Lakshmi Vedi (Deluxe)", "1 Pkt", 200),
      p("Bahubali Vedi", "1 Pkt", 300),
      p("Jallikattu Vedi", "1 Pkt", 250),
      p("Super Deluxe Vedi", "1 Pkt", 400),
      p("Strip Wala (100 pcs)", "1 Box", 350),
      p("Chorsa Crackers (100 pcs)", "1 Box", 500),
      p("Paper Bomb (50 pcs)", "1 Box", 150),
      p("Classic Bomb (10 pcs)", "1 Box", 300),
      p("Thunderbolt Crackers", "1 Pkt", 450),
    ],
  },
  {
    id: "flowerpots",
    name: "🌸 Flower Pots",
    products: [
      p("Small Flower Pot (Green)", "5 Pcs", 100),
      p("Big Flower Pot (Green)", "5 Pcs", 200),
      p("Special Flower Pot (Color)", "5 Pcs", 300),
      p("Asoka Flower Pot", "5 Pcs", 350),
      p("Multicolor Flower Pot", "5 Pcs", 400),
      p("Deluxe Flower Pot", "5 Pcs", 500),
      p("Giant Flower Pot", "3 Pcs", 600),
      p("Premium Flower Pot", "3 Pcs", 750),
    ],
  },
  {
    id: "chakkars",
    name: "🌀 Ground Chakkars",
    products: [
      p("Small Ground Chakkar", "10 Pcs", 100),
      p("Special Ground Chakkar", "10 Pcs", 150),
      p("Asoka Chakkar", "10 Pcs", 200),
      p("Deluxe Chakkar", "10 Pcs", 300),
      p("Big Ground Chakkar", "5 Pcs", 250),
      p("Disco Chakkar", "5 Pcs", 350),
      p("Mega Chakkar", "5 Pcs", 500),
      p("Whistling Chakkar", "5 Pcs", 400),
    ],
  },
  {
    id: "sparklers",
    name: "✨ Sparklers",
    products: [
      p("7cm Electric Sparkler", "10 Boxes", 100),
      p("7cm Color Sparkler", "10 Boxes", 120),
      p("7cm Red Sparkler", "10 Boxes", 120),
      p("7cm Green Sparkler", "10 Boxes", 120),
      p("10cm Electric Sparkler", "10 Boxes", 150),
      p("10cm Color Sparkler", "10 Boxes", 180),
      p("10cm Red Sparkler", "10 Boxes", 180),
      p("10cm Green Sparkler", "10 Boxes", 180),
      p("12cm Electric Sparkler", "10 Boxes", 200),
      p("12cm Color Sparkler", "10 Boxes", 250),
      p("15cm Electric Sparkler", "10 Boxes", 300),
      p("15cm Color Sparkler", "10 Boxes", 350),
      p("15cm Red Sparkler", "10 Boxes", 350),
      p("15cm Green Sparkler", "10 Boxes", 350),
      p("30cm Electric Sparkler", "5 Boxes", 400),
      p("30cm Color Sparkler", "5 Boxes", 500),
      p("30cm Red Sparkler", "5 Boxes", 500),
      p("30cm Green Sparkler", "5 Boxes", 500),
      p("50cm Electric Sparkler", "5 Boxes", 600),
      p("50cm Color Sparkler", "5 Boxes", 700),
      p("50cm Red Sparkler", "5 Boxes", 700),
      p("50cm Green Sparkler", "5 Boxes", 700),
    ],
  },
  {
    id: "pencil",
    name: "🖊️ Pencil Pattasu",
    products: [
      p("Twinkling Star", "10 Pcs", 150),
      p("Color Pencil", "10 Pcs", 200),
      p("Navrang Pencil", "10 Pcs", 250),
      p("Color Rocket Pencil", "10 Pcs", 300),
      p("Mega Star Pencil", "5 Pcs", 350),
      p("Deluxe Pencil", "5 Pcs", 400),
      p("Super Pencil", "5 Pcs", 500),
    ],
  },
  {
    id: "rockets",
    name: "🚀 Sky Rockets",
    products: [
      p("Baby Rocket", "5 Pcs", 100),
      p("Rocket Bomb", "5 Pcs", 200),
      p("Echo Music Rocket", "5 Pcs", 350),
      p("Lunik Sound Rocket", "5 Pcs", 500),
    ],
  },
  {
    id: "bijili",
    name: "⚡ Bijili",
    products: [
      p("Red Bijili (50 pcs)", "1 Box", 100),
      p("Red Bijili (100 pcs)", "1 Box", 180),
    ],
  },
  {
    id: "bombs",
    name: "💣 Bomb Items",
    products: [
      p("Bullet Bomb", "10 Pcs", 200),
      p("Atom Bomb", "10 Pcs", 300),
      p("Hydro Bomb", "10 Pcs", 350),
      p("King Bomb", "5 Pcs", 400),
      p("Classic Bomb", "5 Pcs", 500),
      p("Dinosaur Bomb", "5 Pcs", 600),
      p("Agni Bomb", "5 Pcs", 500),
      p("Digital Bomb", "5 Pcs", 700),
      p("Paper Bomb", "50 Pcs", 150),
      p("2 Sound Crackers", "10 Pcs", 250),
      p("Mega Thunder Bomb", "5 Pcs", 800),
    ],
  },
  {
    id: "wala",
    name: "🧨 Wala Garland",
    products: [
      p("1000 Wala Garland", "1 Pkt", 500),
      p("2000 Wala Garland", "1 Pkt", 900),
      p("5000 Wala Garland", "1 Pkt", 2000),
      p("10000 Wala Garland", "1 Pkt", 3500),
      p("Deluxe 1000 Wala", "1 Pkt", 700),
      p("Deluxe 2000 Wala", "1 Pkt", 1200),
      p("Deluxe 5000 Wala", "1 Pkt", 2500),
      p("Chorsa 1000 Wala", "1 Pkt", 600),
      p("Chorsa 2000 Wala", "1 Pkt", 1000),
      p("Chorsa 5000 Wala", "1 Pkt", 2200),
      p("Giant 1000 Wala", "1 Pkt", 800),
      p("Giant 2000 Wala", "1 Pkt", 1400),
      p("Giant 5000 Wala", "1 Pkt", 3000),
      p("10K Watts Special", "1 Pkt", 5000),
    ],
  },
  {
    id: "skynight",
    name: "🌙 Sky Night Celebrations",
    products: [
      p("Fancy Pipe - Single Shot", "5 Pcs", 200),
      p("Fancy Pipe - 3 Shot", "5 Pcs", 400),
      p("Fancy Pipe - 5 Shot", "3 Pcs", 500),
      p("Smoke Pipe (Color)", "5 Pcs", 250),
      p("Smoke Shot (Color)", "5 Pcs", 300),
      p("Chotta Pipe", "10 Pcs", 200),
      p("Mini Aerial", "5 Pcs", 350),
      p("Color Shots", "5 Pcs", 400),
      p("Single Aerial", "3 Pcs", 500),
      p("Double Aerial", "3 Pcs", 700),
      p("Multi Aerial", "2 Pcs", 800),
      p("Comet Shot", "5 Pcs", 450),
      p("Whistle Shot", "5 Pcs", 350),
      p("Parachute", "5 Pcs", 300),
      p("Sky Lantern", "3 Pcs", 250),
    ],
  },
  {
    id: "fancyshots",
    name: "🎆 Repeating Multicolour Fancy Shots",
    products: [
      p("7 Shots", "1 Box", 350),
      p("12 Shots", "1 Box", 600),
      p("25 Shots", "1 Box", 1000),
      p("30 Shots", "1 Box", 1200),
      p("50 Shots", "1 Box", 1800),
      p("60 Shots", "1 Box", 2200),
      p("100 Shots", "1 Box", 3500),
      p("120 Shots", "1 Box", 4000),
      p("200 Shots", "1 Box", 6000),
      p("240 Shots", "1 Box", 7500),
    ],
  },
  {
    id: "nightfancy",
    name: "🎇 Night Fancy Celebration",
    products: [
      p("Asrafi Crackling", "3 Pcs", 300),
      p("Drone", "3 Pcs", 400),
      p("Photo Flash", "5 Pcs", 200),
      p("Silver Shower", "5 Pcs", 350),
      p("Gold Shower", "5 Pcs", 400),
      p("Color Fountain Small", "3 Pcs", 250),
      p("Color Fountain Big", "3 Pcs", 500),
      p("Mega Fountain", "1 Pc", 600),
      p("Crackling Shower", "5 Pcs", 350),
      p("Whistling Shower", "5 Pcs", 300),
      p("Magic Shower", "3 Pcs", 450),
      p("Rainbow Fountain", "3 Pcs", 500),
      p("Fire Works Combo", "1 Set", 800),
      p("Galaxy Fountain", "1 Pc", 700),
      p("Peacock Shower", "3 Pcs", 550),
      p("Thunder Shower", "3 Pcs", 400),
      p("Diamond Shower", "3 Pcs", 600),
      p("Royal Fountain", "1 Pc", 900),
    ],
  },
  {
    id: "fancypots",
    name: "🏺 Fancy Flower Pots",
    products: [
      p("Fancy Pot Small", "5 Pcs", 300),
      p("Fancy Pot Medium", "5 Pcs", 500),
      p("Fancy Pot Large", "3 Pcs", 700),
    ],
  },
  {
    id: "colormatches",
    name: "🔥 Color Matches",
    products: [
      p("Color Match Small", "10 Boxes", 100),
      p("Color Match Medium", "10 Boxes", 150),
      p("Color Match Large", "10 Boxes", 200),
      p("Deluxe Color Match", "5 Boxes", 250),
      p("Premium Color Match", "5 Boxes", 350),
    ],
  },
  {
    id: "toys",
    name: "🧸 Children Toys",
    products: [
      p("Snake Tablet", "10 Pcs", 50),
      p("Flower Caps (Roll)", "5 Rolls", 100),
      p("Pistol Caps (Roll)", "5 Rolls", 80),
    ],
  },
  {
    id: "newarrivals",
    name: "🎁 New Arrivals & Gift Boxes",
    products: [
      p("Gift Box - Economy", "1 Box", 1000),
      p("Gift Box - Standard", "1 Box", 2000),
      p("Gift Box - Premium", "1 Box", 3000),
      p("Gift Box - Deluxe", "1 Box", 5000),
      p("Gift Box - Royal", "1 Box", 7500),
      p("Gift Box - Supreme", "1 Box", 10000),
      p("Mega Gift Box", "1 Box", 15000),
      p("Family Combo - Small", "1 Box", 1500),
      p("Family Combo - Medium", "1 Box", 2500),
      p("Family Combo - Large", "1 Box", 4000),
      p("Family Combo - XL", "1 Box", 6000),
      p("Kids Special Box", "1 Box", 800),
      p("Sound Special Box", "1 Box", 2000),
      p("Sky Special Box", "1 Box", 3500),
      p("Sparkler Gift Set", "1 Box", 500),
      p("Ground Chakkar Set", "1 Box", 700),
      p("Complete Diwali Box", "1 Box", 20000),
    ],
  },
  {
    id: "familypacks",
    name: "👨‍👩‍👧‍👦 Family Packs",
    products: [
      p("Family Pack - Basic", "1 Pack", 3000),
      p("Family Pack - Standard", "1 Pack", 5000),
      p("Family Pack - Premium", "1 Pack", 8000),
      p("Family Pack - Grand", "1 Pack", 12000),
    ],
  },
];
