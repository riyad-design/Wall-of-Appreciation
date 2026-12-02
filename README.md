💌 Part of a Letter

just a place to write something

Wall of Appreciation adalah website tembok pesan bergaya sticky notes. Siapa pun bisa menulis pesan apresiasi singkat, memilih warna kertas dan suasana, lalu menempelkannya di tembok. Setiap pesan jatuh ke tembok dengan animasi, bisa disukai, disematkan, dicari, dan dikelola oleh penulisnya sendiri.

Seluruh aplikasi dibuat dengan HTML, CSS, dan JavaScript murni, tanpa framework dan tanpa backend. Tidak perlu install apa pun, cukup dibuka di browser.

🔗 Demo: https://riyad-ahmad.github.io/part-of-a-letter/

📸 Tampilan

Tambahkan 2 sampai 4 screenshot di sini (tembok dengan banyak pesan, mode gelap dan terang, wallpaper kustom, tampilan HP). Caranya: edit README ini di GitHub, lalu seret gambarnya ke kotak editor.

🎯 Tujuan Proyek

Membuat ruang kecil yang hangat untuk saling berterima kasih, misalnya antar teman magang, satu komunitas, atau satu kelas. Proyek ini juga menjadi latihan membangun aplikasi interaktif lengkap (tambah, ubah, hapus, cari, simpan data) hanya dengan teknologi dasar web.

✨ Fitur
Kelompok	Fungsi
Menulis pesan	Batas 30 kata dengan penghitung, nama pengirim opsional (default "Anonim"), 6 warna kertas, dan 6 emoji suasana. Kertas catatan berubah warna langsung sesuai pilihan.
Info pesan	Setiap note menampilkan nama hari, tanggal, dan jam pesan dibuat, serta label "(diedit)" jika pernah diubah.
Pesanmu sendiri	Pesan yang kamu tulis diberi label "Pesanmu". Hanya pesan itu yang bisa diedit dan dihapus. Setelah dihapus ada tombol Urungkan.
Interaksi	Suka (♥), sematkan (📌, pesan tersemat selalu di atas), dan salin isi pesan (📋).
Menemukan pesan	Pencarian berdasarkan isi pesan atau nama, filter berdasarkan warna, dan urutan Terbaru atau Paling disukai. Jumlah pesan dan total suka tampil di atas tembok.
Wallpaper kustom	Ganti latar tembok dengan gambar dari komputer atau galeri HP. Ada slider Redup supaya tulisan tetap terbaca, dan tombol reset.
Sorot pesan acak	Satu note acak bergoyang dan disorot.
Ekspor dan impor	Unduh semua pesan sebagai file JSON, lalu impor kembali di perangkat lain. Data impor divalidasi dan pesan ganda dilewati.
Kenyamanan	Draf otomatis tersimpan, pintasan Ctrl+Enter untuk menempel cepat, dan mode gelap atau terang.
Animasi	Note jatuh bergantian saat halaman dibuka, konfeti saat pesan ditempel, hati melayang saat menyukai, efek miring 3D mengikuti mouse, pin merah yang jatuh, serta cahaya latar yang bergerak pelan.
Responsif	Nyaman dipakai di komputer maupun HP.
🔄 Alur Kerja
Tulis pesan ──► Pilih warna & suasana ──► Tempel di tembok
                                              │
                         ┌────────────────────┼────────────────────┐
                         ▼                    ▼                    ▼
                  Suka / Sematkan        Cari / Filter       Edit / Hapus
                     / Salin             / Urutkan          (pesan sendiri)
                                                                  │
                                                                  ▼
                                                      Urungkan jika salah hapus
Aturan Utama
Satu pesan maksimal 30 kata. Teks yang melebihi batas otomatis dipotong.
Pesan tidak boleh kosong.
Hanya pesan yang dibuat di browser kamu yang punya tombol edit dan hapus. Pesan contoh tidak bisa dihapus.
Pesan tersemat selalu tampil paling atas, lalu diurutkan sesuai pilihan.
Pesan yang dihapus bisa dikembalikan selama notifikasi Urungkan masih tampil (sekitar 6 detik).
🚀 Cara Menjalankan

