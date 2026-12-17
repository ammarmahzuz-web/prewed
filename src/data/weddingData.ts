export type AttendanceStatus = 'hadir' | 'tidak_hadir' | 'ragu';

export interface PersonProfile {
  roleLabel: string;
  shortName: string;
  fullName: string;
  parentsLine: string;
  instagramHandle: string;
  instagramUrl: string;
  photo: string;
  photoAlt: string;
  photoClassName?: string;
}

export interface EventSchedule {
  id: string;
  title: string;
  dayDate: string;
  timeRange: string;
  venueName: string;
  address: string;
  mapsUrl: string;
}

export interface StoryMilestone {
  id: string;
  title: string;
  period: string;
  narrative: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subcaption: string;
  span: 'wide' | 'portrait';
  imageClassName?: string;
}

export interface GiftAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface WishEntry {
  id: string;
  name: string;
  message: string;
  attendance: AttendanceStatus;
  createdAt: string;
}

export interface WeddingConfig {
  /** Ganti jalur gambar di sini ketika foto asli sudah siap. */
  assets: {
    coverCouple: string;
    brideSolo: string;
    groomSolo: string;
    palaceGarden: string;
    heroFountain: string;
    palaceFloralVignette: string;
    roseGarland: string;
  };
  coupleShort: string;
  monogram: string;
  eyebrow: string;
  weddingDateIso: string;
  weddingEndIso: string;
  weddingDateLabel: string;
  weddingDateNumeric: string;
  cityLabel: string;
  venueShort: string;
  quote: {
    text: string;
    source: string;
  };
  greeting: {
    title: string;
    arabicNote: string;
    intro: string;
  };
  bride: PersonProfile;
  groom: PersonProfile;
  saveTheDate: {
    title: string;
    subtitle: string;
    photo: string;
    photoAlt: string;
  };
  events: EventSchedule[];
  loveStory: {
    title: string;
    intro: string;
    photo: string;
    photoAlt: string;
    milestones: StoryMilestone[];
  };
  gallery: {
    title: string;
    subtitle: string;
    photos: GalleryPhoto[];
    keepsakeLine: string;
  };
  streaming: {
    title: string;
    description: string;
    dayDate: string;
    timeLabel: string;
    platform: string;
    streamUrl: string;
    buttonLabel: string;
  };
  gift: {
    title: string;
    description: string;
    accounts: GiftAccount[];
    shipping: {
      recipient: string;
      address: string;
      phone: string;
    };
  };
  rsvp: {
    title: string;
    subtitle: string;
  };
  closing: {
    photo: string;
    photoAlt: string;
    message: string;
    salutation: string;
    familyLine: string;
    footerNote: string;
  };
}

const ASSETS = {
  coverCouple: '/src/assets/images/couple_cover_portrait_1797474701716.jpg',
  brideSolo: '/src/assets/images/bride_solo_portrait_1797474701869.jpg',
  groomSolo: '/src/assets/images/groom_solo_portrait_1797474704058.jpg',
  palaceGarden: '/src/assets/images/palace_garden_scene_1797474696815.jpg',
  heroFountain: '/src/assets/images/hero_fountain_backdrop_1797474697172.jpg',
  palaceFloralVignette: '/src/assets/images/palace_floral_vignette_1797474698708.jpg',
  roseGarland: '/src/assets/images/rose_garland_alpha.png',
} as const;

