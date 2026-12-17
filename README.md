# Agrima

Agrima adalah proyek website publikasi jurnal ilmiah. Tahap pertama pengembangan berfokus pada **Guest Page**, yaitu halaman yang dapat diakses pengunjung tanpa masuk ke akun. Acuan tampilannya adalah bagian *Low Fidelity – Guest Page* pada [desain Agrima di Figma](https://www.figma.com/design/K2JiML3F537LiplOoqUmhM/Agrima?node-id=0-1).

Frontend menggunakan React.js untuk menyusun komponen antarmuka, Tailwind CSS untuk mengatur tampilan, dan Vite untuk menjalankan server pengembangan serta membuat build produksi.

Halaman Home, Filter, Archives, About the Journal, Search, Register, Login, Submissions, Editorial Masthead, Privacy Statement, Contact, Editorial Board, Reviewer Board, Focus and Scope, Peer Review Process, Publication Ethics, Copyright Notice, Copyright Statement, Article Processing Charges (APC), Plagiarism Policy, Open Access Statement, Journal Indexing, Publication Frequency, Author Guidelines, dan Article Detail tersedia sebagai prototipe low fidelity. Menu About membuka profil jurnal. Pilih Journal Policy → Focus and Scope di sidebar, Read more pada kartu Focus and Scope di Home, atau tautan ruang lingkup di Submissions setelah login untuk melihat lima bidang penelitian. Isi profil dan kebijakan jurnal masih berupa contoh.

Pilih kartu Subject Areas di Home atau buka menu Filter untuk mencari artikel berdasarkan judul, penulis, atau kata kunci. Hasil dapat disaring menurut kategori dan tahun serta diurutkan berdasarkan tanggal atau judul. Pilih Browse archives di Home atau Archives di menu utama untuk melihat edisi jurnal. Klik kartu edisi untuk membuka artikel edisi tersebut di Filter. Pilih Remove issue untuk melepas batasan edisi atau Reset filters untuk menampilkan semua artikel. Enam artikel dan PDF di `frontend/public/samples/` adalah contoh fiktif. Teks dalam tanda kurung siku dan angka kunjungan merupakan contoh. Halaman lain dan backend belum tersedia.

Menu Search mendukung pencarian berdasarkan kata kunci, nama penulis, kategori (Section), dan rentang tanggal publikasi. Kedua tanggal batas ikut dihitung. Tekan Search tanpa mengisi kolom untuk melihat semua artikel. Pilih Reset search untuk mengosongkan pencarian.

Pilih Register di menu atau di bagian bawah Home untuk mencoba simulasi pendaftaran. Gunakan data contoh dan kata sandi uji. Setelah validasi berhasil, formulir dikosongkan. Aplikasi tidak mengirim data pendaftaran ke server, menyimpan kata sandi, atau membuat akun.

Untuk mencoba Login, gunakan username `demo` dan password `agrima123`. Akun ini hanya untuk simulasi frontend. Aplikasi menyimpan penanda sesi di `sessionStorage` untuk tab aktif atau di `localStorage` jika Keep me logged in dicentang. Logout menghapus penanda tersebut. Forgot your password? menampilkan petunjuk akun demo tanpa mengirim email.

Buka Submissions melalui Submit a manuscript di Home atau melalui Start writing your paper now! dan Online Submission di sidebar. Pilih Login di bawah formulir dan gunakan akun demo untuk kembali ke Submissions dalam keadaan masuk. Unggah dan pengiriman naskah belum tersedia.

Di bagian Editorial Team pada sidebar, pilih Editorial Masthead untuk melihat susunan jabatan atau Editorial Board untuk melihat enam profil anggota. Pilih Reviewer Board untuk melihat nama, afiliasi, dan negara tiga reviewer. Pada layar kecil, geser tabel ke samping untuk melihat kolom lainnya. Nama dan afiliasi anggota serta reviewer merupakan contoh fiktif.

Pada formulir Register atau Submissions, pilih Privacy Statement di bagian Privacy Options. Tautan membuka tab baru tanpa mengubah persetujuan atau isian formulir. Pernyataan ini hanya menjelaskan perilaku versi demo.

Untuk membuka Contact, pilih Editorial Team → Contact Us di sidebar. Alamat, email, nomor telepon, dan peta hanya contoh. Isi semua kolom lalu klik Send untuk mencoba validasi tanpa mengirim pesan.

Pilih Journal Policy → Peer Review Process di sidebar atau Read more pada kartu Peer Review Process di Home untuk melihat contoh lima tahap peninjauan naskah.

Pilih Journal Policy ? Publication Ethics di sidebar untuk membaca contoh panduan etika bagi penulis, editor, dan reviewer.

Pilih Journal Policy → Copyright Notice di sidebar untuk melihat contoh pemberitahuan hak cipta. Teks ini hanya untuk demo.

Pilih Journal Policy → Copyright Statement untuk melihat contoh pernyataan hak cipta. Kotak Licence badge hanya penanda tempat untuk lisensi.

Pilih Journal Policy → APC untuk melihat contoh biaya pengajuan, peninjauan, dan publikasi artikel. Semua nominal fiktif. Demo tidak menerima pembayaran.

Pilih Journal Policy → Plagiarism Policy untuk membaca contoh panduan orisinalitas, atribusi sumber, dan peninjauan kemiripan. Demo tidak memindai naskah.

Buka Open Access Statement lewat Journal Policy di sidebar atau Read more pada kartu Open Access Statement di Home. Teks dan penanda lisensi hanya contoh untuk demo.

Pilih Journal Policy → Journal Indexing di sidebar untuk melihat delapan tempat logo. Kotak tersebut belum berisi logo atau tautan pengindeks.

Pilih Journal Policy → Publication Frequency untuk melihat tiga edisi contoh terbaru. Bulan terbit mengikuti tanggal artikel contoh di setiap edisi. Klik nomor edisi untuk melihat artikelnya atau View all issues in Archives untuk membuka seluruh arsip.

Pilih Author Information → Author Guidelines untuk membaca panduan dan mencentang empat pemeriksaan format. Centang hanya berlaku selama halaman terbuka. Unduh contoh Word melalui Download Manuscript Template atau Manuscript Template di sidebar.

Klik judul di Filter atau Search untuk membuka Article Detail. Dari Archives atau Publication Frequency, pilih edisi dahulu. Gunakan Download PDF untuk mengunduh contoh dan Copy citation untuk menyalin sitasi. DOI, halaman, dan afiliasi bersifat fiktif.

## Panduan lokasi kode

Aplikasi React berada di `frontend/`. Saat backend mulai dikembangkan, tempatkan kode server di `backend/` sejajar dengan `frontend/`. Simpan kredensial server di luar kode klien.

| Bagian yang ingin diubah | Lokasi di frontend |
| --- | --- |
| Titik masuk dan kerangka aplikasi | [src/main.jsx](frontend/src/main.jsx) dan [src/App.jsx](frontend/src/App.jsx) |
| Rute dan judul 25 halaman sesuai urutan Figma | [src/routes/guestRoutes.js](frontend/src/routes/guestRoutes.js) |
| Kelompok menu sidebar dan tautan kartu Home | [src/routes/navigation.js](frontend/src/routes/navigation.js) |
| Navbar, sidebar, footer | [src/components/layout/](frontend/src/components/layout/) |
| Form Register dan Submissions | [src/components/forms/RegistrationForm.jsx](frontend/src/components/forms/RegistrationForm.jsx) |
| Kartu artikel dan tampilan kebijakan bersama | [src/components/articles/](frontend/src/components/articles/) dan [src/components/policies/](frontend/src/components/policies/) |
| Data contoh artikel, editor, dan topik jurnal | [src/data/](frontend/src/data/) |
| Simulasi login dan sesi | [src/services/demoAuth.js](frontend/src/services/demoAuth.js) |
| Tailwind dan gaya global | [src/styles/global.css](frontend/src/styles/global.css) |
| PDF contoh dan template Word | [public/](frontend/public/) |

### Halaman Guest

Semua jalur berikut relatif terhadap [frontend/src/pages/guest/](frontend/src/pages/guest/).

| Folder | Nomor Figma dan nama file |
| --- | --- |
| `Home.jsx` | 01 Home |
| `articles/` | 02 Filter, 03 Archives, 05 Search, 25 ArticleDetail |
| `account/` | 06 Register, 07 Login |
| `authors/` | 08 Submissions, 24 AuthorGuidelines |
| `journal/` | 04 About, 09 EditorialMasthead, 10 PrivacyStatement, 11 Contact, 12 EditorialBoard, 13 ReviewerBoard |
| `policies/` | 14–23, dari FocusAndScope sampai PublicationFrequency |

Untuk menambah halaman Guest, buat komponen `.jsx` di folder fitur, lalu daftarkan di `guestRoutes.js`. Jika perlu, tambahkan tautan di `navigation.js` atau `Header.jsx`. Saat API tersedia, tempatkan fungsi permintaan di `src/services/` agar komponen halaman tidak perlu mengatur koneksi ke server.

## Menjalankan proyek di komputer lokal

Siapkan Git, Node.js 22.18.0 atau versi 22.x yang lebih baru, dan npm. Pastikan terminal dapat mengakses registry npm saat mengunduh dependensi.

### 1. Unduh proyek

Jika proyek sudah tersedia di komputer, buka terminal di folder utama yang berisi `README.md` dan lanjutkan ke langkah 2.

```sh
git clone https://github.com/AKUBATU/Agrima---Project.git
cd Agrima---Project
```

### 2. Instal dependensi dan jalankan aplikasi

```sh
cd frontend
npm install
npm run dev
```

Buka alamat `Local` yang ditampilkan Vite di terminal, biasanya <http://localhost:5173>. Biarkan terminal tetap berjalan selama pengembangan. Tekan `Ctrl+C` untuk menghentikan server.

Vite memperbarui tampilan saat berkas disimpan. Untuk memeriksa tata letak, buka `/visual-check/` pada alamat server pengembangan.

## Membuat dan memeriksa build produksi

Jalankan kedua perintah berikut secara berurutan dari folder `frontend/`.

```sh
npm run build
npm run preview
```

Perintah pertama menghasilkan berkas siap unggah di folder `frontend/dist/`. Perintah kedua menjalankan pratinjau lokal dari hasil build. Buka alamat yang muncul di terminal untuk memeriksanya. Jika kode berubah, jalankan kembali proses build sebelum melihat pratinjau.

### Akun untuk pengujian

Username: demo
Password: agrima123 