export const musik = [
  { id: 1, judul: 'Bohemian Rhapsody', artis: 'Queen', genre: 'Rock', tahun: 1975, favorit: true, tag: ['classic', 'iconic', 'opera-rock'], detail: { album: 'A Night at the Opera', durasi: 354, label: 'EMI' } },
  { id: 2, judul: 'Blinding Lights', artis: 'The Weeknd', genre: 'Synth-pop', tahun: 2019, favorit: true, tag: ['synth-pop', 'rnb', 'viral'], detail: { album: 'After Hours', durasi: 200, label: 'Republic' } },
  { id: 3, judul: 'Shape of You', artis: 'Ed Sheeran', genre: 'Pop', tahun: 2017, favorit: false, tag: ['pop', 'tropical', 'dance'], detail: { album: '÷ (Divide)', durasi: 234, label: 'Atlantic' } },
  { id: 4, judul: 'Smells Like Teen Spirit', artis: 'Nirvana', genre: 'Grunge', tahun: 1991, favorit: true, tag: ['grunge', 'alternative', 'classic'], detail: { album: 'Nevermind', durasi: 301, label: 'DGC' } },
  { id: 5, judul: 'Stressed Out', artis: 'Twenty One Pilots', genre: 'Indie Pop', tahun: 2015, favorit: false, tag: ['indie', 'rap', 'alternative'], detail: { album: 'Blurryface', durasi: 231, label: 'Fueled by Ramen' } },
  { id: 6, judul: 'Demons', artis: 'Imagine Dragons', genre: 'Pop Rock', tahun: 2012, favorit: true, tag: ['pop-rock', 'emotional', 'indie'], detail: { album: 'Night Visions', durasi: 177, label: 'Interscope' } },
  { id: 7, judul: 'Hotel California', artis: 'Eagles', genre: 'Rock', tahun: 1977, favorit: true, tag: ['classic', 'rock', 'legendary'], detail: { album: 'Hotel California', durasi: 391, label: 'Asylum' } },
  { id: 8, judul: 'Lose Yourself', artis: 'Eminem', genre: 'Hip-hop', tahun: 2002, favorit: true, tag: ['rap', 'hip-hop', 'motivasi'], detail: { album: '8 Mile Soundtrack', durasi: 326, label: 'Shady/Aftermath' } },
  { id: 9, judul: 'Someone Like You', artis: 'Adele', genre: 'Soul', tahun: 2011, favorit: false, tag: ['soul', 'ballad', 'pop'], detail: { album: '21', durasi: 285, label: 'XL/Columbia' } },
  { id: 10, judul: 'Levitating', artis: 'Dua Lipa', genre: 'Pop', tahun: 2020, favorit: true, tag: ['pop', 'disco', 'dance'], detail: { album: 'Future Nostalgia', durasi: 203, label: 'Warner' } },
];

function getAll() {
    console.log("Daftar Musik:");
    musik.forEach(song => {
        console.log(`
            ID: ${song.id}
            Judul: ${song.judul}
            Artis: ${song.artis}
            Genre: ${song.genre}
            Tahun: ${song.tahun}
            Favorit: ${song.favorit ? 'Ya' : 'Tidak'}
            Tag: ${song.tag.join(', ')}
            Detail:
              Album: ${song.detail.album}
              Durasi: ${song.detail.durasi} detik
              Label: ${song.detail.label}
            --------------------------------------------------
        }`)
    })
}

function filterByGenre(genre) {
    console.log(`Daftar Musik Dengan Genre '${genre}':`);
    const hasil = musik.filter(song => song.genre.toLowerCase() === genre.toLowerCase());
    hasil.forEach(song => {
        console.log(`
            ID: ${song.id}
            Judul: ${song.judul}
            Artis: ${song.artis}
            Genre: ${song.genre}
            Tahun: ${song.tahun}
            Favorit: ${song.favorit ? 'Ya' : 'Tidak'}
            Tag: ${song.tag.join(', ')}
            Detail:
              Album: ${song.detail.album}
              Durasi: ${song.detail.durasi} detik
              Label: ${song.detail.label}
            --------------------------------------------------
        }`)
    })
}

function researchByTitle(keyword) {
    console.log(`Hasil Pencarian Musik dengan Judul Mengandung '${keyword}':`);
    const hasil = musik.filter(song => song.judul.toLowerCase().includes(keyword.toLowerCase()));
    hasil.forEach(song => {
        console.log(`
            ID: ${song.id}
            Judul: ${song.judul}
            Artis: ${song.artis}
            Genre: ${song.genre}
            Tahun: ${song.tahun}
            Favorit: ${song.favorit ? 'Ya' : 'Tidak'}
            Tag: ${song.tag.join(', ')}
            Detail:
              Album: ${song.detail.album}
              Durasi: ${song.detail.durasi} detik
              Label: ${song.detail.label}
            --------------------------------------------------
        }`)
    })
}

getAll();
filterByGenre('Pop');
researchByTitle('Bohemian Rhapsody');