export const WEDDING_DATA: WeddingConfig = {
  assets: ASSETS,
  coupleShort: 'Nadira & Rafi',
  monogram: 'N & R',
  eyebrow: 'The Wedding Of',
  weddingDateIso: '2027-04-25T08:00:00+07:00',
  weddingEndIso: '2027-04-25T14:00:00+07:00',
  weddingDateLabel: 'Minggu, 25 April 2027',
  weddingDateNumeric: '25 · 04 · 2027',
  cityLabel: 'Yogyakarta',
  venueShort: 'Pendopo Taman Sari, Yogyakarta',
  quote: {
    text: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir.',
    source: 'QS. Ar-Rum : 21',
  },
  greeting: {
    title: 'Bride & Groom',
    arabicNote: 'Assalamu’alaikum Warahmatullahi Wabarakatuh',
    intro:
      'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan acara pernikahan putra-putri kami yang Insya Allah akan dilaksanakan dengan penuh kebahagiaan.',
  },
  bride: {
    roleLabel: 'Mempelai Wanita',
    shortName: 'Nadira',
    fullName: 'Nadira Aulia Putri',
    parentsLine: 'Putri pertama dari Bapak Hendra Kusuma & Ibu Ratna Dewi',
    instagramHandle: '@nadira.aulia',
    instagramUrl: 'https://instagram.com',
    photo: ASSETS.brideSolo,
    photoAlt: 'Potret mempelai wanita Nadira Aulia Putri mengenakan gaun pengantin putih',
    photoClassName: 'object-[68%_15%] scale-[1.28]',
  },
  groom: {
    roleLabel: 'Mempelai Pria',
    shortName: 'Rafi',
    fullName: 'Rafi Pratama Wijaya',
    parentsLine: 'Putra kedua dari Bapak Ahmad Fauzi & Ibu Siti Mariam',
    instagramHandle: '@rafi.pratama',
    instagramUrl: 'https://instagram.com',
    photo: ASSETS.groomSolo,
    photoAlt: 'Potret mempelai pria Rafi Pratama Wijaya mengenakan jas putih gading',
    photoClassName: 'object-[50%_18%] scale-[1.06]',
  },
  saveTheDate: {
    title: 'Save The Date',
    subtitle: 'Menghitung hari menuju momen paling berbahagia dalam hidup kami.',
    photo: ASSETS.coverCouple,
    photoAlt: 'Potret bersama Nadira dan Rafi',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      dayDate: 'Minggu, 25 April 2027',
      timeRange: 'Pukul 08.00 – 10.00 WIB',
      venueName: 'Pendopo Taman Sari',
      address: 'Jl. Tirtodipuran No. 42, Mantrijeron, Kota Yogyakarta, DI Yogyakarta',
      mapsUrl: 'https://maps.google.com/?q=Tirtodipuran+Yogyakarta',
    },
    {
      id: 'resepsi',
      title: 'Resepsi',
      dayDate: 'Minggu, 25 April 2027',
      timeRange: 'Pukul 11.00 – 14.00 WIB',
      venueName: 'Paviliun Mawar Taman Sari',
      address: 'Jl. Tirtodipuran No. 42, Mantrijeron, Kota Yogyakarta, DI Yogyakarta',
      mapsUrl: 'https://maps.google.com/?q=Tirtodipuran+Yogyakarta',
    },
  ],
  loveStory: {
    title: 'Love Story',
    intro: 'Setiap pertemuan sederhana selalu menyimpan rencana terbaik-Nya.',
    photo: ASSETS.coverCouple,
    photoAlt: 'Nadira dan Rafi saling tersenyum hangat',
    milestones: [
      {
        id: 'pertemuan',
        title: 'Awal Bertemu',
        period: 'Maret 2023',
        narrative:
          'Berawal dari sebuah perkenalan singkat di kegiatan komunitas literasi di Yogyakarta. Percakapan yang hangat dan sederhana membuat kami saling merasa nyaman sejak hari pertama.',
      },
      {
        id: 'kedekatan',
        title: 'Menjalin Kasih',
        period: 'Oktober 2024',
        narrative:
          'Seiring waktu berjalan, banyak cerita, doa, dan tawa yang kami lalui bersama. Dari sanalah tumbuh keyakinan untuk melangkah menuju tujuan yang lebih serius.',
      },
      {
        id: 'lamaran',
        title: 'Lamaran',
        period: 'September 2026',
        narrative:
          'Dengan restu hangat kedua orang tua dan keluarga besar, kami resmi mengikat janji dalam prosesi lamaran yang khidmat dan penuh haru.',
      },
      {
        id: 'menikah',
        title: 'Menikah',
        period: 'April 2027',
        narrative:
          'Atas izin dan kehendak Allah SWT, kami siap membuka lembaran baru sebagai sepasang suami istri. Mohon doa restu agar rumah tangga kami senantiasa sakinah, mawaddah, warahmah.',
      },
    ],
  },
  gallery: {
    title: 'Galeri Foto',
    subtitle: 'Potret hangat yang mengabadikan langkah kecil kami menuju hari bahagia.',
    keepsakeLine: 'Satu janji, seumur hidup',
    photos: [
      {
        id: 'gal-1',
        src: ASSETS.coverCouple,
        alt: 'Nadira dan Rafi berpose bersama mengenakan busana pengantin serba putih',
        caption: 'Bersama Menuju Selamanya',
        subcaption: 'Potret Utama',
        span: 'wide',
        imageClassName: 'object-[50%_20%]',
      },
      {
        id: 'gal-2',
        src: ASSETS.brideSolo,
        alt: 'Potret Nadira duduk anggun membawa buket mawar',
        caption: 'Dalam Lembutnya Doa',
        subcaption: 'Mempelai Wanita',
        span: 'portrait',
        imageClassName: 'object-[68%_15%] scale-[1.30]',
      },
      {
        id: 'gal-3',
        src: ASSETS.groomSolo,
        alt: 'Potret Rafi berdiri tegap mengenakan tuksedo putih gading',
        caption: 'Langkah yang Mantap',
        subcaption: 'Mempelai Pria',
        span: 'portrait',
        imageClassName: 'object-[50%_18%]',
      },
      {
        id: 'gal-4',
        src: ASSETS.palaceGarden,
        alt: 'Ilustrasi cat air taman istana putih dengan bunga mawar pastel',
        caption: 'Taman Impian',
        subcaption: 'Ilustrasi Undangan',
        span: 'portrait',
        imageClassName: 'object-center',
      },
    ],
  },
  streaming: {
    title: 'Live Streaming',
    description:
      'Bagi Bapak/Ibu/Saudara/i yang berhalangan hadir secara langsung, kami menyediakan siaran langsung prosesi Akad Nikah agar kita tetap dapat berbagi kebahagiaan dari jarak jauh.',
    dayDate: 'Minggu, 25 April 2027',
    timeLabel: 'Mulai Pukul 08.00 WIB',
    platform: 'YouTube Live',
    streamUrl: 'https://www.youtube.com',
    buttonLabel: 'Tonton Live',
  },
  gift: {
    title: 'Wedding Gift',
    description:
      'Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Namun apabila ingin memberikan tanda kasih secara digital, kami telah menyediakan pilihan di bawah ini.',
    accounts: [
      {
        id: 'bca',
        bankName: 'Bank BCA',
        accountNumber: '1234567890',
        accountHolder: 'Nadira Aulia Putri',
      },
      {
        id: 'mandiri',
        bankName: 'Bank Mandiri',
        accountNumber: '1370009876543',
        accountHolder: 'Rafi Pratama Wijaya',
      },
    ],
    shipping: {
      recipient: 'Nadira Aulia Putri',
      address: 'Jl. Cendrawasih No. 18, Depok, Sleman, DI Yogyakarta 55281',
      phone: '0812-3456-7890',
    },
  },
  rsvp: {
    title: 'Ucapan & Doa',
    subtitle: 'Tuliskan ucapan hangat, doa terbaik, serta konfirmasi kehadiran Anda.',
  },
  closing: {
    photo: ASSETS.coverCouple,
    photoAlt: 'Potret penutup Nadira dan Rafi',
    message:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran serta doa restunya, kami ucapkan terima kasih yang sebesar-besarnya.',
    salutation: 'Wassalamu’alaikum Warahmatullahi Wabarakatuh',
    familyLine: 'Kami yang berbahagia',
    footerNote: 'Keluarga Besar Bapak Hendra Kusuma & Bapak Ahmad Fauzi',
  },
};

