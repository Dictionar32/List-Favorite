export const provinsi = [
  { id: 1, nama: 'DKI Jakarta', ibu_kota: 'Jakarta', pulau: 'Jawa', populasi: 10560000, aktif: true, kota_besar: ['Jakarta Pusat', 'Jakarta Selatan', 'Jakarta Barat'], detail: { kode: 'DKI', luas: 664, pdrb: 2796 } },
  { id: 2, nama: 'Jawa Barat', ibu_kota: 'Bandung', pulau: 'Jawa', populasi: 49935858, aktif: true, kota_besar: ['Bandung', 'Bekasi', 'Depok'], detail: { kode: 'JABAR', luas: 35377, pdrb: 1891 } },
  { id: 3, nama: 'Jawa Tengah', ibu_kota: 'Semarang', pulau: 'Jawa', populasi: 37032382, aktif: true, kota_besar: ['Semarang', 'Solo', 'Magelang'], detail: { kode: 'JATENG', luas: 32801, pdrb: 1259 } },
  { id: 4, nama: 'Jawa Timur', ibu_kota: 'Surabaya', pulau: 'Jawa', populasi: 41149974, aktif: true, kota_besar: ['Surabaya', 'Malang', 'Kediri'], detail: { kode: 'JATIM', luas: 47963, pdrb: 1916 } },
  { id: 5, nama: 'Banten', ibu_kota: 'Serang', pulau: 'Jawa', populasi: 11904562, aktif: true, kota_besar: ['Serang', 'Tangerang', 'Cilegon'], detail: { kode: 'BTN', luas: 9663, pdrb: 671 } },
  { id: 6, nama: 'DI Yogyakarta', ibu_kota: 'Yogyakarta', pulau: 'Jawa', populasi: 3668719, aktif: true, kota_besar: ['Yogyakarta', 'Sleman', 'Bantul'], detail: { kode: 'DIY', luas: 3133, pdrb: 148 } },
  { id: 7, nama: 'Aceh', ibu_kota: 'Banda Aceh', pulau: 'Sumatera', populasi: 5274871, aktif: true, kota_besar: ['Banda Aceh', 'Lhokseumawe', 'Langsa'], detail: { kode: 'ACH', luas: 57956, pdrb: 174 } },
  { id: 8, nama: 'Sumatera Utara', ibu_kota: 'Medan', pulau: 'Sumatera', populasi: 15114518, aktif: true, kota_besar: ['Medan', 'Pematangsiantar', 'Binjai'], detail: { kode: 'SUMUT', luas: 72981, pdrb: 801 } },
  { id: 9, nama: 'Sumatera Barat', ibu_kota: 'Padang', pulau: 'Sumatera', populasi: 5534472, aktif: true, kota_besar: ['Padang', 'Bukittinggi', 'Payakumbuh'], detail: { kode: 'SUMBAR', luas: 42013, pdrb: 243 } },
  { id: 10, nama: 'Riau', ibu_kota: 'Pekanbaru', pulau: 'Sumatera', populasi: 6394087, aktif: true, kota_besar: ['Pekanbaru', 'Dumai', 'Bengkalis'], detail: { kode: 'RIU', luas: 87024, pdrb: 734 } },
];

function getAll() {
    console.log(`Daftar Provinsi:`);
    provinsi.forEach(item => {
        console.log(`
            ID: ${item.id}
            Nama: ${item.nama}
            Ibu Kota: ${item.ibu_kota}
            Pulau: ${item.pulau}
            Populasi: ${item.populasi}
            Aktif: ${item.aktif ? 'Ya' : 'Tidak'}
            Kota Besar: ${item.kota_besar.join(', ')}
            Detail:
              Kode: ${item.detail.kode}
              Luas: ${item.detail.luas} km²
              PDRB: ${item.detail.pdrb}T
            --------------------------------------------------
        `)
    })
}

function filterByPulau(pulau) {
    console.log(`Daftar Provinsi di Pulau '${pulau}':`);
    const hasil = provinsi.filter(item => item.pulau === pulau);
    hasil.forEach(item => {
        console.log(`
            ID: ${item.id}
            Nama: ${item.nama}
            Ibu Kota: ${item.ibu_kota}
            Pulau: ${item.pulau}
            Populasi: ${item.populasi}
            Aktif: ${item.aktif ? 'Ya' : 'Tidak'}
            Kota Besar: ${item.kota_besar.join(', ')}
            Detail:
              Kode: ${item.detail.kode}
              Luas: ${item.detail.luas} km²
              PDRB: ${item.detail.pdrb}T
            --------------------------------------------------
        `)
    })
}

function researchByName(keyword) {
    console.log(`Hasil Pencarian Provinsi dengan Nama '${keyword}':`);
    const hasil = provinsi.filter(item => item.nama.toLowerCase().includes(keyword.toLowerCase()));
    hasil.forEach(item => {
        console.log(`
            ID: ${item.id}
            Nama: ${item.nama}
            Ibu Kota: ${item.ibu_kota}
            Pulau: ${item.pulau}
            Populasi: ${item.populasi}
            Aktif: ${item.aktif ? 'Ya' : 'Tidak'}
            Kota Besar: ${item.kota_besar.join(', ')}
            Detail:
              Kode: ${item.detail.kode}
              Luas: ${item.detail.luas} km²
              PDRB: ${item.detail.pdrb}T
            --------------------------------------------------
        `)
    })
}

getAll();
filterByPulau('Sumatera');
researchByName('Riau');

