# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Sistem Pengelolaan Administrasi Surat Mahasiswa STMIK Bandung

| Informasi | Detail |
|---|---|
| Nama produk sementara | SIPAS STMIK Bandung |
| Jenis produk | Aplikasi web administrasi surat mahasiswa |
| Versi dokumen | 1.1 |
| Tanggal | 29 Agustus 2026 |
| Platform | Web responsif |
| Frontend | Next.js 16 App Router dan TypeScript |
| Backend | Node.js runtime melalui Next.js Route Handlers dan Server Actions |
| Database | PostgreSQL terkelola |
| Deployment | Vercel |
| Pengguna utama | Admin akademik dan mahasiswa |

> Nama **SIPAS STMIK Bandung** digunakan sebagai nama kerja dan dapat diganti sesuai keputusan kampus.

---

## 1. Ringkasan Produk

SIPAS STMIK Bandung adalah aplikasi web untuk mengelola proses pengajuan surat mahasiswa secara terpusat. Sistem memungkinkan admin mengelola kategori surat, format surat, persyaratan, dan data mahasiswa. Mahasiswa dapat mengajukan surat, melengkapi persyaratan, serta memantau progres pengajuan dari awal sampai selesai.

Produk ini dirancang untuk menggantikan proses manual yang bergantung pada formulir kertas, percakapan pribadi, atau kunjungan berulang ke bagian administrasi. Setiap pengajuan memiliki nomor, status, dokumen, catatan, dan riwayat perubahan yang dapat ditelusuri.

## 2. Latar Belakang

Proses administrasi surat yang dilakukan secara manual menimbulkan beberapa masalah:

- Mahasiswa tidak mengetahui posisi atau progres permohonannya.
- Persyaratan setiap jenis surat tidak selalu tersampaikan dengan jelas.
- Admin harus memeriksa dan mencatat pengajuan dari banyak sumber.
- Data pengajuan dan dokumen pendukung sulit dicari kembali.
- Tidak tersedia riwayat perubahan status yang terstruktur.
- Pembuatan laporan pelayanan administrasi membutuhkan rekap manual.

Sistem ini dibutuhkan untuk memberikan satu alur pelayanan yang konsisten, transparan, dan mudah diaudit.

## 3. Tujuan Produk

1. Memusatkan seluruh pengajuan surat mahasiswa dalam satu aplikasi.
2. Memberikan informasi persyaratan yang jelas untuk setiap kategori surat.
3. Memudahkan admin memeriksa, menerima, memproses, menolak, dan menyelesaikan pengajuan.
4. Memberikan transparansi status kepada mahasiswa.
5. Menyimpan riwayat pengajuan dan perubahan status secara aman.
6. Mempercepat pembuatan surat dengan format yang dikelola admin.
7. Menyediakan data yang dapat digunakan untuk laporan pelayanan administrasi.

## 4. Indikator Keberhasilan

Keberhasilan awal produk diukur menggunakan indikator berikut:

- Seluruh pengajuan surat baru dapat dicatat melalui sistem.
- Mahasiswa dapat melihat status pengajuan tanpa menghubungi admin.
- Admin dapat menemukan pengajuan berdasarkan nomor, NIM, kategori, status, atau tanggal.
- Setiap perubahan status tercatat dalam riwayat.
- Pengajuan dengan persyaratan wajib yang belum lengkap tidak dapat dikirim.
- Data mahasiswa dapat diimpor tanpa membuat NIM duplikat.
- Waktu pemrosesan rata-rata dapat dihitung dari data sistem.

Target kuantitatif setelah tiga bulan penggunaan:

- Minimal 80% pengajuan surat dilakukan secara daring.
- Minimal 90% pengajuan memiliki data dan dokumen persyaratan lengkap saat dikirim.
- Pertanyaan mahasiswa mengenai posisi pengajuan berkurang minimal 50%.
- Minimal 95% perubahan status memiliki waktu dan pelaksana yang tercatat.

## 5. Ruang Lingkup MVP

MVP adalah versi pertama yang sudah dapat digunakan untuk menjalankan proses utama.

### Termasuk dalam MVP

- Login dan logout untuk admin dan mahasiswa.
- Hak akses berdasarkan peran.
- Pengelolaan kategori surat.
- Pengelolaan persyaratan per kategori.
- Pengelolaan format atau template surat.
- Impor dan pengelolaan data mahasiswa.
- Formulir pengajuan surat.
- Unggah dokumen persyaratan.
- Pemeriksaan pengajuan oleh admin.
- Perubahan dan riwayat status pengajuan.
- Alasan penolakan.
- Unggah surat hasil dalam format PDF.
- Unduh surat selesai oleh mahasiswa.
- Dashboard ringkas admin dan mahasiswa.
- Pencarian, filter, dan pagination daftar pengajuan.
- Audit aktivitas penting admin.
- Aktivasi akun dan reset kata sandi mahasiswa.

### Di luar MVP

- Tanda tangan elektronik tersertifikasi.
- Integrasi SIAKAD atau sistem kampus lainnya.
- Pembayaran daring.
- Notifikasi WhatsApp atau SMS.
- Aplikasi Android/iOS native.
- Persetujuan bertingkat oleh beberapa pejabat.
- OCR atau pemeriksaan otomatis isi dokumen.
- Pengiriman surat langsung ke instansi eksternal.
- Pembuatan surat otomatis dari placeholder template.

Fitur di luar MVP dapat masuk tahap berikutnya setelah alur dasar stabil.

## 6. Pengguna dan Hak Akses

### 6.1 Admin

Admin adalah petugas yang mengelola pelayanan surat.

Hak akses admin:

- Melihat dashboard operasional.
- Membuat, mengubah, mengaktifkan, dan menonaktifkan kategori surat.
- Mengelola persyaratan setiap kategori.
- Mengelola format atau template surat.
- Mengimpor dan memperbarui data mahasiswa.
- Melihat semua pengajuan.
- Memeriksa data dan dokumen pengajuan.
- Mengubah status pengajuan.
- Memberikan alasan penolakan atau catatan proses.
- Mengunggah surat hasil.
- Melihat riwayat status dan audit log.
- Mengekspor laporan pengajuan.

### 6.2 Mahasiswa

Mahasiswa adalah pengguna yang datanya telah terdaftar dan berstatus aktif sesuai kebijakan kampus.

Hak akses mahasiswa:

- Login menggunakan akun mahasiswa.
- Melihat kategori surat yang aktif.
- Melihat deskripsi, estimasi waktu, dan persyaratan surat.
- Membuat dan mengirim pengajuan.
- Mengunggah dokumen pendukung.
- Melihat daftar dan detail pengajuan miliknya sendiri.
- Melihat status, riwayat, dan catatan dari admin.
- Mengunduh surat yang telah selesai.
- Memperbarui data kontak yang diizinkan.