export const INITIAL_WISHES: WishEntry[] = [
  {
    id: 'seed-1',
    name: 'Alya Kartika',
    message:
      'Selamat menempuh hidup baru Nadira & Rafi. Semoga menjadi keluarga yang sakinah, mawaddah, warahmah, dan selalu dilimpahi keberkahan.',
    attendance: 'hadir',
    createdAt: '2026-12-16T10:00:00Z',
  },
  {
    id: 'seed-2',
    name: 'Dimas Nugroho',
    message:
      'Barakallahu lakuma wa baraka ‘alaikuma. Mohon maaf belum bisa hadir langsung karena dinas luar kota, doa terbaik selalu menyertai kalian berdua.',
    attendance: 'tidak_hadir',
    createdAt: '2026-12-15T14:30:00Z',
  },
  {
    id: 'seed-3',
    name: 'Nabila Putri & Keluarga',
    message:
      'Masya Allah, ikut terharu dan bahagia. Insya Allah kami sekeluarga hadir menyaksikan momen indah kalian di Yogyakarta.',
    attendance: 'hadir',
    createdAt: '2026-12-14T08:15:00Z',
  },
];

export const CHAPTER_LINKS = [
  { id: 'mempelai', label: 'Mempelai' },
  { id: 'save-the-date', label: 'Acara' },
  { id: 'love-story', label: 'Kisah' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'ucapan', label: 'Ucapan' },
] as const;
