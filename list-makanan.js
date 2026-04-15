export const makanan = [
  {
    id: 1,
    nama_tempat: "Rumah Makan Padang Pelajar",
    pernah_makan: true,
    lokasi: ["Karanganyar", "Mojolaban"],
    menu: {
      minuman: "teh manis",
      makanan: "nasi padang lauk rendang",
      harga: 20000
    },
    rating: 4.2
  },
  {
    id: 2,
    nama_tempat: "Sate Kambing Pak Man",
    pernah_makan: true,
    lokasi: ["karanganyar", "mojolaban", "papahan"],
    menu: {
      minuman: "jeruk nipis",
      makanan: "sate kambing, sate ayam, tengkleng",
      harga: 30000
    },
    rating: 4.5
  },
  {
    id: 3,
    nama_tempat: "Ayam Bakar Atmojo",
    pernah_makan: true,
    lokasi: ["Tasikmadu"],
    menu: {
      minuman: "teh manis",
      makanan: "ayam bakar, ayam goreng, Ayam Kremes",
      harga: 20000
    },
    rating: 4.4
  },
  {
    id: 4,
    nama_tempat: "Rawon dan Bubur Ayam Enak Bu Endang",
    pernah_makan: false,
    lokasi: ["karanganyar"],
    menu: {
      minuman: "es teh",
      makanan: "rawon daging sapi",
      harga: 25000
    },
    rating: 4.8
  },
  {
    id: 5,
    nama_tempat: "RM Omah Joglo",
    pernah_makan: false,
    lokasi: ["Tasikmadu"],
    menu: {
      minuman: "jus alpukat",
      makanan: "Garang Asem Ayam Kampung",
      harga: 22000
    },
    rating: 4.6
  },
  {
    id: 6,
    nama_tempat: "Seblak Prasmanan Kak Dania Karangwuni",
    pernah_makan: true,
    lokasi: ["Tasikmadu"],
    menu: {
      minuman: "Teh tawar",
      makanan: "Seblak Paket 10k",
      harga: 10000
    },
    rating: 4.3
  },
  {
    id: 7,
    nama_tempat: "Bakso BM-TE 05",
    pernah_makan: true,
    lokasi: ["Tasikmadu"],
    menu: {
      minuman: "es jeruk",
      makanan: "Bakso Jumbo",
      harga: 15000
    },
    rating: 4.7
  },
  {
    id: 8,
    nama_tempat: "Nasi Uduk Kebon Kacang",
    pernah_makan: false,
    lokasi: ["jakarta"],
    menu: {
      minuman: "kopi susu",
      makanan: "nasi uduk",
      harga: 17000
    },
    rating: 4.1
  },
  {
    id: 9,
    nama_tempat: "Lumpia Gang Lombok",
    pernah_makan: true,
    lokasi: ["semarang"],
    menu: {
      minuman: "teh tarik",
      makanan: "lumpia",
      harga: 20000
    },
    rating: 4.5
  },
  {
    id: 10,
    nama_tempat: "Ayam Betutu Gilimanuk",
    pernah_makan: false,
    lokasi: ["bali"],
    menu: {
      minuman: "air kelapa",
      makanan: "ayam betutu",
      harga: 35000
    },
    rating: 4.9
  }
];


console.log("// ======================================================================== //")
console.log("// ======================================================================== //")

function tampilkanSemua() {
  console.log("Daftar Semua Makanan:");

  makanan.forEach(item => {
    console.log(`
ID            : ${item.id}
Nama Tempat   : ${item.nama_tempat}
Pernah Makan  : ${item.pernah_makan}
Lokasi        : ${item.lokasi.join(", ")}
Menu Makanan  : ${item.menu.makanan}
Menu Minuman  : ${item.menu.minuman}
Harga         : Rp${item.menu.harga}
Rating        : ${item.rating}
--------------------------------------------------
    `);
  });
}

tampilkanSemua();
console.log("// ======================================================================== //")
console.log("// PENCARIAN //")
console.log("// ======================================================================== //")

function filterBy(field, value) {
    console.log(`Filter Berdasarkan ${field} >= ${value}`);
  makanan
    .filter(item => item[field] >= value)
    .forEach(item =>
      console.log(`
ID            : ${item.id}
Nama Tempat   : ${item.nama_tempat}
Pernah Makan  : ${item.pernah_makan}
Lokasi        : ${item.lokasi.join(", ")}
Menu Makanan  : ${item.menu.makanan}
Menu Minuman  : ${item.menu.minuman}
Harga         : Rp${item.menu.harga}
Rating        : ${item.rating}
${field}      : ${item[field]}
--------------------------------------------------
        `)
    );
}

filterBy("rating", 4.5);

console.log("// ======================================================================== //")
console.log("// ======================================================================== //")

function pencarian(keyword) {
  const key = keyword.toLowerCase();

  const hasil = makanan.filter(item =>
    item.nama_tempat.toLowerCase().includes(key) ||
    item.menu.makanan.toLowerCase().includes(key) ||
    item.menu.minuman.toLowerCase().includes(key)
  );

  console.log(`Hasil pencarian "${keyword}":`);

  hasil.forEach(item => {
    console.log(`
ID            : ${item.id}
Nama Tempat   : ${item.nama_tempat}
Pernah Makan  : ${item.pernah_makan}
Lokasi        : ${item.lokasi.join(", ")}
Menu Makanan  : ${item.menu.makanan}
Menu Minuman  : ${item.menu.minuman}
Harga         : Rp${item.menu.harga}
Rating        : ${item.rating}
---------------------------------
    `);
  });
}

pencarian("ayam");