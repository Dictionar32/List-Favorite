export const pengguna = [
  { id: 1, username: 'john_doe', role: 'admin', aktif: true, bergabung: '2022-01-15', riwayat_login: ['2024-06-01', '2024-06-02', '2024-06-03'],detail: {nama: "john", alamat: "jakarta", umur: 30} },
  { id: 2, username: 'jane_smith', role: 'user', aktif: true, bergabung: '2023-03-22', riwayat_login: ['2024-06-04', '2024-06-05'],detail: {nama: "jane", alamat: "bandung", umur: 25} },
  { id: 3, username: 'bob_marley', role: 'user', aktif: false, bergabung: '2021-07-10', riwayat_login: ['2024-06-06', '2024-06-07'],detail: {nama: "bob", alamat: "surabaya", umur: 35} },
  { id: 4, username: 'alice_wonder', role: 'moderator', aktif: true, bergabung: '2022-11-05', riwayat_login: ['2024-06-08', '2024-06-09'],detail: {nama: "alice", alamat: "medan", umur: 28} },
  { id: 5, username: 'charlie_brown', role: 'user', aktif: true, bergabung: '2024-01-30', riwayat_login: ['2024-06-10', '2024-06-11'],detail: {nama: "charlie", alamat: "denpasar", umur: 32} },
  { id: 6, username: 'diana_prince', role: 'admin', aktif: true, bergabung: '2020-09-18', riwayat_login: ['2024-06-11', '2024-06-12'],detail: {nama: "diana", alamat: "semarang", umur: 30} },
  { id: 7, username: 'edward_snow', role: 'user', aktif: false, bergabung: '2021-05-25', riwayat_login: ['2024-06-13', '2024-06-14'],detail: {nama: "edward", alamat: "makassar", umur: 29} },
  { id: 8, username: 'fiona_green', role: 'moderator', aktif: true, bergabung: '2023-08-12', riwayat_login: ['2024-06-15', '2024-06-16'],detail: {nama: "fiona", alamat: "palembang", umur: 27} },
  { id: 9, username: 'george_clark', role: 'user', aktif: true, bergabung: '2024-02-20', riwayat_login: ['2024-06-17', '2024-06-18'],detail: {nama: "george", alamat: "karawang", umur: 31} },
  { id: 10, username: 'hannah_mont', role: 'admin', aktif: true, bergabung: '2019-12-01', riwayat_login: ['2024-06-19', '2024-06-20'],detail: {nama: "hannah", alamat: "bogor", umur: 33} },
];

function getAll() {
    console.log("Daftar Semua Pengguna:");
    pengguna.forEach(user => {
        console.log(`
ID            : ${user.id}
Username      : ${user.username}
Role          : ${user.role}
Aktif         : ${user.aktif}
Bergabung     : ${user.bergabung}
Riwayat Login : ${user.riwayat_login.join(", ")}
Detail        : 
  Nama    : ${user.detail.nama}
  Alamat  : ${user.detail.alamat}
  Umur    : ${user.detail.umur}
--------------------------------------------------
        `);
    });

}

function filterByRole(role) {
    console.log(`Daftar Pengguna dengan Role '${role}':`);
    pengguna.filter(user => user.role  === role).forEach(user => {
        console.log(`
ID            : ${user.id}
Username      : ${user.username}
Role          : ${user.role}
Aktif         : ${user.aktif}
Bergabung     : ${user.bergabung}
Riwayat Login : ${user.riwayat_login.join(", ")}
Detail        :
  Nama    : ${user.detail.nama}
  Alamat  : ${user.detail.alamat}
  Umur    : ${user.detail.umur}
--------------------------------------------------
        `);
    });
}

function researchUsername(keyword) {
    console.log(`Hasil Pencarian Username dengan Keyword '${keyword}':`);
    const results = pengguna.filter(user => user.username.includes(keyword));
    results.forEach(user => {
        console.log(`
ID            : ${user.id}
Username      : ${user.username}
Role          : ${user.role}
Aktif         : ${user.aktif}
Bergabung     : ${user.bergabung}
Riwayat Login : ${user.riwayat_login.join(", ")}
Detail        :
  Nama    : ${user.detail.nama}
  Alamat  : ${user.detail.alamat}
  Umur    : ${user.detail.umur}
--------------------------------------------------
        `);
    });
}

console.log("// ======================================================================== //")
getAll();
filterByRole("admin");
researchUsername("john");