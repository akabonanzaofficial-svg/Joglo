export type PropertyImage = {
  url: string;
  label: string;
};

export type Property = {
  id: string;
  slug: string;
  title: string;
  type: 'Joglo Agung' | 'Joglo Sinom' | 'Joglo Krawangan' | 'Limasan' | 'Joglo Joglo';
  location: string;
  price: number;
  negotiable: boolean;
  landArea: number; // m2
  buildingArea: number; // m2
  bedrooms: number;
  bathrooms: number;
  condition: string;
  year: string;
  electricity: string;
  water: string;
  certificate: string;
  featured: boolean;
  description: string;
  highlights: string[];
  facilities: string[];
  images: PropertyImage[];
};

export const WHATSAPP_NUMBER = '6281234567890';

const P = (url: string, label: string): PropertyImage => ({
  url,
  label,
});

export const properties: Property[] = [
  {
    id: '1',
    slug: 'joglo-agung-kotagede',
    title: 'Joglo Agung Kayu Jati & Prambanan',
    type: 'Joglo Agung',
    location: 'Kotagede, Yogyakarta',
    price: 2850000000,
    negotiable: true,
    landArea: 620,
    buildingArea: 340,
    bedrooms: 4,
    bathrooms: 3,
    condition: 'Siap Huni',
    year: 'Renovasi 2022',
    electricity: '3500 VA',
    water: 'Sumur Galian + PAM',
    certificate: 'SHM (Sertifikat Hak Milik)',
    featured: true,
    description:
      'Joglo agung peninggalan generasi keempat dengan sokoguru kayu jati solid, kunci-kunci ukir klasik, dan plafon tumpang yang masih utuh. Sudah direnovasi modern di bagian belakang tanpa mengubah ciri khas aslinya. Posisi tenang, privat, dan hanya 10 menit dari pusat kota.',
    highlights: [
      'Sokoguru kayu jati solid asli',
      'Plafon tumpang ukir utuh',
      'Renovasi modern di area belakang',
      'Dekat pusat kota & Keraton',
    ],
    facilities: ['Carport 3 mobil', 'Gazebo taman belakang', 'Wastafel marmer', 'Smart home dasar'],
    images: [
      P('https://images.pexels.com/photos/41472288/pexels-photo-41472288.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Tampak Depan Joglo'),
      P('https://images.pexels.com/photos/38281799/pexels-photo-38281799.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Detail Ukir Dinding'),
      P('https://images.pexels.com/photos/12715963/pexels-photo-12715963.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Panel Ukir Antik'),
      P('https://images.pexels.com/photos/37488807/pexels-photo-37488807.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Teras & Pendopo'),
      P('https://images.pexels.com/photos/41303151/pexels-photo-41303151.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Pendopo & Taman'),
      P('https://images.pexels.com/photos/39857941/pexels-photo-39857941.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Suasana Halaman'),
    ],
  },
  {
    id: '2',
    slug: 'joglo-sinom-sleman',
    title: 'Joglo Sinom Tepi Sawah & Kebun',
    type: 'Joglo Sinom',
    location: 'Sleman, Yogyakarta',
    price: 1750000000,
    negotiable: true,
    landArea: 850,
    buildingArea: 210,
    bedrooms: 3,
    bathrooms: 2,
    condition: 'Siap Huni',
    year: 'Dibangun 2019',
    electricity: '2200 VA',
    water: 'Sumur Bor + Tangki',
    certificate: 'SHM (Sertifikat Hak Milik)',
    featured: true,
    description:
      'Joglo sinom yang dindingnya terbuka lebar ke arah sawah. Sengkononya konsep terbuka, cocok keluarga muda atau penginapan privat. Udara sejuk, pemandangan gunung dan sawah terasering langsung dari teras.',
    highlights: [
      'Pemandangan sawah & gunung',
      'Konsep terbuka yang tenang',
      'Cocok rumah tinggal atau vila',
      'Air tanah melimpah',
    ],
    facilities: ['Kebun herbal organik', 'Kolam ikan koi', 'Dapur gandeng', 'Gudang kayu'],
    images: [
      P('https://images.pexels.com/photos/38075389/pexels-photo-38075389.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Tampak Taman'),
      P('https://images.pexels.com/photos/38068138/pexels-photo-38068138.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Tampak Depan'),
      P('https://images.pexels.com/photos/12875156/pexels-photo-12875156.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Kolam & Kebun'),
      P('https://images.pexels.com/photos/5232268/pexels-photo-5232268.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Area Sawah Sekitar'),
      P('https://images.pexels.com/photos/38813919/pexels-photo-38813919.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Suasana Sekitar'),
      P('https://images.pexels.com/photos/17960624/pexels-photo-17960624.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Teras & Taman'),
    ],
  },
  {
    id: '3',
    slug: 'joglo-krawangan-bantul',
    title: 'Joglo Krawangan Asli Abad ke-19',
    type: 'Joglo Krawangan',
    location: 'Bantul, D.I. Yogyakarta',
    price: 1200000000,
    negotiable: false,
    landArea: 450,
    buildingArea: 160,
    bedrooms: 2,
    bathrooms: 2,
    condition: 'Perlu Restorasi Ringan',
    year: 'Perkiraan 1890',
    electricity: '1300 VA',
    water: 'Sumur Galian',
    certificate: 'Girik (Sudah Dapat SHM)',
    featured: false,
    description:
      'Joglo krawangan asli peninggalan 1800an, gagak jati dan plafonnya masih orisinal. Sangat cocok untuk kolektor arsitektur, kafe, atau homestay tematik. Sudah difasilitasi survei restorasi dan dapat bantuan konsultasi ahli kayu.',
    highlights: [
      'Bagian asli abad ke-19',
      'Gagak dan plafon orisinal',
      'Potensi kafe atau homestay',
      'Konsultasi restorasi tersedia',
    ],
    facilities: ['Pendopo lepas', 'Halaman batu alam', 'Kamar mandi luar', 'Listrik sudah naik daya'],
    images: [
      P('https://images.pexels.com/photos/17960625/pexels-photo-17960625.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Tampak Taman'),
      P('https://images.pexels.com/photos/4611340/pexels-photo-4611340.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Detail Ukiran Bunga'),
      P('https://images.pexels.com/photos/34190801/pexels-photo-34190801.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Relief Ukir Sudut'),
      P('https://images.pexels.com/photos/36609018/pexels-photo-36609018.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Pintu Utama Berukir'),
      P('https://images.pexels.com/photos/13548877/pexels-photo-13548877.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Suasana Bangunan'),
      P('https://images.pexels.com/photos/36676836/pexels-photo-36676836.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Pendopo Sekitar'),
    ],
  },
  {
    id: '4',
    slug: 'limasan-modern-ungaran',
    title: 'Limasan Modern Kayu Kelapa',
    type: 'Limasan',
    location: 'Ungaran, Jawa Tengah',
    price: 950000000,
    negotiable: true,
    landArea: 320,
    buildingArea: 180,
    bedrooms: 3,
    bathrooms: 2,
    condition: 'Siap Huni',
    year: 'Dibangun 2021',
    electricity: '2200 VA',
    water: 'PAM + Sumur Cadangan',
    certificate: 'SHM (Sertifikat Hak Milik)',
    featured: true,
    description:
      'Limasan bergaya modern minimalis dengan rangka kayu kelapa solid dan dinding kaca lebar. Cocok untuk keluarga yang ingin nuansa hangat kayu tanpa mengorbankan kesan modern. Suasana teduh dan sangat privat di kawasan bawah kaki gunung.',
    highlights: [
      'Rangka kayu kelapa solid',
      'Dinding kaca lebar modern',
      'Suasana teduh dan privat',
      'Kawasan bawah gunung sejuk',
    ],
    facilities: ['Taman pribadi', 'Teras kayu ulin', 'Dapur island', 'AC 3 unit'],
    images: [
      P('https://images.pexels.com/photos/8925427/pexels-photo-8925427.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Tampak Samping'),
      P('https://images.pexels.com/photos/38218884/pexels-photo-38218884.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Jendela Kaca Lebar'),
      P('https://images.pexels.com/photos/34889930/pexels-photo-34889930.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Detail Fasad Kayu'),
      P('https://images.pexels.com/photos/17695387/pexels-photo-17695387.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Taman Depan'),
      P('https://images.pexels.com/photos/2128329/pexels-photo-2128329.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Suasana Sekitar'),
      P('https://images.pexels.com/photos/33103944/pexels-photo-33103944.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Gazebo Tepi Air'),
    ],
  },
  {
    id: '5',
    slug: 'joglo-pendopo-semarang',
    title: 'Joglo Pendopo Luas untuk Kafe & Event',
    type: 'Joglo Joglo',
    location: 'Semarang, Jawa Tengah',
    price: 3400000000,
    negotiable: true,
    landArea: 1100,
    buildingArea: 480,
    bedrooms: 2,
    bathrooms: 4,
    condition: 'Siap Gunakan',
    year: 'Renovasi Total 2023',
    electricity: '7700 VA',
    water: 'PAM + Sumur',
    certificate: 'SHGB',
    featured: false,
    description:
      'Kompleks joglo + pendopo luas yang sudah dikembangkan sebagai kafe dan tempat acara. Struktur asli dipertahankan, fasilitas komersial lengkap sudah terpasang. Lokasi strategis, ramai, dan akses kendaraan besar lewat.',
    highlights: [
      'Pendopo luas untuk acara',
      'Fasilitas kafe terpasang',
      'Struktur joglo asli',
      'Lokasi strategis ramai',
    ],
    facilities: ['Parkir 30 mobil', 'Panggung & sound system', 'Dapur komersial', 'Ruang penyimpanan'],
    images: [
      P('https://images.pexels.com/photos/41472288/pexels-photo-41472288.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Tampak Depan'),
      P('https://images.pexels.com/photos/41303151/pexels-photo-41303151.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Pendopo Acara'),
      P('https://images.pexels.com/photos/3435793/pexels-photo-3435793.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Gazebo Taman'),
      P('https://images.pexels.com/photos/34717732/pexels-photo-34717732.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Suasana Kompleks'),
      P('https://images.pexels.com/photos/32919165/pexels-photo-32919165.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Area Taman'),
      P('https://images.pexels.com/photos/12715963/pexels-photo-12715963.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Detail Ukir Interior'),
    ],
  },
  {
    id: '6',
    slug: 'joglo-tepi-hulu-kali',
    title: 'Joglo Tepi Sungai Penuh Ketulusan',
    type: 'Joglo Sinom',
    location: 'Magelang, Jawa Tengah',
    price: 2100000000,
    negotiable: true,
    landArea: 700,
    buildingArea: 250,
    bedrooms: 4,
    bathrooms: 3,
    condition: 'Siap Huni',
    year: 'Renovasi 2020',
    electricity: '2200 VA',
    water: 'Sumur Galian + Air Pegunungan',
    certificate: 'SHM (Sertifikat Hak Milik)',
    featured: false,
    description:
      'Joglo tepi sungai dengan air terjun kecil di belakang rumah. Suasana hening penuh, burung, dan udara pegunungan. Ideal untuk rumah tinggal sekaligus retreat. Akses mobil sampai depan pintu.',
    highlights: [
      'Air terjun kecil di pekarangan',
      'Suasana pegunungan hening',
      'Ideal untuk rumah atau retreat',
      'Akses mobil sampai depan',
    ],
    facilities: ['Gazebo tepi air', 'Jalan kendaraan', 'Area api unggun', 'Lumbung kayu kecil'],
    images: [
      P('https://images.pexels.com/photos/34954314/pexels-photo-34954314.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Tampak Taman'),
      P('https://images.pexels.com/photos/5864687/pexels-photo-5864687.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Suasana Hutan Sekitar'),
      P('https://images.pexels.com/photos/12875156/pexels-photo-12875156.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Kolam & Tanaman'),
      P('https://images.pexels.com/photos/2872419/pexels-photo-2872419.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Jembatan & Gazebo'),
      P('https://images.pexels.com/photos/1266827/pexels-photo-1266827.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Pavilion Tepi Air'),
      P('https://images.pexels.com/photos/32217293/pexels-photo-32217293.jpeg?auto=compress&cs=tinysrgb&w=1600', 'Detail Ukir Kayu'),
    ],
  },
];

export const formatPrice = (price: number): string =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);