### 6.3 Matriks Hak Akses

| Objek atau tindakan | Admin | Mahasiswa |
|---|---:|---:|
| Melihat kategori aktif | Ya | Ya |
| Mengelola kategori, persyaratan, dan template | Ya | Tidak |
| Mengimpor dan memperbarui data mahasiswa | Ya | Tidak |
| Melihat profil mahasiswa | Semua mahasiswa | Profil sendiri |
| Membuat, mengubah, atau menghapus Draft | Tidak | Draft sendiri |
| Mengirim pengajuan | Tidak | Pengajuan sendiri |
| Mengubah pengajuan yang sudah dikirim | Tidak | Tidak |
| Melihat dokumen persyaratan | Semua pengajuan | Pengajuan sendiri |
| Mengubah status dan catatan internal | Ya | Tidak |
| Melihat catatan publik/alasan penolakan | Ya | Pengajuan sendiri |
| Mengunggah atau mengganti surat final | Ya | Tidak |
| Mengunduh surat final | Semua pengajuan | Pengajuan sendiri |
| Melihat laporan dan audit log | Ya | Tidak |

Menu yang disembunyikan di antarmuka bukan kontrol keamanan. Semua izin pada tabel wajib diterapkan kembali di server.

### 6.4 User Stories Prioritas

| ID | User story | Prioritas |
|---|---|---|
| US-01 | Sebagai admin, saya ingin mengelola kategori dan persyaratan agar layanan surat sesuai aturan kampus. | P0 |
| US-02 | Sebagai admin, saya ingin mengimpor data mahasiswa dengan preview agar kesalahan data tidak langsung masuk sistem. | P0 |
| US-03 | Sebagai mahasiswa, saya ingin melihat syarat dan mengirim permohonan agar tidak perlu datang untuk memulai proses. | P0 |
| US-04 | Sebagai admin, saya ingin memverifikasi dan mengubah status agar antrean pelayanan dapat dikelola. | P0 |
| US-05 | Sebagai mahasiswa, saya ingin melihat timeline dan alasan penolakan agar mengetahui langkah berikutnya. | P0 |
| US-06 | Sebagai admin, saya ingin mengunggah PDF final agar mahasiswa dapat menerima hasil surat secara aman. | P0 |
| US-07 | Sebagai admin, saya ingin mencari, memfilter, dan mengekspor data agar kegiatan layanan dapat direkap. | P1 |
| US-08 | Sebagai auditor/admin, saya ingin melihat jejak aktivitas agar perubahan penting dapat ditelusuri. | P0 |

## 7. Alur Utama Aplikasi

### 7.1 Persiapan Layanan oleh Admin

1. Admin login.
2. Admin membuat kategori surat.
3. Admin mengisi deskripsi, estimasi penyelesaian, dan status kategori.
4. Admin menentukan persyaratan wajib dan opsional.
5. Admin menambahkan format surat atau petunjuk pembuatan surat.
6. Admin mengimpor data mahasiswa dari XLSX atau CSV.
7. Sistem membuat atau memperbarui akun tanpa mengganti password akun yang sudah ada.
8. Mahasiswa baru menerima tautan aktivasi sekali pakai melalui email terdaftar.
9. Kategori yang aktif dapat dilihat mahasiswa.

### 7.2 Pengajuan Surat oleh Mahasiswa

1. Mahasiswa login.
2. Mahasiswa memilih kategori surat.
3. Sistem menampilkan deskripsi dan persyaratan.
4. Sistem mengisi otomatis data dasar mahasiswa.
5. Mahasiswa mengisi data keperluan yang diminta kategori.
6. Mahasiswa mengunggah dokumen persyaratan.
7. Sistem memvalidasi kelengkapan dan format data.
8. Mahasiswa mengirim pengajuan.
9. Sistem membuat nomor pengajuan dan menetapkan status **Diajukan**.
10. Pengajuan muncul di dashboard admin.

### 7.3 Pemeriksaan dan Pemrosesan oleh Admin

1. Admin membuka pengajuan baru.
2. Admin memeriksa identitas, isian, dan dokumen.
3. Jika lengkap, admin mengubah status menjadi **Diterima**.
4. Ketika pembuatan surat dimulai, admin mengubah status menjadi **Diproses**.
5. Admin membuat surat berdasarkan format yang tersedia.
6. Admin mengunggah surat final dalam format PDF.
7. Admin mengubah status menjadi **Selesai**.
8. Mahasiswa dapat mengunduh surat.

Jika pengajuan tidak memenuhi ketentuan, admin mengubah status menjadi **Ditolak** dan wajib memberikan alasan.

### 7.4 Siklus Status

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Diajukan: Mahasiswa mengirim
    Diajukan --> Diterima: Verifikasi lengkap
    Diajukan --> Ditolak: Tidak memenuhi syarat
    Diterima --> Diproses: Pembuatan surat dimulai
    Diterima --> Ditolak: Masalah ditemukan
    Diproses --> Selesai: Surat final tersedia
    Diproses --> Ditolak: Tidak dapat dilanjutkan
    Ditolak --> [*]
    Selesai --> [*]
