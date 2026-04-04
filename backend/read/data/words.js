// Reading words data organized by levels
export const READING_WORDS = {
  level1: [
    "ba", "bi", "bu", "be", "bo",
    "ca", "ci", "cu", "ce", "co",
    "da", "di", "du", "de", "do",
    "fa", "fi", "fu", "fe", "fo",
    "ga", "gi", "gu", "ge", "go",
    "ha", "hi", "hu", "he", "ho",
    "ja", "ji", "ju", "je", "jo",
    "ka", "ki", "ku", "ke", "ko",
    "la", "li", "lu", "le", "lo",
    "ma", "mi", "mu", "me", "mo",
    "na", "ni", "nu", "ne", "no",
    "pa", "pi", "pu", "pe", "po",
    "ra", "ri", "ru", "re", "ro",
    "sa", "si", "su", "se", "so",
    "ta", "ti", "tu", "te", "to",
    "wa", "wi", "wu", "we", "wo",
    "ya", "yi", "yu", "ye", "yo",
  ],
  level2: [
    // Keluarga & orang
    "ibu", "ayah", "adik", "kakak", "nenek",
    "kakek", "paman", "bibi", "anak", "bayi",
    "teman", "guru", "nama", "orang", "budi",
    "abang", "diri", "dia", "kita", "kami",
    // Anggota tubuh
    "mata", "kaki", "gigi", "pipi", "hidung",
    "mulut", "bibir", "dahi", "dagu", "leher",
    "perut", "jari", "kuku", "lutut", "dada",
    "alis", "lidah", "bahu", "siku", "paha",
    "tumit", "kepala", "badan", "tangan", "betis",
    "telinga", "rambut", "pinggang", "lengan", "punggung",
    // Hewan
    "sapi", "kuda", "ikan", "kucing", "anjing",
    "ayam", "bebek", "ular", "tikus", "domba",
    "kambing", "burung", "lebah", "semut", "lalat",
    "katak", "cacing", "udang", "lele", "singa",
    "rusa", "monyet", "unta", "zebra", "gagak",
    "elang", "angsa", "merak", "nyamuk", "kelinci",
    "gajah", "kerbau", "kerang", "kepik", "kumbang",
    "paus", "hiu", "naga", "kijang", "rubah",
    // Makanan & minuman
    "roti", "susu", "nasi", "gula", "tahu",
    "kue", "teh", "jus", "sayur", "buah",
    "telur", "keju", "tempe", "bakso", "sate",
    "mie", "bubur", "garam", "kecap", "sambal",
    "sup", "soto", "es", "selai", "puding",
    "pisang", "apel", "jeruk", "mangga", "pepaya",
    "semangka", "anggur", "melon", "durian", "salak",
    "jambu", "nanas", "tomat", "wortel", "bayam",
    "kangkung", "jagung", "kacang", "terung", "oncom",
    "rendang", "gulai", "opor", "rawon", "pecel",
    // Benda di rumah
    "meja", "pena", "buku", "rak", "pintu",
    "kursi", "lampu", "rumah", "sapu", "ember",
    "piring", "gelas", "sendok", "garpu", "pisau",
    "kasur", "bantal", "lemari", "cermin", "sisir",
    "handuk", "sabun", "gayung", "jam", "radio",
    "sofa", "tikar", "karpet", "kompor", "panci",
    "wajan", "mangkuk", "teko", "nampan", "lap",
    "jendela", "dinding", "lantai", "tangga", "atap",
    "pagar", "genteng", "paku", "baut", "sekrup",
    // Alam
    "api", "air", "padi", "hujan", "angin",
    "awan", "pohon", "daun", "bunga", "rumput",
    "tanah", "langit", "laut", "pasir", "ombak",
    "batu", "kabut", "embun", "salju", "petir",
    "petak", "ladang", "sawah", "kebun", "hutan",
    // Waktu & angka
    "pagi", "sore", "malam", "hari", "bulan",
    "dua", "tiga", "lima", "satu", "empat",
    "enam", "tujuh", "minggu", "tahun", "detik",
    // Warna
    "merah", "biru", "hijau", "kuning", "putih",
    "hitam", "ungu", "cokelat", "jingga", "emas",
    // Pakaian
    "baju", "celana", "rok", "sepatu", "sandal",
    "kaos", "jaket", "syal", "sarung", "rompi",
    "dasi", "daster", "gesper", "sabuk", "kemeja",
    // Kendaraan
    "mobil", "motor", "bus", "truk", "taksi",
    "becak", "perahu", "kapal", "kereta", "rakit",
    "van", "sampan", "gerobak", "delman", "dokar",
    // Alat sekolah
    "pensil", "penggaris", "papan", "kapur", "tas",
    "krayon", "lem", "gunting", "kertas", "spidol",
    // Sifat
    "besar", "kecil", "tinggi", "panjang", "lebar",
    "tebal", "tipis", "berat", "ringan", "cepat",
    "lambat", "panas", "dingin", "basah", "kering",
    "kotor", "gelap", "terang", "manis", "asam",
    "asin", "pahit", "pedas", "enak", "lembut",
    "keras", "halus", "kasar", "tajam", "tumpul",
    // Kata kerja sederhana
    "jalan", "lari", "duduk", "tidur", "bangun",
    "makan", "minum", "tulis", "baca", "main",
    "cuci", "masak", "jemur", "siram", "tanam",
    "potong", "lipat", "gali", "buka", "tutup",
    "ambil", "taruh", "lempar", "dorong", "tarik",
    // Tempat
    "toko", "pasar", "kantor", "kolam", "taman",
    "gudang", "warung", "bengkel", "klinik", "masjid",
    // Benda lain
    "uang", "kunci", "surat", "foto", "boneka",
    "dadu", "bola", "benang", "jarum", "lilin",
    "kotak", "tong", "karung", "tiang", "rantai",
  ],
  level3: [
    // Kata kerja ber-
    "bermain", "belajar", "berlari", "berenang", "bermimpi",
    "bernyanyi", "berdoa", "berjalan", "berbicara", "berjemur",
    "bercerita", "bersembunyi", "berdandan", "bersabar", "berteriak",
    "berbelanja", "bersepeda", "berkebun", "bersyukur", "berdiri",
    "bergiliran", "berpikir", "berharap", "berjuang", "bersatu",
    "berlatih", "bertemu", "bertanya", "berhenti", "berhitung",
    "bertepuk tangan", "bergotong royong", "bergandengan tangan",
    // Kata kerja me-
    "membaca", "menulis", "menyanyi", "menari", "menggambar",
    "mewarnai", "memasak", "melompat", "membantu", "memotong",
    "menyapu", "mencuci", "menyiram", "menanam", "memanen",
    "menjahit", "merajut", "memancing", "mendorong", "menarik",
    "melempar", "menangkap", "menendang", "memukul", "mengunci",
    "membuka", "menutup", "menghapus", "mengambil", "menaruh",
    "menyusun", "melipat", "menggunting", "menempel", "menyetrika",
    "menyayangi", "menghormati", "meminjam", "mengembalikan", "mengajak",
    "menyiapkan", "membersihkan", "merapikan", "memperbaiki", "mengerjakan",
    "mendengarkan", "memperhatikan", "menghafalkan", "menyelesaikan", "membangunkan",
    // Kata kerja di-
    "dimakan", "diminum", "dibaca", "ditulis", "digambar",
    "dicuci", "dimasak", "dipotong", "dijahit", "dibantu",
    // Kata benda panjang
    "sekolah", "matahari", "pelangi", "kupu-kupu", "binatang",
    "tanaman", "sayuran", "buah-buahan", "minuman", "makanan",
    "mainan", "pakaian", "sepatu", "sandal", "kendaraan",
    "pekerjaan", "keluarga", "tetangga", "halaman", "pekarangan",
    "jendela", "dapur", "kamar", "ruangan", "gedung",
    "perpustakaan", "lapangan", "taman bermain", "rumah sakit", "kantor pos",
    "pasar malam", "kebun binatang", "kolam renang", "tempat tidur", "ruang makan",
    "ruang tamu", "kamar mandi", "halte bus", "stasiun kereta", "bandara",
    // Profesi
    "dokter", "perawat", "polisi", "tentara", "petani",
    "nelayan", "pedagang", "penjahit", "tukang kayu", "tukang masak",
    "guru", "pilot", "sopir", "masinis", "pelaut",
    "penyanyi", "penari", "pelukis", "penulis", "wartawan",
    "insinyur", "arsitek", "apoteker", "pustakawan", "pemadam kebakaran",
    // Sifat panjang
    "cantik", "tampan", "rajin", "pintar", "berani",
    "jujur", "sabar", "sopan", "ramah", "baik hati",
    "pemarah", "pemalu", "pemalas", "penakut", "sombong",
    "rendah hati", "sederhana", "penyayang", "bijaksana", "dermawan",
    // Sapaan & ungkapan
    "selamat pagi", "selamat siang", "selamat sore", "selamat malam",
    "selamat tidur", "selamat datang", "selamat jalan", "selamat tinggal",
    "terima kasih", "sama-sama", "apa kabar", "sampai jumpa",
    "tolong bantu", "maaf ya", "permisi", "silakan masuk",
    "hati-hati", "jangan lupa", "cepat sembuh", "selamat ulang tahun",
    "selamat hari raya", "mohon maaf", "dengan senang hati", "tidak apa-apa",
    // Kegiatan sehari-hari
    "bangun tidur", "sikat gigi", "cuci muka", "cuci tangan",
    "mandi pagi", "sarapan pagi", "berangkat sekolah", "pulang sekolah",
    "makan siang", "makan malam", "tidur siang", "belajar membaca",
    "belajar menulis", "belajar berhitung", "mengerjakan tugas", "bermain bola",
    "bermain boneka", "bermain layang-layang", "naik sepeda", "jalan-jalan",
    "pergi ke pasar", "pergi ke sekolah", "pergi ke masjid", "pergi ke taman",
    // Alam & cuaca
    "matahari terbit", "matahari terbenam", "hujan deras", "angin kencang",
    "langit cerah", "langit mendung", "bintang di langit", "bulan purnama",
    "musim hujan", "musim kemarau", "air terjun", "gunung berapi",
    "laut dalam", "sungai mengalir", "hutan lebat", "padang rumput",
    // Perasaan
    "senang sekali", "sedih sekali", "sangat gembira", "sangat bangga",
    "merasa takut", "merasa malu", "merasa lapar", "merasa haus",
    "merasa lelah", "merasa senang", "merasa sedih", "merasa marah",
    // Perintah & ajakan
    "ayo bermain", "ayo belajar", "ayo makan", "ayo minum",
    "ayo bernyanyi", "ayo menari", "ayo membaca", "ayo menulis",
    "ayo berdoa", "ayo tidur", "tolong ambilkan", "tolong bukakan",
    "coba lihat", "coba dengar", "coba rasakan", "coba pegang",
    // Kalimat pendek
    "ini buku", "ini pensil", "itu rumah", "itu sekolah",
    "saya suka", "saya mau", "saya bisa", "saya tahu",
    "dia baik", "dia pintar", "dia rajin", "dia berani",
    "kita bermain", "kita belajar", "kita makan", "kita berdoa",
    "ibu memasak", "ayah bekerja", "adik bermain", "kakak belajar",
    // Hewan & alam lanjutan
    "kupu-kupu terbang", "burung berkicau", "ikan berenang", "ayam berkokok",
    "kucing berlari", "anjing menggonggong", "sapi makan rumput", "kambing makan daun",
    "lebah mengisap madu", "semut berbaris",
  ],
};

// Typing game words
export const TYPING_WORDS = ["baca", "budi", "bola", "dasi", "dadu", "sapi", "kuda", "meja", "roti", "susu"];

export function getReadingWords(level = null) {
  if (level) {
    return [...(READING_WORDS[level] || [])];
  }
  return { ...READING_WORDS };
}

export function getTypingWords() {
  return [...TYPING_WORDS];
}