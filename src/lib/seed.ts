import { prisma } from "./prisma";

const products = [
  {
    id: "du-001",
    name: "Dental Unit Aria Pro",
    originalPrice: 1050000,
    promoPrice: 899000,
    description:
      "Dental unit modern dengan ergonomi superior, dilengkapi sistem kontrol sentuh, lampu LED tanpa bayangan, dan kursi elektrik dengan memory preset. Cocok untuk klinik dan rumah sakit gigi.",
    specs: {
      voltage: "220V / 50-60Hz",
      "air pressure": "5-7 bar",
      "water pressure": "2-3 bar",
      "weight": "180 kg",
      dimensions: "1500 x 800 x 1900 mm",
      "chair tilt": "0-90 derajat",
      "light intensity": "40,000 - 60,000 Lux",
    },
    category: "DU",
    imageUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
  },
  {
    id: "du-002",
    name: "Dental Unit Dentax Z5",
    originalPrice: 1350000,
    promoPrice: 1149000,
    description:
      "Dental unit flagship dengan sistem navigasi 3D, built-in intraoral camera, dan sistem aspirasi otomatis. Desain futuristik dengan layar touchscreen 10 inci.",
    specs: {
      voltage: "220V / 50-60Hz",
      "air pressure": "6-8 bar",
      "water pressure": "2-4 bar",
      "weight": "220 kg",
      dimensions: "1600 x 900 x 2000 mm",
      "chair tilt": "0-95 derajat",
      "light intensity": "50,000 - 80,000 Lux",
    },
    category: "DU",
    imageUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80",
  },
  {
    id: "eq-001",
    name: "Autoclave Sterilisator M-24",
    originalPrice: 290000,
    promoPrice: 249000,
    description:
      "Autoclave kelas B dengan siklus sterilisasi cepat 12 menit. Layar LCD, pencetakan otomatis, dan sistem pengeringan terintegrasi. Cocok untuk instrumen dental dan surgical.",
    specs: {
      voltage: "220V / 50-60Hz",
      chamber: "24 liter",
      "max temperature": "134°C",
      "cycle time": "12-30 menit",
      weight: "45 kg",
      dimensions: "500 x 400 x 400 mm",
      "sterilization class": "Kelas B",
    },
    category: "Equipment",
    imageUrl: "https://images.unsplash.com/photo-1581595219315-a187dd40c322?w=800&q=80",
  },
  {
    id: "eq-002",
    name: "X-Ray Panoramic OP300",
    originalPrice: 1550000,
    promoPrice: 1299000,
    description:
      "Panoramic X-Ray dengan teknologi CBCT 3D. Dosis radiasi rendah, pencitraan resolusi tinggi, dan software analisis terintegrasi. Ideal untuk diagnostik gigi dan mulut.",
    specs: {
      voltage: "220V / 50-60Hz",
      "tube voltage": "60-90 kV",
      "tube current": "2-15 mA",
      "focal spot": "0.5 mm",
      "magnification": "1.25x",
      weight: "150 kg",
      dimensions: "1200 x 1000 x 2000 mm",
    },
    category: "Equipment",
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
  },
  {
    id: "bhp-001",
    name: "Composite Resin Aesthetic A2",
    originalPrice: 5200,
    promoPrice: 4200,
    description:
      "Composite resin nano-hybrid untuk restorasi estetik anterior dan posterior. Tersedia dalam 16 shade warna. Daya tahan tinggi, polimerisasi rendah, dan hasil akhir mengkilap alami.",
    specs: {
      type: "Nano-hybrid",
      shades: "16 warna (A1-D4)",
      "filler content": "78% by weight",
      "particle size": "0.04 - 3 μm",
      "depth of cure": "4 mm",
      "shelf life": "3 tahun",
      packaging: "Syringe 4g",
    },
    category: "BHP",
    imageUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
  },
  {
    id: "bhp-002",
    name: "Alginate Impression Powder",
    originalPrice: 2800,
    promoPrice: 2200,
    description:
      "Alginate berkualitas tinggi dengan waktu kerja optimal. Memberikan cetakan presisi tinggi dengan detail sempurna. Tersedia rasa strawberry dan mint.",
    specs: {
      type: "Irreversible hydrocolloid",
      "setting time": "2-3 menit",
      "working time": "1.5 menit",
      flavor: "Strawberry, Mint",
      packaging: "1 kg / can",
      "shelf life": "2 tahun",
      "storage temp": "15-25°C",
    },
    category: "BHP",
    imageUrl: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=80",
  },
];

export async function seedProducts() {
  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: product,
      create: product,
    });
  }
  console.log("Seed completed: products inserted");
}