```

Definisi dan kode status:

| Kode database | Label antarmuka | Definisi | Dapat diubah oleh |
|---|---|---|---|
| `DRAFT` | Draft | Pengajuan belum dikirim dan masih dapat diubah atau dihapus. | Mahasiswa |
| `SUBMITTED` | Diajukan / Menunggu Verifikasi | Permohonan telah dikirim dan dikunci untuk pemeriksaan admin. | Sistem |
| `ACCEPTED` | Diterima | Data dan persyaratan telah diverifikasi serta dapat diproses. | Admin |
| `PROCESSING` | Diproses | Admin sedang menyiapkan surat. | Admin |
| `REJECTED` | Ditolak | Pengajuan tidak dapat dilanjutkan dan memiliki alasan penolakan. | Admin |
| `COMPLETED` | Selesai | PDF surat final telah tersedia untuk diunduh; instruksi pengambilan fisik dapat ditambahkan bila diperlukan. | Admin |

Aturan transisi:

- Mahasiswa hanya dapat mengubah dan menghapus pengajuan berstatus Draft.
- Setelah dikirim, pengajuan beserta persyaratannya dikunci dan tidak dapat diubah mahasiswa.
- Ditolak dan Selesai adalah status akhir. Pada MVP, pengajuan Ditolak tidak dibuka kembali; mahasiswa dapat menduplikasi datanya menjadi Draft baru.
- Koreksi status yang dilakukan admin menggunakan tindakan khusus, meminta alasan koreksi, dan selalu tercatat di audit log.
- Sistem menolak transisi yang tidak tercantum pada diagram, termasuk perubahan dari Selesai kembali ke status sebelumnya melalui operasi biasa.

## 8. Kebutuhan Fungsional

### FR-01 — Autentikasi

- Sistem menyediakan halaman login.
- Pengguna diarahkan ke dashboard sesuai perannya.
- Kata sandi disimpan dalam bentuk hash.
- Sesi memiliki masa berlaku dan dapat dihentikan melalui logout.
- Akun tidak aktif tidak dapat login.
- Akun mahasiswa hasil impor diaktifkan melalui tautan sekali pakai yang dikirim ke email terdaftar; sistem tidak menggunakan kata sandi awal berbasis NIM.
- Lupa kata sandi menggunakan token sekali pakai dengan masa berlaku terbatas.
- Pemeriksaan sesi, kepemilikan data, dan peran dilakukan pada server untuk setiap operasi sensitif.

**Kriteria penerimaan:** admin tidak dapat masuk ke halaman mahasiswa sebagai mahasiswa, mahasiswa tidak dapat membuka halaman atau API admin, akun nonaktif tidak dapat menggunakan sesi lama, dan respons login gagal tidak mengungkap apakah suatu NIM terdaftar.

### FR-02 — Dashboard Admin

Dashboard menampilkan:

- Jumlah pengajuan berstatus Diajukan.
- Jumlah pengajuan Diterima, Diproses, Ditolak, dan Selesai.
- Daftar pengajuan terbaru.
- Ringkasan pengajuan per kategori.
- Akses cepat ke pengajuan yang membutuhkan tindakan.

### FR-03 — Pengelolaan Kategori Surat

Data kategori minimal terdiri dari:

- Kode kategori.
- Nama kategori.
- Deskripsi.
- Estimasi penyelesaian dalam hari kerja.
- Status aktif/nonaktif.
- Format atau petunjuk surat.

Kategori yang pernah digunakan tidak dihapus permanen; kategori dinonaktifkan agar riwayat tetap utuh.

Perubahan kategori hanya berlaku bagi draft dan pengajuan baru. Data kategori pada pengajuan yang sudah dikirim menggunakan snapshot versi saat pengiriman.

### FR-04 — Pengelolaan Persyaratan

- Admin dapat menambah beberapa persyaratan pada satu kategori.
- Persyaratan memiliki nama, deskripsi, tipe input, dan penanda wajib/opsional.
- Tipe input MVP: teks, textarea, tanggal, dan unggah dokumen.
- Sistem memvalidasi seluruh persyaratan wajib sebelum pengajuan dikirim.
- Setiap tipe input memiliki batas panjang, format, dan jumlah file yang dapat dikonfigurasi.
- Perubahan persyaratan tidak mengubah validitas atau tampilan pengajuan yang sudah dikirim.

### FR-05 — Format Surat

- Admin dapat mengunggah file template DOCX atau PDF untuk digunakan sebagai referensi pembuatan surat.
- Setiap penggantian membuat versi baru; versi sebelumnya tetap tercatat untuk kebutuhan audit.
- Template hanya dapat diakses admin kecuali secara eksplisit ditandai untuk dipublikasikan.
- Pada MVP, surat final dapat dibuat di luar sistem kemudian diunggah sebagai PDF oleh admin.
- Pemrosesan placeholder dan pembuatan PDF otomatis berada di luar MVP.

### FR-06 — Data Mahasiswa

Data minimal:

- NIM sebagai identitas unik.
- Nama lengkap.
- Program studi.
- Angkatan.
- Semester.
- Email.
- Nomor telepon.
- Status akademik.
- Status akun.

Admin dapat mengimpor data XLSX/CSV dengan aturan berikut:

- NIM dibaca sebagai teks agar angka nol di depan tidak hilang.
- Sebelum commit, sistem menampilkan preview data baru, data yang akan diperbarui, data gagal, dan alasan kesalahan per baris.
- NIM duplikat dalam file yang sama dinyatakan gagal.
- NIM yang sudah ada diproses sebagai upsert hanya untuk kolom profil dan akademik yang diizinkan.
- Impor tidak boleh mengubah role, password, atau kepemilikan pengajuan akun yang sudah ada.
- Admin harus mengonfirmasi preview sebelum data ditulis.
- Commit seluruh baris valid dijalankan dalam transaksi; jika commit gagal, tidak ada perubahan parsial.
- Sistem menyediakan hasil impor yang dapat diunduh dan mencatat aktivitas tersebut di audit log.

### FR-07 — Pengajuan Surat

- Mahasiswa hanya dapat memilih kategori aktif.
- Data identitas diambil dari profil mahasiswa.
- Sistem menyimpan draft sebelum dikirim.
- Setelah dikirim, sistem membuat nomor pengajuan unik.
- Nomor pengajuan dibuat secara aman terhadap pengiriman bersamaan dan retry agar satu aksi tidak menghasilkan data ganda.
- Pada saat pengiriman, sistem menyimpan snapshot identitas mahasiswa, kategori, persyaratan, dan jawaban.
- Mahasiswa tidak dapat mengubah atau menghapus pengajuan yang sudah dikirim.
- Pengajuan hanya dapat dilihat mahasiswa pemilik dan admin.
- Pengajuan yang Ditolak dapat diduplikasi menjadi Draft baru tanpa mengubah riwayat pengajuan lama.

Format nomor pengajuan awal:

```text
REQ/{TAHUN}/{BULAN}/{NOMOR_URUT}
```

Contoh: `REQ/2026/08/0001`.

Nomor pengajuan berbeda dari **nomor surat resmi**. Nomor surat resmi disimpan pada surat final, diisi admin mengikuti format kampus, dan harus unik ketika diwajibkan oleh kategori.

### FR-08 — Unggah Dokumen

- Format MVP yang diperbolehkan: PDF, JPG, JPEG, dan PNG.
- Ukuran maksimal awal: 5 MB per file dan dapat dikonfigurasi.
- Nama file yang tersimpan dibuat unik.
- Browser mengunggah file langsung ke object storage privat menggunakan URL atau token unggah berumur pendek.
- Sistem memeriksa ekstensi, MIME type, signature file, ukuran, dan kepemilikan sebelum metadata dikonfirmasi.
- Sistem hanya menyimpan metadata dan object key di PostgreSQL; file tidak disimpan pada filesystem Vercel.
- Unduhan memerlukan otorisasi server dan menggunakan URL sementara yang berumur pendek.
- File yang gagal ditautkan ke draft atau pengajuan ditandai untuk dibersihkan.

### FR-09 — Pengelolaan Status

- Admin dapat mengubah status sesuai transisi yang diizinkan.
- Penolakan wajib memiliki alasan.
- Status Selesai mensyaratkan PDF surat final yang valid.
- Setiap perubahan mencatat status lama, status baru, admin, waktu, dan catatan.
- Riwayat yang sudah tercatat tidak dapat diedit oleh pengguna biasa.
- Catatan admin dipisahkan menjadi catatan internal dan catatan publik yang dapat dilihat mahasiswa.
- Perubahan status, pembuatan riwayat, dan audit log disimpan dalam satu transaksi database.
- Sistem menggunakan pengecekan versi atau status terakhir; jika dua admin memperbarui bersamaan, perubahan kedua ditolak sebagai konflik.

### FR-10 — Dashboard dan Riwayat Mahasiswa

Mahasiswa dapat melihat:

- Jumlah pengajuan aktif.
- Pengajuan terakhir.
- Nomor dan kategori pengajuan.
- Status terbaru.
- Timeline perubahan status.
- Alasan penolakan.
- Tautan unduhan surat selesai.

### FR-11 — Pencarian dan Filter

Admin dapat mencari atau memfilter menggunakan:

- Nomor pengajuan.
- NIM atau nama mahasiswa.
- Kategori.
- Status.
- Rentang tanggal.

Daftar harus menggunakan pagination agar tetap cepat saat data bertambah.

### FR-12 — Laporan

Fitur ini berprioritas P1 dan dapat dirilis segera setelah alur P0 stabil.

Admin dapat melihat dan mengekspor data pengajuan berdasarkan:

- Periode.
- Kategori.
- Status.
- Program studi.
- Waktu penyelesaian.

Format ekspor MVP: CSV atau XLSX.

### FR-13 — Audit Log

Sistem mencatat aktivitas penting:

- Login admin.
- Impor data mahasiswa.
- Perubahan kategori dan persyaratan.
- Perubahan status pengajuan.
- Unggah atau penggantian surat final.

Audit log bersifat append-only dan minimal berisi pelaksana, aksi, target, waktu, ringkasan perubahan, serta request ID tanpa menyimpan password, token, atau isi dokumen.

## 9. Aturan Bisnis

1. NIM harus unik.
2. Kode kategori surat harus unik.
3. Nomor pengajuan harus unik dan dibuat oleh sistem.
4. Nomor surat resmi adalah field terpisah dari nomor pengajuan dan harus unik ketika diisi.
5. Mahasiswa hanya dapat melihat dan mengunduh dokumen miliknya.
6. Kategori nonaktif tidak dapat dipilih atau dikirim untuk pengajuan baru.
7. Pengajuan lama tetap dapat dilihat ketika kategorinya dinonaktifkan.
8. Persyaratan wajib harus dipenuhi sebelum pengajuan dikirim.
9. Snapshot data mahasiswa, kategori, dan persyaratan dibuat saat pengajuan dikirim.
10. Alasan wajib diisi ketika status diubah menjadi Ditolak.
11. Surat final harus berupa PDF dan tersedia sebelum status diubah menjadi Selesai.
12. Timestamp disimpan sebagai UTC dan ditampilkan dalam zona waktu Asia/Jakarta.
13. Penghapusan data penting menggunakan soft delete atau status nonaktif.
14. Perubahan status selalu membuat entri riwayat baru dalam transaksi yang sama.
15. Mahasiswa tidak dapat mengubah atau menghapus pengajuan yang sudah dikirim.
16. Status akademik dan status akun adalah dua hal berbeda: status akun menentukan hak login, sedangkan status akademik menentukan hak membuat pengajuan baru.
17. Admin dapat memperbaiki kesalahan status hanya melalui tindakan khusus yang meminta alasan dan tetap tercatat pada audit log.
18. Sistem memperingatkan mahasiswa jika masih ada pengajuan aktif untuk kategori yang sama, tetapi tidak memblokir kecuali kebijakan kategori menetapkannya.

## 10. Struktur Halaman

### Halaman Umum

- Login
- Lupa kata sandi
- Ubah kata sandi
- Halaman tidak ditemukan
- Halaman akses ditolak

### Area Admin

```text
/admin/dashboard
/admin/pengajuan
/admin/pengajuan/[id]
/admin/kategori
/admin/kategori/[id]
/admin/mahasiswa
/admin/mahasiswa/import
/admin/laporan
/admin/audit-log
/admin/profil
```

### Area Mahasiswa

```text
/mahasiswa/dashboard
/mahasiswa/pengajuan
/mahasiswa/pengajuan/baru
/mahasiswa/pengajuan/[id]
/mahasiswa/profil
```

## 11. Rancangan Data Tingkat Tinggi

### Entitas Utama

| Entitas | Fungsi |
|---|---|
| User | Menyimpan akun, peran, status, dan kredensial yang telah di-hash. |
| Session / ActivationToken | Menyimpan sesi database serta token aktivasi/reset yang di-hash dan kedaluwarsa. |
| Student | Menyimpan data akademik mahasiswa dan status kelayakan pengajuan. |
| StudentImport | Menyimpan metadata, hasil preview, dan hasil commit impor mahasiswa. |
| LetterCategory | Menyimpan identitas dan status aktif kategori surat. |
| LetterCategoryVersion | Menyimpan versi immutable nama, deskripsi, estimasi, dan schema formulir kategori. |
| Requirement | Menyimpan persyaratan pada satu versi kategori. |
| LetterTemplate | Menyimpan metadata dan versi format atau template surat. |
| Submission | Menyimpan pengajuan, snapshot mahasiswa/kategori, nomor pengajuan, status, dan versi untuk kontrol konkurensi. |
| SubmissionField | Menyimpan jawaban dinamis dari formulir. |
| FileObject | Menyimpan object key, MIME, ukuran, checksum, status, dan metadata file privat. |
| SubmissionDocument | Menghubungkan file persyaratan dengan pengajuan dan requirement. |
| StatusHistory | Menyimpan seluruh perubahan status. |
| FinalLetter | Menyimpan versi surat final, nomor surat resmi, file PDF, dan penanda versi aktif. |
| AuditLog | Menyimpan aktivitas penting pengguna. |

### Relasi Utama

```text
User 1---0..1 Student
User 1---* Session
Student 1---* Submission
LetterCategory 1---* LetterCategoryVersion
LetterCategoryVersion 1---* Requirement
LetterCategory 1---* LetterTemplate
LetterCategoryVersion 1---* Submission
Submission 1---* SubmissionField
Submission 1---* SubmissionDocument
SubmissionDocument *---1 FileObject
Submission 1---* StatusHistory
Submission 1---* FinalLetter
FinalLetter *---1 FileObject
User 1---* AuditLog
```

### Status dan Role pada Database

```text
UserRole: ADMIN | STUDENT
SubmissionStatus: DRAFT | SUBMITTED | ACCEPTED | PROCESSING | REJECTED | COMPLETED
```

Nama status yang ditampilkan kepada pengguna menggunakan bahasa Indonesia.

### Constraint dan Indeks Utama

- Unique: `Student.nim`, kode kategori yang telah dinormalisasi, nomor pengajuan, serta nomor surat resmi ketika terisi.
- Index: NIM, nama mahasiswa, status pengajuan, kategori, tanggal pengajuan, dan kombinasi yang digunakan dashboard.
- Foreign key menggunakan pembatasan penghapusan agar pengajuan historis tidak kehilangan relasi.
- Nomor pengajuan menggunakan PostgreSQL sequence atau counter periodik dengan row lock, bukan `MAX(nomor) + 1`.
- Timestamp menggunakan tipe `timestamptz` dan disimpan dalam UTC.
- Status, status history, audit log, dan pembaruan versi ditulis secara atomik dalam satu transaksi.

## 12. Teknologi dan Arsitektur

### 12.1 Keputusan Arsitektur

MVP menggunakan **modular monolith** dalam satu repository dan satu proyek Vercel. Frontend dibuat dengan Next.js App Router. Backend dibuat dalam Node.js melalui Next.js Route Handlers, Server Actions, service layer, dan data-access layer (DAL) server-only.

Arsitektur ini memenuhi kebutuhan frontend Next.js dan backend Node.js tanpa menjalankan server Express/Nest yang harus hidup terus. Semua kode yang membutuhkan Prisma, pemrosesan spreadsheet, hashing, atau akses file menggunakan Node.js runtime. Backend terpisah baru dipertimbangkan jika aplikasi kelak memerlukan API publik lintas aplikasi, WebSocket stateful, atau proses background panjang.

```mermaid
flowchart LR
    U[Browser Admin/Mahasiswa] --> V[Vercel CDN dan Next.js App Router]
    V --> UI[Server dan Client Components]
    V --> API[Route Handlers / Server Actions<br/>Node.js runtime]
    UI --> S[Service dan DAL server-only]
    API --> S
    S --> DB[(Managed PostgreSQL)]
    API --> OS[(Private Object Storage)]
    S --> LOG[Audit dan Observability]