Cara 1: Langsung dibuka (paling mudah)

Download atau clone repository ini.
Pastikan index.html, style.css, dan script.js berada di folder yang sama.
Klik dua kali index.html sehingga terbuka di browser. Selesai.

Cara 2: Lewat GitHub Pages (agar bisa dicoba online)

Unggah ketiga file ke repository GitHub.
Buka Settings → Pages.
Pada Source, pilih Deploy from a branch, lalu branch main dan folder / (root), kemudian Save.
Tunggu 1 sampai 2 menit, lalu buka link yang diberikan GitHub.

🌐 Butuh internet? Hanya untuk memuat font Bricolage Grotesque dan Caveat dari Google Fonts. Tanpa internet, aplikasi tetap berjalan dengan font cadangan.

📖 Panduan Pemakaian
Tulis pesanmu di kertas catatan, isi nama (boleh dikosongkan), pilih warna dan emoji suasana.
Klik Tempel di tembok atau tekan Ctrl+Enter.
Gunakan tombol di tiap note untuk menyukai, menyematkan, menyalin, mengedit, atau menghapus.
Ketik di kolom pencarian atau pilih warna untuk menyaring pesan.
Klik Ganti wallpaper untuk memakai gambar sendiri, lalu atur Redup sesuai selera.
Klik Ekspor untuk mencadangkan semua pesan.
💾 Penyimpanan Data dan Backup
Semua data disimpan di localStorage browser. Tidak ada akun, server, atau sinkronisasi cloud.
Kunci yang dipakai: tembok-apresiasi-v1 (pesan), tembok-apresiasi-tema, tembok-apresiasi-wp (wallpaper), tembok-apresiasi-redup, dan tembok-apresiasi-draf.
Data hanya ada di browser dan perangkat yang dipakai. Jika data situs dihapus atau memakai mode Incognito, progres ikut hilang.
Wallpaper otomatis dikecilkan (maksimal 1920 px) dan dikompres agar muat di penyimpanan browser.
Untuk memindahkan pesan ke perangkat lain: Ekspor di perangkat lama, lalu Impor file JSON-nya di perangkat baru.
🧰 Teknologi
HTML5, CSS3 (custom properties, grid, keyframes), dan JavaScript vanilla
localStorage untuk penyimpanan data
Canvas untuk mengecilkan wallpaper, FileReader dan Blob untuk impor dan ekspor
Web Animations API untuk konfeti dan hati melayang
Font: Bricolage Grotesque dan Caveat (Google Fonts)
🗂️ Struktur File
├── index.html   # struktur halaman
├── style.css    # tampilan, tema gelap/terang, dan animasi
├── script.js    # logika aplikasi
└── README.md
♿ Aksesibilitas dan Keamanan
Tombol dan kolom input punya label untuk pembaca layar, serta indikator fokus untuk navigasi keyboard.
Pengguna yang mengaktifkan pengaturan kurangi gerakan di perangkatnya tidak akan melihat animasi.
Teks pesan ditampilkan sebagai teks biasa (bukan HTML), sehingga aman dari penyisipan kode.
⚠️ Catatan
Karena tidak ada backend, pesan hanya terlihat di browser tempat pesan itu dibuat. Pengunjung lain tidak melihat pesanmu.
Label "Pesanmu" dan hak edit atau hapus ditentukan per browser, bukan lewat login.
Penyimpanan browser terbatas (sekitar 5 MB), jadi wallpaper yang sangat besar mungkin hanya berlaku sementara.
🔭 Rencana Pengembangan
Menyambungkan ke Firebase atau Supabase agar semua pengunjung melihat tembok yang sama.
Login sederhana agar hak edit dan hapus benar-benar terikat ke akun.
Moderasi pesan dan pelaporan.
👤 Author

[Nama lengkap kamu] GitHub: @riyad-ahmad
