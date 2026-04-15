export const film = [
  { id: 1, judul: 'Inception', genre: 'sci-fi', tayang: true, rilis: '2010-07-16', tanggal_tayang: ['2024-06-01', '2024-06-02', '2024-06-03'], detail: { sutradara: 'Christopher Nolan', negara: 'USA', durasi: 148 } },
  { id: 2, judul: 'Parasite', genre: 'thriller', tayang: false, rilis: '2019-05-30', tanggal_tayang: ['2024-06-04', '2024-06-05'], detail: { sutradara: 'Bong Joon-ho', negara: 'Korea Selatan', durasi: 132 } },
  { id: 3, judul: 'Your Name', genre: 'romance', tayang: true, rilis: '2016-08-26', tanggal_tayang: ['2024-06-06', '2024-06-07'], detail: { sutradara: 'Makoto Shinkai', negara: 'Jepang', durasi: 112 } },
  { id: 4, judul: 'The Dark Knight', genre: 'action', tayang: true, rilis: '2008-07-18', tanggal_tayang: ['2024-06-08', '2024-06-09'], detail: { sutradara: 'Christopher Nolan', negara: 'USA', durasi: 152 } },
  { id: 5, judul: 'Spirited Away', genre: 'fantasy', tayang: false, rilis: '2001-07-20', tanggal_tayang: ['2024-06-10', '2024-06-11'], detail: { sutradara: 'Hayao Miyazaki', negara: 'Jepang', durasi: 125 } },
  { id: 6, judul: 'Avengers: Endgame', genre: 'action', tayang: true, rilis: '2019-04-26', tanggal_tayang: ['2024-06-11', '2024-06-12'], detail: { sutradara: 'Anthony Russo', negara: 'USA', durasi: 181 } },
  { id: 7, judul: 'La La Land', genre: 'romance', tayang: true, rilis: '2016-12-09', tanggal_tayang: ['2024-06-13', '2024-06-14'], detail: { sutradara: 'Damien Chazelle', negara: 'USA', durasi: 128 } },
  { id: 8, judul: 'Get Out', genre: 'thriller', tayang: false, rilis: '2017-02-24', tanggal_tayang: ['2024-06-15', '2024-06-16'], detail: { sutradara: 'Jordan Peele', negara: 'USA', durasi: 104 } },
  { id: 9, judul: 'Interstellar', genre: 'sci-fi', tayang: true, rilis: '2014-11-07', tanggal_tayang: ['2024-06-17', '2024-06-18'], detail: { sutradara: 'Christopher Nolan', negara: 'USA', durasi: 169 } },
  { id: 10, judul: 'Demon Slayer: Mugen Train', genre: 'fantasy', tayang: true, rilis: '2020-10-16', tanggal_tayang: ['2024-06-19', '2024-06-20'], detail: { sutradara: 'Haruo Sotozaki', negara: 'Jepang', durasi: 117 } },
];

function getAll() {
    console.log("Daftar Semua Film:");
    film.forEach(movie => {
        console.log(`
ID            : ${movie.id}
Judul         : ${movie.judul}
Genre         : ${movie.genre}
Tayang        : ${movie.tayang}
Rilis         : ${movie.rilis}
Tanggal Tayang: ${movie.tanggal_tayang.join(", ")}
Detail        :
  Sutradara : ${movie.detail.sutradara}
  Negara    : ${movie.detail.negara}
  Durasi    : ${movie.detail.durasi} menit
--------------------------------------------------
        `);
    });
}

function filterByGenre(genre) {
    console.log(`Daftar Film dengan Genre '${genre}':`);
    film.filter(movie => movie.genre === genre).forEach(movie => {
        console.log(`
ID            : ${movie.id}
Judul         : ${movie.judul}
Genre         : ${movie.genre}
Tayang        : ${movie.tayang}
Rilis         : ${movie.rilis}
Tanggal Tayang: ${movie.tanggal_tayang.join(", ")}
Detail        :
  Sutradara : ${movie.detail.sutradara}
  Negara    : ${movie.detail.negara}
  Durasi    : ${movie.detail.durasi} menit
--------------------------------------------------
        `);
    });
}

function researchByTitle(keyword) {
    console.log(`Hasil Pencarian Film dengan Judul '${keyword}':`);
    const results = film.filter(movie => movie.judul.includes(keyword));
    results.forEach(movie => {
        console.log(`
ID            : ${movie.id}
Judul         : ${movie.judul}
Genre         : ${movie.genre}
Tayang        : ${movie.tayang}
Rilis         : ${movie.rilis}
Tanggal Tayang: ${movie.tanggal_tayang.join(", ")}
Detail        :
  Sutradara : ${movie.detail.sutradara}
  Negara    : ${movie.detail.negara}
  Durasi    : ${movie.detail.durasi} menit
--------------------------------------------------
        `);
    });
}

getAll();
filterByGenre('action');
researchByTitle('Inception');