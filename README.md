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

Untuk mengubah isi Guest Page, edit `frontend/src/main.jsx`. Untuk mengatur gaya global, edit `frontend/src/styles.css`. Vite akan memperbarui tampilan di browser saat perubahan disimpan.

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