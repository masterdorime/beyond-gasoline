export const CAR_CATEGORIES = [
  { id: 'ALL', label: 'Semua', full: 'Semua kendaraan' },
  { id: 'BEV', label: 'BEV', full: 'Battery Electric Vehicle — listrik murni' },
  { id: 'HEV', label: 'HEV', full: 'Hybrid Electric Vehicle — hybrid tanpa colokan' },
  { id: 'PHEV', label: 'PHEV', full: 'Plug-in Hybrid — hybrid yang bisa dicas' },
  { id: 'FCEV', label: 'FCEV', full: 'Fuel Cell Electric Vehicle — listrik dari hidrogen' },
];

export const CARS = [
  {
    id: 'bz4x',
    name: 'Toyota bZ4X',
    brand: 'Toyota',
    category: 'BEV',
    body: 'SUV',
    year: '2022–kini',
    tagline: 'SUV listrik murni Toyota',
    description:
      'SUV listrik murni Toyota. Baterai lithium-ion di lantai, penggerak FWD atau AWD; nama bZ berarti beyond Zero.',
    credit: 'Alexander Migl',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:Toyota_bZ4X_Automesse_Ludwigsburg_2022_1X7A5895.jpg',
  },
  {
    id: 'model3',
    name: 'Tesla Model 3',
    brand: 'Tesla',
    category: 'BEV',
    body: 'Sedan',
    year: '2017–kini',
    tagline: 'Sedan listrik global',
    description:
      'Sedan listrik murni dengan baterai lithium-ion; pengisian cepat dan pembaruan perangkat lunak lewat OTA.',
    credit: 'Alexander-93',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:Tesla_Model_3_(2023)_Autofr%C3%BChling_Ulm_IMG_9282.jpg',
  },
  {
    id: 'ioniq5',
    name: 'Hyundai Ioniq 5',
    brand: 'Hyundai',
    category: 'BEV',
    body: 'Crossover',
    year: '2021–kini',
    tagline: 'Crossover 800 volt',
    description:
      'Crossover listrik platform E-GMP 800 V; pengisian DC cepat, tersedia AWD, dan fitur V2L untuk peralatan listrik luar.',
    credit: 'c M 93',
    license: 'CC BY-SA 3.0 de',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/',
    source:
      'https://commons.wikimedia.org/wiki/File:Hyundai_Ioniq_5_AWD_Techniq-Paket_%E2%80%93_f_31122024.jpg',
  },
  {
    id: 'atto3',
    name: 'BYD Atto 3',
    brand: 'BYD',
    category: 'BEV',
    body: 'SUV',
    year: '2022–kini',
    tagline: 'SUV listrik baterai Blade',
    description:
      'SUV listrik dengan baterai Blade LFP buatan BYD; populer di Asia, termasuk pasar Indonesia.',
    credit: 'Alexander Migl',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:BYD_Atto_3_1X7A6491.jpg',
  },
  {
    id: 'airev',
    name: 'Wuling Air EV',
    brand: 'Wuling',
    category: 'BEV',
    body: 'City car',
    year: '2022–kini',
    tagline: 'BEV kota',
    description:
      'Mobil listrik kota yang ringkas; populer di Indonesia sebagai BEV harian untuk rute pendek.',
    credit: 'Chanokchon',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:2023_Wuling_Air_EV_Standard_Range.jpg',
  },
  {
    id: 'id4',
    name: 'Volkswagen ID.4',
    brand: 'Volkswagen',
    category: 'BEV',
    body: 'SUV',
    year: '2020–kini',
    tagline: 'SUV listrik global',
    description:
      'SUV listrik global Volkswagen di atas platform MEB; tersedia penggerak RWD dan AWD.',
    credit: 'LuvsMG481',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:2025_Volkswagen_ID4_Pro_Redspot_front.jpg',
  },
  {
    id: 'leaf',
    name: 'Nissan Leaf',
    brand: 'Nissan',
    category: 'BEV',
    body: 'Hatchback',
    year: '2010–kini',
    tagline: 'Pelopor BEV massal',
    description:
      'Hatchback listrik murni; generasi pertamanya (2010) menjadi salah satu pelopor BEV massal.',
    credit: 'Alexander Migl',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:Nissan_Leaf_(ZE2)_autoMOBIL_T%C3%BCbingen_2025_DSC_2752.jpg',
  },
  {
    id: 'prius',
    name: 'Toyota Prius',
    brand: 'Toyota',
    category: 'HEV',
    body: 'Liftback',
    year: '1997–kini',
    tagline: 'Hybrid tanpa colokan',
    description:
      'Pelopor hybrid massal. Baterai diisi mesin bensin dan pengereman regeneratif—tidak perlu dicas dari luar.',
    credit: 'c M 93',
    license: 'CC BY-SA 3.0 de',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/',
    source:
      'https://commons.wikimedia.org/wiki/File:Toyota_Prius_2.0_HEV_Limited_(V)_%E2%80%93_f_18112022.jpg',
  },
  {
    id: 'innova',
    name: 'Toyota Innova Zenix Hybrid',
    brand: 'Toyota',
    category: 'HEV',
    body: 'MPV',
    year: '2022–kini',
    tagline: 'MPV hybrid Indonesia',
    description:
      'MPV hybrid yang populer di Indonesia: mesin bensin dan motor listrik bekerja bersama, tanpa perlu dicas eksternal.',
    credit: 'c M 93',
    license: 'CC BY-SA 3.0 de',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/',
    source:
      'https://commons.wikimedia.org/wiki/File:Toyota_Innova_Zenix_2.0_V_(III)_%E2%80%93_f_22032025.jpg',
  },
  {
    id: 'rav4prime',
    name: 'Toyota RAV4 Prime',
    brand: 'Toyota',
    category: 'PHEV',
    body: 'SUV',
    year: '2021–kini',
    tagline: 'Plug-in hybrid SUV',
    description:
      'SUV plug-in hybrid: baterai dapat diisi dari luar untuk jarak listrik; mesin bensin menjadi cadangan.',
    credit: 'Mr.choppers',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:2024_Toyota_RAV4_Prime_XSE_Premium_in_Silver_Sky_with_Midnight_Black_roof,_front_left.jpg',
  },
  {
    id: 'mirai',
    name: 'Toyota Mirai',
    brand: 'Toyota',
    category: 'FCEV',
    body: 'Sedan',
    year: '2021–kini',
    tagline: 'Sedan listrik hidrogen',
    description:
      'Sedan listrik hidrogen. H₂ di tangki 700 bar diubah fuel cell menjadi listrik; pengisian 3–5 menit, emisi hanya air.',
    credit: 'Alexander Migl',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:Toyota_Mirai_(JPD20)_IMG_5303.jpg',
  },
  {
    id: 'nexo',
    name: 'Hyundai Nexo',
    brand: 'Hyundai',
    category: 'FCEV',
    body: 'SUV',
    year: '2018–kini',
    tagline: 'SUV listrik hidrogen',
    description:
      'SUV listrik hidrogen dengan tangki H₂ bertekanan tinggi dan fuel cell; pengisian beberapa menit, emisi hanya air.',
    credit: 'Alexander Migl',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:Hyundai_Nexo_IAA_2021_1X7A0241.jpg',
  },
];
