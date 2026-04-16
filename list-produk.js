export const produk = [
  { id: 1, nama: 'ASUS ROG Strix G16', harga: 18500000, stok: 12, tersedia: true, kategori: 'Elektronik', tag: ['gaming', 'laptop', 'RTX'], detail: { merek: 'ASUS', garansi: 2, berat: 2.3 } },
  { id: 2, nama: 'Nike Air Zoom Pegasus 40', harga: 1350000, stok: 45, tersedia: true, kategori: 'Fashion', tag: ['running', 'sport', 'nike'], detail: { merek: 'Nike', garansi: 0, berat: 0.28 } },
  { id: 3, nama: 'Programming TypeScript - Boris Cherny', harga: 145000, stok: 80, tersedia: true, kategori: 'Buku', tag: ['typescript', 'programming', 'oreilly'], detail: { merek: "O'Reilly", garansi: 0, berat: 0.45 } },
  { id: 4, nama: 'Meja Kerja Ergonomis FlexiSpot E7', harga: 4200000, stok: 10, tersedia: true, kategori: 'Furniture', tag: ['ergonomis', 'standing-desk', 'kantor'], detail: { merek: 'FlexiSpot', garansi: 5, berat: 32.0 } },
  { id: 5, nama: 'Sony WH-1000XM5', harga: 4500000, stok: 25, tersedia: true, kategori: 'Elektronik', tag: ['headphone', 'noise-cancelling', 'wireless'], detail: { merek: 'Sony', garansi: 1, berat: 0.25 } },
  { id: 6, nama: 'Sony Alpha A7 III', harga: 28000000, stok: 5, tersedia: true, kategori: 'Elektronik', tag: ['mirrorless', 'fullframe', 'kamera'], detail: { merek: 'Sony', garansi: 1, berat: 0.65 } },
  { id: 7, nama: 'Logitech MX Master 3S', harga: 1350000, stok: 40, tersedia: true, kategori: 'Elektronik', tag: ['mouse', 'wireless', 'produktivitas'], detail: { merek: 'Logitech', garansi: 1, berat: 0.14 } },
  { id: 8, nama: 'Kursi Gaming Secretlab Titan Evo', harga: 8200000, stok: 7, tersedia: true, kategori: 'Furniture', tag: ['gaming', 'ergonomis', 'kursi'], detail: { merek: 'Secretlab', garansi: 5, berat: 22.0 } },
  { id: 9, nama: 'Kindle Paperwhite 11th Gen', harga: 1800000, stok: 30, tersedia: true, kategori: 'Elektronik', tag: ['ebook', 'reader', 'amazon'], detail: { merek: 'Amazon', garansi: 1, berat: 0.21 } },
  { id: 10, nama: 'Adidas Ultraboost 23', harga: 2200000, stok: 38, tersedia: false, kategori: 'Fashion', tag: ['running', 'boost', 'adidas'], detail: { merek: 'Adidas', garansi: 0, berat: 0.31 } },
];

function getAll() {
    console.log("Daftar Seluruh Produk:");
    produk.forEach(item => {
        console.log(`
            ID: ${item.id}
            Nama: ${item.nama}
            Harga: ${item.harga}
            Stok: ${item.stok}
            Tersedia: ${item.tersedia ? 'Ya' : 'Tidak'}
            Kategori: ${item.kategori}
            Tag: ${item.tag.join(', ')}
            Detail:
              Merek: ${item.detail.merek}
              Garansi: ${item.detail.garansi} tahun
              Berat: ${item.detail.berat} kg
            --------------------------------------------------
        `)
    })
}

function filterByCategory(category) {
    console.log(`Daftar Produk Dengan Kategori '$${category}':`);
    const hasil = produk.filter(item => item.kategori === category);
    hasil.forEach(item => {
        console.log(`
            ID: ${item.id}
            Nama: ${item.nama}
            Harga: ${item.harga}
            Stok: ${item.stok}
            Tersedia: ${item.tersedia ? 'Ya' : 'Tidak'}
            Kategori: ${item.kategori}
            Tag: ${item.tag.join(', ')}
            Detail:
              Merek: ${item.detail.merek}
              Garansi: ${item.detail.garansi} tahun
              Berat: ${item.detail.berat} kg
            --------------------------------------------------
        `)
    })

}

function researchByName(keyword) {
    console.log(`Hasil Pencarian Produk Dengan Nama '${keyword}':`);
    const hasil = produk.filter(item => item.nama.toLowerCase().includes(keyword.toLowerCase()));
    hasil.forEach(item => {
        console.log(`
            ID: ${item.id}
            Nama: ${item.nama}
            Harga: ${item.harga}
            Stok: ${item.stok}
            Tersedia: ${item.tersedia ? 'Ya' : 'Tidak'}
            Kategori: ${item.kategori}
            Tag: ${item.tag.join(', ')}
            Detail:
              Merek: ${item.detail.merek}
              Garansi: ${item.detail.garansi} tahun
              Berat: ${item.detail.berat} kg
            --------------------------------------------------
        `)
    })
}

getAll();
filterByCategory('Elektronik');
researchByName('Laptop');