export type SeedProfile = {
  id: string;
  name: string;
  age: number;
  university: string;
  major: string;
  distance: string;
  distanceKm: number;
  image: string;
  bio: string;
  prompt: string;
  answer: string;
  interests: string[];
  sharedInterests: string[];
  online?: boolean;
};

export type SeedMessage = {
  from: "them" | "you";
  text: string;
  time: string;
};

export const seedProfiles: SeedProfile[] = [
  {
    id: "amelia",
    name: "Amelia",
    age: 21,
    university: "Universitas Indonesia",
    major: "Psikologi, tahun 3",
    distance: "1,2 km",
    distanceKm: 1.2,
    image: "/profiles/amelia.jpg",
    bio: "Paling bahagia kalau lagi jalan kaki tanpa tujuan, lalu berakhir di kedai kopi yang belum pernah dicoba.",
    prompt: "Tempat paling pas buat ngobrol lama?",
    answer: "Tangga perpus UI habis hujan. Bawa kopi, ya.",
    interests: ["Film indie", "Kopi", "Jalan kaki", "Buku"],
    sharedInterests: ["Kopi", "Film indie"],
    online: true,
  },
  {
    id: "ray",
    name: "Rayhan",
    age: 22,
    university: "BINUS University",
    major: "Desain Komunikasi Visual",
    distance: "3,8 km",
    distanceKm: 3.8,
    image: "/profiles/ray.jpg",
    bio: "Bikin poster gig kecil, koleksi piringan hitam, dan selalu punya rekomendasi makan malam.",
    prompt: "Lagu buat perjalanan pulang?",
    answer: "Apa saja dari Reality Club, volume agak keras.",
    interests: ["Musik live", "Desain", "Kuliner", "Vinyl"],
    sharedInterests: ["Musik live", "Kuliner"],
  },
  {
    id: "nadia",
    name: "Nadia",
    age: 20,
    university: "Universitas Indonesia",
    major: "Ilmu Komunikasi, tahun 2",
    distance: "900 m",
    distanceKm: 0.9,
    image: "/profiles/nadia.jpg",
    bio: "Anak senja yang lebih suka matahari pagi. Lagi belajar motret dan bikin playlist buat teman-teman.",
    prompt: "Rencana kencan low budget favorit?",
    answer: "Jajan di pasar kaget, terus duduk di taman.",
    interests: ["Fotografi", "Pasar kaget", "Musik", "Kucing"],
    sharedInterests: ["Musik", "Kucing"],
    online: true,
  },
  {
    id: "dimas",
    name: "Dimas",
    age: 23,
    university: "Universitas Indonesia",
    major: "Ilmu Komputer, tahun 4",
    distance: "2,1 km",
    distanceKm: 2.1,
    image: "/profiles/dimas.jpg",
    bio: "Kalau nggak di lab, mungkin lagi cari lapangan basket atau bikin mi tengah malam.",
    prompt: "Aku bisa kalah debat soal…",
    answer: "Kenapa mi kuah lebih enak dari mi goreng.",
    interests: ["Basket", "Teknologi", "Mi ayam", "Board game"],
    sharedInterests: ["Board game", "Kuliner"],
  },
  {
    id: "maya",
    name: "Maya",
    age: 22,
    university: "Universitas Indonesia",
    major: "Sastra Inggris, tahun 3",
    distance: "1,7 km",
    distanceKm: 1.7,
    image: "/profiles/maya.jpg",
    bio: "Punya klub baca berdua dengan diri sendiri. Anggota baru selalu diterima.",
    prompt: "Hal kecil yang bikin hariku?",
    answer: "Orang yang inget pesanan kopi teman-temannya.",
    interests: ["Buku", "Teater", "Kopi", "Museum"],
    sharedInterests: ["Buku", "Kopi"],
    online: true,
  },
  {
    id: "faris",
    name: "Faris",
    age: 21,
    university: "BINUS University",
    major: "Manajemen, tahun 3",
    distance: "4,2 km",
    distanceKm: 4.2,
    image: "/profiles/faris.jpg",
    bio: "Suka nyobain tempat makan baru. Teman-teman bilang aku pemilih, tapi soal sambal aku fleksibel.",
    prompt: "Kita mungkin cocok kalau…",
    answer: "Kamu mau berbagi kentang goreng. Mungkin.",
    interests: ["Kuliner", "Lari", "Film", "Kopi"],
    sharedInterests: ["Kuliner", "Kopi"],
  },
  {
    id: "tara",
    name: "Tara",
    age: 20,
    university: "Universitas Negeri Jakarta",
    major: "Arsitektur, tahun 2",
    distance: "8,4 km",
    distanceKm: 8.4,
    image: "/profiles/tara.jpg",
    bio: "Menggambar bangunan yang belum ada sambil cari es krim paling enak di Depok.",
    prompt: "Ide spontan yang selalu aku iyakan?",
    answer: "Naik KRL satu stasiun lebih jauh buat cari dessert.",
    interests: ["Arsitektur", "Dessert", "Jalan-jalan", "Seni"],
    sharedInterests: ["Seni", "Jalan-jalan"],
  },
  {
    id: "kevin",
    name: "Kevin",
    age: 24,
    university: "UPN Veteran Jakarta",
    major: "Kedokteran, tahun 5",
    distance: "7,1 km",
    distanceKm: 7.1,
    image: "/profiles/kevin.jpg",
    bio: "Jadwal agak padat, tapi selalu luang buat jalan pagi dan sarapan bubur.",
    prompt: "Yang ingin aku pelajari tahun ini?",
    answer: "Masak satu menu yang bukan mi instan.",
    interests: ["Jalan pagi", "Memasak", "Podcast", "Bulu tangkis"],
    sharedInterests: ["Jalan pagi", "Podcast"],
  },
];

export const seedLikes = ["maya", "ray", "tara"];

export const seedMatchIds = ["nadia", "faris", "kevin"];

export const seedMessages: Record<string, SeedMessage[]> = {
  nadia: [
    {
      from: "them",
      text: "Hai! Playlist yang kamu share enak juga 👀",
      time: "10.14",
    },
    {
      from: "you",
      text: "Lagu terakhirnya wajib masuk playlist jalan sore",
      time: "10.17",
    },
    {
      from: "them",
      text: "Setuju. Ada rekomendasi tempat jalan sore?",
      time: "10.19",
    },
  ],
  faris: [
    {
      from: "them",
      text: "Sudah nemu tempat makan enak minggu ini?",
      time: "Kemarin",
    },
    {
      from: "you",
      text: "Ada warung ramen kecil dekat Margonda!",
      time: "Kemarin",
    },
  ],
  kevin: [
    {
      from: "them",
      text: "Pagi di UI enak banget buat jalan kaki",
      time: "Senin",
    },
  ],
};

export const currentUser = {
  name: "Alya",
  age: 21,
  university: "Universitas Indonesia",
  major: "Desain Komunikasi Visual",
  image: "/profiles/alya.jpg",
  interests: ["Kopi", "Film indie", "Desain", "Jalan kaki"],
  bio: "Suka percakapan yang terus nyambung, tempat baru, dan rencana kecil yang jadi cerita.",
};