```

### 12.2 Stack Target

| Lapisan | Teknologi target | Catatan |
|---|---|---|
| Frontend | Next.js 16 App Router, React, TypeScript | Mengikuti versi Next.js yang sudah digunakan repository. |
| UI | Tailwind CSS dan komponen aksesibel | Responsif mulai lebar 360 px. |
| Backend | Node.js runtime, Next.js Route Handlers dan Server Actions | Tidak menggunakan Edge runtime untuk operasi database/file. |
| Service/DAL | Modul TypeScript server-only | Aturan bisnis tidak diletakkan di komponen UI. |
| Database | Managed PostgreSQL | Database tidak di-host langsung oleh Vercel Functions. |
| ORM dan migration | Prisma ORM | Runtime memakai koneksi pooled; migration memakai koneksi direct. |
| Autentikasi | Database session dan secure cookie | Mendukung NIM, aktivasi akun, reset password, dan pencabutan sesi. |
| Validasi | Zod | Digunakan kembali pada form dan boundary server. |
| Form | React Hook Form | Untuk formulir dinamis dan pesan error aksesibel. |
| Impor | SheetJS atau library XLSX/CSV setara | Hanya memproses header dan nilai yang diizinkan. |
| File | Private object storage yang kompatibel dengan Vercel | Contoh: private Vercel Blob atau bucket S3-compatible. |
| Deployment | Vercel | Preview, staging, dan production dipisahkan. |
| Monitoring | Structured log dan error monitoring | Tidak merekam password, token, signed URL, atau isi dokumen. |

Versi Node.js LTS yang didukung Vercel harus dipin pada konfigurasi proyek agar build lokal dan production konsisten.

### 12.3 Pembagian Tanggung Jawab Backend

- **Server Components** mengambil data langsung dari service/DAL; tidak memanggil endpoint API milik aplikasi sendiri.
- **Server Actions** menangani mutasi form internal yang kecil, seperti membuat kategori atau mengubah profil.
- **Route Handlers** menangani auth callback, token unggah, finalisasi unggah, unduh privat, impor, ekspor, serta integrasi eksternal.
- **Service layer** menjalankan aturan bisnis, transisi status, snapshot, dan transaksi.
- **DAL** menjalankan query Prisma dan selalu memeriksa scope data berdasarkan role serta kepemilikan.
- Proxy atau pengamanan route hanya menjadi pemeriksaan awal; otorisasi wajib diperiksa ulang pada setiap Server Action, Route Handler, service, dan operasi file sensitif.

Kelompok interface backend yang dibutuhkan:

| Kelompok | Operasi utama |
|---|---|
| Auth | Login, logout, aktivasi, reset password, revoke session. |
| Kategori | Daftar, buat, revisi versi, aktifkan/nonaktifkan, kelola requirement dan template. |
| Mahasiswa | Daftar, detail, preview impor, commit impor, aktifkan/nonaktifkan akun. |
| Pengajuan | Buat/edit/hapus draft, submit idempotent, daftar, detail, duplikasi pengajuan ditolak. |
| Status | Diterima, Diproses, Ditolak, Selesai, dan koreksi khusus dengan audit. |
| File | Buat izin unggah, finalisasi metadata, unduh privat, dan pembersihan file yatim. |
| Laporan | Filter, statistik, dan ekspor data yang sudah disanitasi. |

### 12.4 PostgreSQL

- PostgreSQL produksi menggunakan provider terkelola yang dapat dihubungkan dengan Vercel.
- Region database, Vercel Functions, dan object storage dipilih sedekat mungkin.
- Runtime menggunakan connection pooling agar jumlah koneksi tetap aman pada pola serverless.
- Migration dijalankan satu kali melalui pipeline deployment, bukan pada setiap request atau Function start.
- Database development, preview/staging, dan production menggunakan instance atau kredensial yang terpisah.
- Preview deployment dilarang menggunakan database production.
- Provider produksi harus menyediakan backup otomatis; restore diuji secara berkala.

### 12.5 Penyimpanan File

Filesystem Vercel tidak digunakan sebagai penyimpanan permanen. File juga tidak disimpan sebagai binary besar di PostgreSQL.

Alur unggah:

1. Browser meminta izin unggah kepada backend.
2. Backend memeriksa sesi, role, submission, persyaratan, tipe, dan ukuran file.
3. Backend mengeluarkan token atau URL unggah berumur pendek dengan object key acak.
4. Browser mengunggah langsung ke private object storage.
5. Backend memverifikasi metadata object lalu menyimpan relasinya di PostgreSQL.
6. File yang tidak pernah difinalisasi dibersihkan oleh proses terjadwal.

Alur unduh:

1. Pengguna meminta unduhan menggunakan ID file internal, bukan object key.
2. Backend memeriksa apakah pengguna adalah admin atau mahasiswa pemilik pengajuan.
3. Backend menghasilkan akses sementara dengan header unduhan privat.
4. Aktivitas unduh dokumen sensitif dapat dicatat pada audit log.

### 12.6 Deployment dan CI/CD

| Lingkungan | Tujuan | Data |
|---|---|---|
| Development | Pengembangan lokal | Database dan bucket development. |
| Preview | Review setiap pull request | Database/bucket nonproduction yang terisolasi. |
| Staging | UAT admin dan mahasiswa | Data uji yang menyerupai produksi tanpa memakai data pribadi asli jika tidak diperlukan. |
| Production | Layanan kampus | Database terkelola, private object storage, backup, dan monitoring. |

Pipeline minimum:

1. Pull request menjalankan lint, type-check, unit test, integration test, dan build.
2. Vercel membuat Preview Deployment untuk review.
3. Rilis production menjalankan migration terkontrol satu kali.
4. Aplikasi dideploy dan menjalankan smoke test login, database, serta akses file.
5. Perubahan schema dibuat backward-compatible agar rollback aplikasi tetap aman.

Environment variable dan secret dipisahkan per lingkungan. Domain production menggunakan HTTPS dan tidak membocorkan stack trace atau secret kepada pengguna.

### 12.7 Batasan Serverless

- Tidak ada proses Node.js yang hidup terus, filesystem persisten, atau state bersama antarinvocation.
- Upload file tidak melewati body Server Action atau Function; browser mengunggah langsung ke object storage.
- Impor dan ekspor sinkron diberi batas ukuran serta jumlah baris. Proses yang melewati batas dipindahkan ke background job pada fase berikutnya.
- Operasi harus idempotent karena request dapat diulang oleh pengguna atau platform.
- Nomor pengajuan, transisi status, dan finalisasi upload harus aman terhadap request bersamaan.
- WebSocket stateful dan pekerjaan panjang berada di luar arsitektur MVP Vercel.

## 13. Kebutuhan Nonfungsional

### Keamanan

- Seluruh koneksi produksi menggunakan HTTPS.
- Kata sandi di-hash menggunakan algoritma modern seperti Argon2id; token aktivasi/reset disimpan dalam bentuk hash.
- Cookie sesi menggunakan HttpOnly, Secure, dan SameSite.
- Setiap operasi memeriksa autentikasi, peran, dan kepemilikan resource di server untuk mencegah akses lintas mahasiswa.
- Mutasi berbasis cookie memiliki perlindungan CSRF dan validasi origin yang sesuai.
- Validasi file dilakukan berdasarkan ekstensi, MIME type, signature, dan ukuran; file yang mencurigakan ditolak atau dikarantina.
- Rate limiting diterapkan pada login, aktivasi/reset, submit, token upload, unduh, dan ekspor.
- Header keamanan minimal mencakup kebijakan frame, content-type sniffing, referrer, dan content security policy yang sesuai.
- URL akses file bersifat sementara, tidak ditulis ke log, dan tidak dapat digunakan untuk melihat file mahasiswa lain.
- Rahasia aplikasi hanya disimpan di environment variables.
- Data sensitif, password, token, signed URL, dan isi dokumen tidak ditulis ke log aplikasi.
- Pengujian keamanan mencakup IDOR, role bypass, file spoofing, session revocation, dan formula injection pada ekspor.

### Performa

- Target awal respons server p95 untuk operasi daftar/detail biasa adalah kurang dari 2 detik, tidak termasuk upload dan ekspor besar.
- Halaman dashboard dan daftar utama dapat digunakan dalam waktu kurang dari 3 detik pada koneksi seluler normal dengan data uji UAT.
- Daftar besar menggunakan pagination dan indeks database.
- Query utama untuk nomor pengajuan, NIM, status, kategori, dan tanggal memiliki indeks.
- Halaman daftar menggunakan ukuran halaman terbatas dan urutan stabil dengan ID sebagai secondary sort.
- File dilayani langsung melalui object storage setelah otorisasi, bukan diproksikan seluruhnya melalui Function tanpa kebutuhan.

### Reliabilitas

- Database produksi memiliki backup otomatis harian.
- Target awal availability adalah 99,5% per bulan di luar pemeliharaan terjadwal.
- Target awal pemulihan adalah RPO maksimum 24 jam dan RTO maksimum 8 jam; target akhir mengikuti kebijakan kampus dan kemampuan provider.
- Restore backup diuji sebelum rilis production dan secara berkala setelah rilis.
- Proses impor menggunakan transaksi agar data setengah jadi tidak tersimpan.
- Submit, finalisasi upload, dan perubahan status bersifat idempotent atau memiliki perlindungan terhadap retry.
- Pembuatan nomor pengajuan aman dari nomor duplikat saat beberapa pengguna mengirim bersamaan.
- Konflik perubahan status dua admin tidak boleh menimpa perubahan yang lebih dulu tersimpan.
- Kesalahan server dicatat tanpa menampilkan detail teknis kepada pengguna.

### Privasi dan Retensi

- Dokumen mahasiswa bersifat privat dan hanya dapat diakses admin berwenang serta mahasiswa pemilik.
- Database dan object storage produksi menggunakan enkripsi saat transit dan fitur enkripsi at-rest dari provider.
- Masa simpan dokumen, pengajuan, audit log, dan backup harus disetujui kampus sebelum production.
- Penghapusan setelah masa retensi dilakukan terkontrol tanpa menghilangkan bukti audit yang masih wajib dipertahankan.
- Data production tidak digunakan pada Preview Deployment tanpa anonimisasi dan persetujuan yang sesuai.

### Observability dan Operasional

- Sistem memiliki structured log, error monitoring, request ID, dan metrik kegagalan login, upload, impor, serta perubahan status.
- Alert diberikan untuk kenaikan error server, kegagalan koneksi database, dan kegagalan akses storage.
- Tersedia health check untuk konektivitas aplikasi, database, dan dependency kritis tanpa membocorkan informasi rahasia.
- Tim memiliki runbook singkat untuk rollback deployment, restore database, pencabutan sesi, dan respons insiden file.

### Aksesibilitas dan Responsivitas

- Dapat digunakan pada desktop, tablet, dan ponsel.
- Form dapat digunakan dengan keyboard.
- Label, pesan kesalahan, warna status, dan fokus interaksi dapat dipahami dengan jelas.
- Warna bukan satu-satunya penanda status.

### Kompatibilitas

- Mendukung dua versi terbaru Chrome, Edge, Firefox, dan Safari.
- Tampilan minimum yang didukung: lebar 360 px.

## 14. Kriteria Penerimaan MVP

MVP dinyatakan siap diuji pengguna ketika seluruh kondisi berikut terpenuhi:

1. Admin dan mahasiswa dapat mengaktifkan akun, login, logout, serta diarahkan ke area masing-masing.
2. Akun nonaktif tidak dapat login atau melanjutkan sesi lama.
3. Mahasiswa tidak dapat membuka halaman, API, metadata, atau file milik mahasiswa lain maupun operasi admin.
4. Admin dapat membuat kategori beserta persyaratan dan versi template, lalu mengaktifkan atau menonaktifkannya tanpa merusak riwayat.
5. Perubahan kategori atau persyaratan tidak mengubah snapshot pengajuan yang sudah dikirim.
6. Impor menampilkan preview data baru, diperbarui, dan gagal; duplikat tidak membuat akun kedua serta impor tidak mengubah password/role.
7. Mahasiswa dapat membuat, mengubah, dan menghapus Draft miliknya.
8. Draft tanpa seluruh persyaratan wajib tidak dapat dikirim.
9. Satu aksi kirim atau retry menghasilkan tepat satu pengajuan, satu nomor unik, dan satu riwayat Diajukan.
10. Setelah dikirim, mahasiswa tidak dapat mengubah atau menghapus data maupun dokumen pengajuan.
11. File persyaratan dan surat final terunggah langsung ke object storage privat serta tetap tersedia setelah deployment baru.
12. Backend hanya mengizinkan transisi status yang tercantum pada state machine.
13. Penolakan gagal disimpan jika alasan kosong; alasan publik terlihat oleh mahasiswa.
14. Dua admin yang memperbarui status yang sama secara bersamaan tidak dapat saling menimpa; perubahan kedua mendapat respons konflik.
15. Status Selesai tidak dapat disimpan sebelum PDF final valid dan nomor surat resmi jika kategori mewajibkannya tersedia.
16. Mahasiswa pemilik dapat mengunduh PDF selesai, sedangkan pengguna lain tidak memperoleh file atau URL aksesnya.
17. Semua perubahan status muncul dalam timeline kronologis dan ditulis bersama audit log secara atomik.
18. Admin dapat mencari, memfilter, dan menggunakan pagination dengan hasil serta urutan yang konsisten.
19. Audit log mencatat impor, perubahan master data, status, file final, dan tindakan koreksi serta tidak dapat diedit pengguna biasa.
20. Database kosong dapat dibuat ulang dari migration dan seed yang terdokumentasi.
21. Preview/staging tidak dapat mengakses database atau bucket production.
22. Pipeline lulus lint, type-check, test, build, migration, deployment, dan smoke test.
23. Backup production tersedia dan prosedur restore telah diuji sebelum go-live.

## 15. Skenario Uji Utama

### Skenario A — Pengajuan Berhasil

1. Mahasiswa login.
2. Memilih Surat Pengantar Penelitian.
3. Mengisi instansi tujuan dan topik penelitian.
4. Mengunggah proposal.
5. Mengirim pengajuan.
6. Admin menerima dan memprosesnya.
7. Admin mengunggah surat final.
8. Mahasiswa melihat status Selesai dan mengunduh PDF.

Hasil yang diharapkan: seluruh status tercatat berurutan dan dokumen hanya dapat diakses pengguna berwenang.

### Skenario B — Persyaratan Belum Lengkap

1. Mahasiswa memilih kategori dengan proposal wajib.
2. Mahasiswa tidak mengunggah proposal.
3. Mahasiswa mencoba mengirim.

Hasil yang diharapkan: sistem menolak pengiriman dan menunjukkan persyaratan yang belum dilengkapi.

### Skenario C — Pengajuan Ditolak

1. Admin membuka pengajuan.
2. Admin memilih Ditolak.
3. Admin tidak mengisi alasan.

Hasil yang diharapkan: sistem meminta alasan. Setelah alasan diisi, mahasiswa dapat melihat alasan tersebut pada detail pengajuan.

### Skenario D — Akses Tidak Sah

1. Mahasiswa mencoba membuka URL detail pengajuan mahasiswa lain.

Hasil yang diharapkan: server menolak akses dan tidak mengirim data pengajuan.

### Skenario E — Impor Mahasiswa

1. Admin mengunggah file dengan data valid, kolom kosong, dan NIM duplikat.
2. Sistem menjalankan validasi.

Hasil yang diharapkan: sistem menampilkan ringkasan kesalahan sebelum menyimpan dan tidak membuat akun duplikat.

### Skenario F — Submit Ganda

1. Mahasiswa menekan Kirim dua kali atau browser mengulangi request karena jaringan terputus.
2. Sistem memproses request dengan idempotency key yang sama.

Hasil yang diharapkan: hanya satu pengajuan, nomor pengajuan, dan entri status Diajukan yang dibuat.

### Skenario G — Perubahan Status Bersamaan

1. Dua admin membuka pengajuan Diajukan yang sama.
2. Admin pertama mengubahnya menjadi Diterima.
3. Admin kedua mencoba mengubah salinan lama menjadi Ditolak.

Hasil yang diharapkan: perubahan pertama berhasil; perubahan kedua ditolak sebagai konflik dan wajib memuat ulang data terbaru.

### Skenario H — Persyaratan Berubah

1. Mahasiswa mengirim pengajuan menggunakan versi persyaratan A.
2. Admin mengubah kategori menjadi versi persyaratan B.

Hasil yang diharapkan: pengajuan lama tetap menampilkan dan divalidasi menggunakan snapshot versi A, sedangkan draft/pengajuan baru menggunakan versi B.

### Skenario I — File Privat

1. Mahasiswa A mengunggah dokumen.
2. Mahasiswa B mencoba menebak ID file atau menggunakan URL yang sudah kedaluwarsa.

Hasil yang diharapkan: backend tidak mengirim metadata sensitif atau akses file; kejadian ditolak secara aman.

### Skenario J — Deployment Baru

1. Admin mengunggah surat final pada production.
2. Versi aplikasi baru dideploy ke Vercel.
3. Mahasiswa pemilik mengunduh surat tersebut.

Hasil yang diharapkan: surat tetap tersedia karena disimpan di object storage, bukan filesystem deployment.

## 16. Tahapan Pengembangan

### Fase 1 — Fondasi

- Setup Next.js pada Node.js runtime, managed PostgreSQL, connection pooling, Prisma, dan autentikasi.
- Schema database, migration, seed akun pengujian, serta pemisahan environment.
- Vercel Preview Deployment, quality gate, dan monitoring dasar.
- Layout, navigasi, dan hak akses dasar.

### Fase 2 — Master Data

- Kategori surat.
- Persyaratan.
- Template surat.
- Data, preview/commit impor mahasiswa, aktivasi akun, dan reset kata sandi.

### Fase 3 — Pengajuan

- Form pengajuan dinamis.
- Snapshot versi kategori/persyaratan dan nomor pengajuan yang concurrency-safe.
- Direct upload dokumen ke private object storage.
- Daftar dan detail pengajuan mahasiswa.

### Fase 4 — Operasional Admin

- Daftar pemeriksaan.
- Transisi status.
- Kontrol konflik perubahan status dan audit atomik.
- Alasan penolakan.
- Unggah surat final dan timeline.

### Fase 5 — Laporan dan Penguatan

- Dashboard statistik.
- Filter dan ekspor.
- Audit log.
- Pengujian keamanan, aksesibilitas, performa, retry, dan isolasi environment.

### Fase 6 — UAT dan Rilis

- Uji penerimaan bersama admin kampus.
- Perbaikan temuan.
- Migrasi data awal.
- Panduan penggunaan.
- Uji backup/restore dan smoke test production.
- Rilis produksi, pemantauan, dan runbook operasional.

## 17. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Format surat belum seragam | Pembuatan template tertunda | Tetapkan format resmi setiap kategori sebelum fitur otomatisasi PDF. |
| Data mahasiswa tidak bersih | Login dan pengajuan bermasalah | Sediakan preview, validasi, dan laporan kesalahan impor. |
| Dokumen mengandung data pribadi | Kebocoran data | Gunakan akses privat, signed URL, audit log, dan pembatasan hak akses. |
| Admin salah mengubah status | Informasi progres tidak akurat | Batasi transisi status dan simpan audit log. |
| File terlalu besar atau berbahaya | Gangguan penyimpanan dan keamanan | Batasi jenis/ukuran file dan tambahkan pemindaian malware pada tahap produksi. |
| File disimpan pada filesystem deployment | Dokumen hilang setelah redeploy | Wajib gunakan private object storage dan uji persistensi file pada smoke test. |
| Koneksi PostgreSQL habis pada beban serverless | Request gagal dan layanan tidak stabil | Gunakan connection pooling, indeks, batas query, dan monitoring koneksi. |
| Perubahan kategori mengubah pengajuan lama | Riwayat menjadi tidak akurat | Simpan versi serta snapshot kategori dan persyaratan saat submit. |
| Dua admin memperbarui data bersamaan | Status atau catatan tertimpa | Gunakan version check dan transaksi; request kedua menerima conflict. |
| Email mahasiswa tidak valid | Aktivasi/reset akun gagal | Validasi email saat impor dan sediakan prosedur bantuan admin yang diaudit. |
| Preview deployment terhubung ke production | Data asli berubah saat pengujian | Pisahkan database, bucket, secret, dan role per environment. |
| Gangguan provider Vercel/database/storage | Layanan atau file tidak tersedia | Monitoring, backup, restore test, runbook, dan opsi ekspor/migrasi provider. |
| Lingkup fitur terus bertambah | MVP terlambat selesai | Gunakan bagian ruang lingkup sebagai acuan persetujuan perubahan. |

## 18. Asumsi dan Keputusan yang Perlu Dikonfirmasi

Dokumen ini menggunakan asumsi awal berikut:

1. Hanya ada dua peran pada MVP: Admin dan Mahasiswa.
2. Satu pengajuan ditangani sebagai satu proses administrasi tanpa persetujuan berjenjang.
3. Surat final ditandatangani melalui proses kampus, lalu PDF final diunggah admin.
4. Data mahasiswa awal tersedia dalam XLSX atau CSV.
5. Mahasiswa menggunakan NIM sebagai identitas login dan email valid untuk aktivasi/reset akun.
6. Satu mahasiswa dapat membuat lebih dari satu pengajuan untuk kategori yang sama, dengan peringatan bila masih ada pengajuan aktif.
7. Pengajuan Ditolak bersifat terminal; mahasiswa membuat atau menduplikasi menjadi Draft baru.
8. Status Selesai mensyaratkan PDF final yang dapat diunduh mahasiswa.
9. Bahasa antarmuka utama adalah Bahasa Indonesia.
10. Aplikasi menggunakan satu deployment modular monolith di Vercel; backend berjalan pada Node.js runtime melalui Next.js.
11. PostgreSQL dan object storage merupakan layanan terkelola yang terpisah dari filesystem Vercel.

Keputusan yang perlu dikonfirmasi sebelum implementasi penuh:

- Format file impor resmi dan kolom wajib.
- Daftar kategori surat pertama.
- Persyaratan masing-masing kategori.
- Format nomor surat resmi kampus.
- Pejabat penandatangan dan alur persetujuan.
- Apakah setiap mahasiswa memiliki email unik dan aktif untuk aktivasi/reset akun.
- Cara membuat admin pertama, menambah admin berikutnya, dan apakah MFA admin diwajibkan.
- Provider, region, kapasitas, serta kebutuhan residensi data untuk PostgreSQL dan object storage.
- Batas ukuran/jumlah baris impor dan batas jumlah file setiap persyaratan.
- Apakah nomor surat resmi diwajibkan untuk semua kategori atau hanya kategori tertentu.
- Apakah layanan juga memerlukan proses pengambilan fisik setelah PDF tersedia.
- Kebijakan masa simpan dokumen mahasiswa.
- Target SLA pelayanan tiap kategori dan target availability akhir.

## 19. Definition of Done

Sebuah fitur dianggap selesai apabila:

- Kebutuhan dan kriteria penerimaannya terpenuhi.
- Hak akses server telah diuji.
- Validasi dan pesan kesalahan tersedia.
- Tampilan responsif pada desktop dan ponsel.
- Pengujian otomatis yang relevan berhasil.
- Tidak ada error build, lint, atau migration.
- Perubahan database memiliki migration.
- Operasi sensitif memiliki tes role, ownership, retry, dan konflik konkurensi.
- Upload produksi menggunakan object storage privat dan tidak bergantung pada filesystem deployment.
- Perubahan telah diuji pada Preview/Staging yang terisolasi dari production.
- Aktivitas sensitif masuk audit log jika disyaratkan.
- Dokumentasi penggunaan diperbarui.
- Fitur telah diterima pada UAT untuk skenario terkait.

---

## Ringkasan Prioritas

Prioritas pertama adalah memastikan alur berikut berjalan sempurna:

```text
Admin menyiapkan kategori dan mahasiswa
        -> Mahasiswa mengajukan surat
        -> Admin memeriksa dan mengubah status
        -> Mahasiswa memantau progres
        -> Admin mengunggah surat final
        -> Mahasiswa mengunduh surat
```

Seluruh fitur tambahan sebaiknya dinilai berdasarkan kontribusinya terhadap alur inti tersebut.

### Urutan Prioritas Delivery

| Prioritas | Cakupan |
|---|---|
| P0 — Wajib go-live | Auth dan RBAC, kategori/persyaratan versioned, impor mahasiswa, Draft dan submit, private upload, state machine, timeline, PDF final, audit log, snapshot, kontrol konkurensi, migration, backup, dan monitoring dasar. |
| P1 — Setelah alur stabil | Dashboard statistik lengkap, ekspor laporan, notifikasi dalam aplikasi, pengaturan SLA, dan peningkatan operasional admin. |
| P2 — Pengembangan lanjutan | Email status, WhatsApp/SMS, pembuatan surat otomatis, tanda tangan elektronik, approval bertingkat, dan integrasi SIAKAD. |
