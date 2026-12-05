// =====================================================================
//  DAFTAR APLIKASI — satu baris kurung kurawal { } untuk satu aplikasi.
//  Aplikasi terbaru cukup ditambahkan di bagian ATAS daftar.
//
//  status:  "aktif"  = sudah diunggah, tombol Buka berfungsi
//           "kode"   = kode tersimpan di repo privat kode-apps-script
//           "segera" = belum diunggah ke koleksi
//  jenis:   "HTML" | "Apps Script" | "AI Tool"
// =====================================================================

const APLIKASI = [
  {
    nama: "Nilai ASAS IPS Kelas 8",
    kategori: "Penilaian",
    jenis: "Apps Script",
    deskripsi: "Landing page siswa melihat nilai ASAS IPS kelas 8 dengan kunci NIS dan nama, dengan panduan dan versi embed HTML tanpa iframe.",
    tanggal: "2026-12-05",
    tautan: "nilai-asas-ips/embed.html",
    status: "aktif"
  },
  {
    nama: "Nilai ASAS IPA Kelas 9",
    kategori: "Penilaian",
    jenis: "Apps Script",
    deskripsi: "Landing page siswa melihat nilai ASAS IPA kelas 9 dengan kunci NIS dan nama, lengkap dengan panduan, info remedial, dan versi embed HTML tanpa iframe untuk web sekolah.",
    tanggal: "2026-12-05",
    tautan: "nilai-asas-ipa/embed.html",
    status: "aktif"
  },
  {
    nama: "APBS Otomatis",
    kategori: "Keuangan",
    jenis: "HTML",
    deskripsi: "Mengubah dokumen anggaran Word (.docx), Excel (.xlsx/.csv), atau PDF berteks menjadi workbook APBS berformat DPA SP (sampul, persetujuan, DPA SP 1/5, DPA 5.1, Rekap Sumber Dana, rincian per kegiatan) dengan rumus. Kegiatan, kode rekening, dan sumber dana bisa diperiksa dan diubah sebelum diunduh. Pustaka dimuat dari internet.",
    tanggal: "2026-12-02",
    tautan: "apbs-otomatis/",
    status: "aktif"
  },
  {
    nama: "APBS Analitik",
    kategori: "Keuangan",
    jenis: "HTML",
    deskripsi: "Analisis APBS/RKAS sekolah dari file Excel (.xlsx) atau proposal anggaran Word (.docx): temuan selisih jumlah, akun, sumber dana, tahun, dan pagu. Versi Ver_01 punya tombol Perbaiki per temuan, ekspor hasil perbaikan ke Excel (6 sheet), dan penyimpanan ke Google Sheet lewat Apps Script milik sendiri (alamat Web App diisi di tab Perbaikan).",
    tanggal: "2026-12-02",
    tautan: "apbs-analitik/",
    status: "aktif"
  },
  {
    nama: "Notulen Suara",
    kategori: "Sekolah",
    jenis: "AI Tool",
    deskripsi: "Rekam suara rapat menjadi notulen otomatis: teks langsung saat bicara atau rekam audio lalu disusun Gemini (opsional) menjadi ringkasan, pembahasan, keputusan, dan tabel tindak lanjut. Bisa unggah rekaman, unduh Word, cetak PDF, bagikan ke WhatsApp, dan dipasang di Android (PWA, bisa dijadikan APK lewat PWABuilder). Kunci Gemini hanya disimpan di perangkat pengguna.",
    tanggal: "2026-11-30",
    tautan: "notulen-suara/",
    status: "aktif"
  },
  {
    nama: "Monitoring Revitalisasi Lab",
    kategori: "Sekolah",
    jenis: "Apps Script",
    deskripsi: "Pemantauan dana dan progres revitalisasi ruang laboratorium: RAB dan RPD, dana masuk, material, upah tukang, pengeluaran pajak dan umum yang jenisnya diisi sendiri oleh bendahara, Kurva S, BKU, Buku Bank, Kas Tunai, foto, dan laporan. Kode tersimpan di repo privat kode-apps-script.",
    tanggal: "2026-11-30",
    status: "kode"
  },
  {
    nama: "Kunjungan Rumah & Konferensi Kasus",
    kategori: "Bimbingan Konseling",
    jenis: "HTML",
    deskripsi: "Ruang kerja rahasia guru BK untuk menangani kasus secara utuh: berkas kasus dengan tanda perlu rujukan, rencana kunjungan rumah (tujuan, ceklis izin dan persiapan, daftar pertanyaan) dan laporannya, notulen konferensi kasus berurutan (komitmen kerahasiaan, hal positif, gejala, upaya, keputusan) dengan daftar peserta, kesepakatan dengan orang tua, pemantauan tindak lanjut berlinimasa, serta cetak rencana, laporan, undangan, notulen dan daftar hadir, lembar kesepakatan, dan rekap pemantauan. Data hanya di perangkat, dikunci PIN.",
    tanggal: "2026-11-24",
    tautan: "bk-kunjungan-rumah/",
    status: "aktif"
  },
  {
    nama: "Kisi-kisi & Bank Soal Sumatif",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Menyusun kisi-kisi asesmen sumatif per tujuan pembelajaran, level kognitif (pengetahuan-pemahaman, aplikasi, penalaran), dan bentuk soal dengan susun cepat otomatis dan pemeriksaan sebaran; bank soal 6 bentuk (PG, PG kompleks, Benar–Salah, menjodohkan, isian, uraian) dengan cek kaidah penulisan dan ceklis telaah; paket A/B/C acak; kartu soal, naskah, kunci, dan lembar jawaban siap cetak; analisis butir (kesukaran, daya beda, pengecoh, ketercapaian per TP). Draf soal Gemini opsional; data hanya di perangkat.",
    tanggal: "2026-11-23",
    tautan: "kisi-kisi-sumatif/",
    status: "aktif"
  },
  {
    nama: "Perencana Belajar TKA Siswa",
    kategori: "Persiapan TKA",
    jenis: "HTML",
    deskripsi: "Siswa menetapkan tanggal tes dan target per mapel, lalu aplikasi menyusun jadwal mundur mingguan (Pemetaan, Penguatan per domain, Latihan campuran, Pemantapan) yang mengutamakan Matematika dan Bahasa Indonesia; dilengkapi pelacak kebiasaan harian, kuis kilat 5 soal campuran per hari dari 48 soal orisinal, refleksi singkat, kartu target yang bisa dicetak, ekspor CSV/JSON, dan soal tambahan Gemini opsional.",
    tanggal: "2026-11-23",
    tautan: "tka-rencana-belajar/",
    status: "aktif"
  },
  {
    nama: "Perencana Kokurikuler",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Merancang kegiatan kokurikuler lintas mapel, Gerakan 7 KAIH, atau cara lain yang terhubung ke 8 dimensi profil lulusan: rancangan identifikasi–desain–memahami/mengaplikasi/merefleksi–asesmen, 6 templat tema, jadwal dengan deteksi bentrok guru/kelas, tim dan beban guru, rubrik 4 tingkat dengan rekap capaian kelas, dokumentasi berfoto, peta sebaran dimensi per kelas, cetak rancangan, serta ekspor CSV/JSON. Usulan Gemini opsional dengan kunci sendiri.",
    tanggal: "2026-11-23",
    tautan: "perencana-kokurikuler/",
    status: "aktif"
  },
  {
    nama: "Penjadwal Pelajaran Otomatis",
    kategori: "Sekolah",
    jenis: "HTML",
    deskripsi: "Menyusun jadwal pelajaran semua kelas tanpa bentrok dari pengaturan jam, JP mapel, dan pembagian tugas guru: menghormati hari tidak bisa guru, jam terkunci (upacara), mapel wajib pagi, blok 2 JP tidak terpotong istirahat, dan sebaran mapel antarhari. Tampilan per kelas, per guru, dan jadwal induk; tukar jam manual dengan cek bentrok; saran guru pengganti; tempel data dari Excel; cetak dan CSV.",
    tanggal: "2026-11-22",
    tautan: "penjadwal-otomatis/",
    status: "aktif"
  },
  {
    nama: "Talenta10 – Asesmen Minat, Bakat & Potensi Siswa",
    kategori: "Bimbingan Konseling",
    jenis: "Apps Script",
    deskripsi: "Asesmen 8 bagian (±150 butir) untuk siswa SMP: kognitif akademik 5 mapel dengan ketuntasan indikator, kecakapan berpikir, gaya belajar V/A/K, kecerdasan majemuk, minat karier RIASEC, ketahanan belajar, EQ, AQ, motivasi berprestasi, 8 Dimensi Profil Lulusan, serta minat dan cita-cita. Menghasilkan laporan 11 halaman A4 seperti PESAT/Halobakat dengan rekomendasi ekskul, arah SMA/SMK, karier, dan rencana aksi 4 minggu; panel Guru BK berisi rekap kelas, daftar siswa yang perlu perhatian, dan unduh CSV. Data di Google Spreadsheet; bisa dicoba dalam Mode Demo. Dikembangkan oleh Edy Thomas.",
    tanggal: "2026-11-22",
    tautan: "talenta10/",
    status: "aktif"
  },
  {
    nama: "Profil Potensi Siswa – Minat, Kekuatan, dan Cara Belajar",
    kategori: "Bimbingan Konseling",
    jenis: "HTML",
    deskripsi: "Angket 60 butir untuk siswa SMP: minat (6 tipe RIASEC) dengan saran sekolah lanjutan dan profesi, 8 area kekuatan (kecerdasan majemuk), dan cara belajar yang disukai. Laporan berisi saran untuk siswa, guru, dan orang tua; rekap kelas, kelompok belajar beragam, pengamatan guru/orang tua, kode hasil via WhatsApp, mode isi bergiliran ber-PIN, cetak, dan ekspor CSV. Data hanya di perangkat.",
    tanggal: "2026-11-22",
    tautan: "profil-potensi-siswa/",
    status: "aktif"
  },
  {
    nama: "Tes Penalaran – Cek Kemampuan Bernalar",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "40 soal dalam 5 bagian yang biasa ada di tes kecerdasan (deret angka, matriks gambar, analogi kata, logika, rotasi bentuk); soal deret, matriks, dan rotasi dibangkitkan otomatis sehingga setiap tes berbeda. Tes berwaktu 30 menit atau mode latihan, skor per bagian, pembahasan, saran latihan, riwayat dan ekspor. Sengaja tidak menampilkan angka IQ karena IQ sah hanya dari tes baku oleh psikolog.",
    tanggal: "2026-11-22",
    tautan: "tes-penalaran/",
    status: "aktif"
  },
  {
    nama: "Sosiometri Kelas",
    kategori: "Bimbingan Konseling",
    jenis: "HTML",
    deskripsi: "Guru BK memasukkan pilihan teman (dan opsional penolakan) tiap murid lewat salinan lembar angket, tempel cepat, atau mode isi oleh murid; aplikasi menggambar sosiogram interaktif, menghitung indeks pemilihan/penolakan dan status sosiometri, menandai murid terisolasi, klik, dan pasangan saling memilih, menyusun kelompok belajar inklusif, serta menyarankan tindak lanjut pencegahan perundungan. Data hanya di perangkat, dikunci PIN.",
    tanggal: "2026-11-22",
    tautan: "bk-sosiometri/",
    status: "aktif"
  },
  {
    nama: "Analisis Hasil Try Out TKA",
    kategori: "Persiapan TKA",
    jenis: "HTML",
    deskripsi: "Guru menempel atau mengimpor skor try out (CSV per domain atau per butir); aplikasi menghitung rata-rata, sebaran, kategori capaian, domain dan butir terlemah per kelas, kelompok remedial–penguatan–pengayaan, tren antar try out, dan menyusun rekomendasi program intervensi sekolah (narasi dan soal remedial AI Gemini opsional). Data contoh fiktif; data hanya di perangkat.",
    tanggal: "2026-11-22",
    tautan: "tka-analisis-tryout/",
    status: "aktif"
  },
  {
    nama: "Buku Penghubung Digital",
    kategori: "Sekolah",
    jenis: "HTML",
    deskripsi: "Buku penghubung wali kelas–orang tua: catatan per murid (kabar baik, belajar, kehadiran, karakter, 7 KAIH), 10 templat pesan WhatsApp santun yang bisa disalin atau langsung dibuka di WhatsApp, pemeriksa kesantunan pesan, agenda tindak lanjut, pengingat orang tua yang belum tersapa, serta rekap bulanan dan riwayat per murid siap cetak; data hanya di perangkat.",
    tanggal: "2026-11-22",
    tautan: "buku-penghubung/",
    status: "aktif"
  },
  {
    nama: "LKBH PGRI DIY",
    kategori: "Organisasi",
    jenis: "Apps Script",
    deskripsi: "Layanan konsultasi dan pengaduan hukum untuk guru anggota PGRI DIY: formulir pengaduan dengan unggah bukti dan kode tiket, cek status oleh pelapor, serta dasbor pengurus LKBH (ringkasan, filter, pendamping, catatan tindak lanjut, unduh CSV). Diluncurkan sebagai tindak lanjut sosialisasi kerja sama Polda DIY dan PGRI. Data di Google Spreadsheet; salinan kode di folder lkbh-pgri-diy tanpa PIN.",
    tanggal: "2026-11-21",
    tautan: "https://pgridiy.or.id/berita/aplikasi-layanan-lkbh",
    status: "aktif"
  },
  {
    nama: "Windows Ultimate Optimizer Pro 2026",
    kategori: "Sekolah",
    jenis: "HTML",
    deskripsi: "Aplikasi desktop Windows 10/11 satu berkas untuk merawat komputer sekolah: analisis CPU, RAM, disk, dan skor kesehatan; pembersihan 36 lokasi sampah, cache Windows Update, Defender, Store, Recycle Bin, dan Event Log; perbaikan DISM, SFC, CHKDSK; optimasi SSD/HDD dan jaringan. Restore Point dan backup Registry dibuat otomatis, hasilnya berupa laporan HTML. Unduh lalu jalankan sebagai Administrator.",
    tanggal: "2026-11-21",
    tautan: "windows-optimizer/",
    status: "aktif"
  },
  {
    nama: "Pengelola Ekstrakurikuler",
    kategori: "Sekolah",
    jenis: "HTML",
    deskripsi: "Satu tempat untuk mengelola ekskul wajib kepanduan dan ekskul pilihan: pembina, anggota beserta peran, jadwal mingguan dengan deteksi bentrok tempat/murid, presensi latihan, dan catatan prestasi. Nilai rapor dihitung dari skor indikator dan kehadiran menjadi predikat serta deskripsi yang bisa disunting (CSV untuk e-Rapor), dilengkapi peringatan murid yang belum ikut ekskul wajib dan laporan evaluasi per ekskul siap cetak; data hanya di perangkat.",
    tanggal: "2026-11-21",
    tautan: "ekskul/",
    status: "aktif"
  },
  {
    nama: "Latihan TKA Bahasa Inggris",
    kategori: "Persiapan TKA",
    jenis: "HTML",
    deskripsi: "Penguatan Bahasa Inggris SMP (bukan mata uji TKA SMP): 77 soal orisinal dari 16 teks fungsional pendek dan esai sederhana plus 8 rekaman menyimak bersuara (speechSynthesis), dengan pembahasan berbahasa Indonesia dan bukti yang disorot di teks. Peta lima keterampilan membaca (main idea, detail, inference, vocabulary, reference) per level kognitif, tes berwaktu bergaya CBT, dan soal tambahan AI Gemini opsional.",
    tanggal: "2026-11-21",
    tautan: "tka-bahasa-inggris/",
    status: "aktif"
  },
  {
    nama: "Tiket Keluar & Refleksi",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Exit ticket digital untuk 3–5 menit terakhir pelajaran: 1–3 soal cek pemahaman (PG, benar/salah, isian) plus refleksi pembelajaran mendalam (keyakinan, perasaan, kebermaknaan, pertanyaan tersisa) yang diisi murid bergiliran di perangkat guru atau di kertas cetak. Rekap otomatis mengelompokkan murid Siap lanjut/Perlu penguatan/Perlu pendampingan, menandai “yakin tapi keliru”, menganalisis soal dan miskonsepsi, menyimpan rencana tindak lanjut guru, dan menampilkan tren per kelas; ringkasan AI Gemini opsional.",
    tanggal: "2026-11-21",
    tautan: "tiket-keluar/",
    status: "aktif"
  },
  {
    nama: "Book to Game – Buku STEM jadi Game",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Mesin pembangun game dari buku: unggah buku STEM (Word, PDF, atau proyek SERAT STEM) dan setiap bab otomatis menjadi level petualangan yang saling terhubung, lengkap dengan tokoh dan dialog, kartu konsep bergambar, kode istilah, gerbang kuis, lab virtual (alat, langkah rekayasa, kriteria, prediksi), tantangan bos berubrik, lencana, tingkat kesulitan SD/SMP/SMA, dan rapor capaian per tujuan pembelajaran. Revisi buku langsung menyinkronkan game (hanya bab yang berubah), bisa dipasang di Android/Windows atau diunduh sebagai game luring satu berkas; AI Gemini opsional menambah dialog, soal, dan eksperimen simulasi dari isi bab.",
    tanggal: "2026-11-19",
    tautan: "book-to-game/",
    status: "aktif"
  },
  {
    nama: "Arena Papan STEM – Game Papan Interaktif",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Mesin otomatis yang mengubah setiap buku SERAT STEM menjadi 3 game untuk papan interaktif (IFP): Duel Kilat (adu cepat dua tim kiri–kanan dari soal tiap bab dan asesmen akhir), Memori Istilah (cocokkan kartu glosarium), dan Susun Langkah Proyek (urutkan tahap rekayasa “Ayo Mencoba”). Sudah berisi buku Sains Itu Seru! IPA Berbasis STEM kelas VII; buku baru masuk lewat tombol 🎮 Game Papan di SERAT STEM atau impor berkas proyek.",
    tanggal: "2026-11-19",
    tautan: "game-papan-stem/",
    status: "aktif"
  },
  {
    nama: "AKPD – Angket Kebutuhan Peserta Didik",
    kategori: "Bimbingan Konseling",
    jenis: "HTML",
    deskripsi: "Angket kebutuhan murid 48 butir orisinal bidang pribadi, sosial, belajar, karier yang diisi murid bergantian di perangkat guru (keluar dengan PIN) atau disalin dari lembar cetak; analisis otomatis persentase per butir, bidang, dan kelas, peringkat dan kategori kebutuhan, daftar rahasia butir perhatian khusus, serta tabel prioritas layanan dan narasi deskripsi kebutuhan untuk program BK. Data hanya di perangkat, dikunci PIN.",
    tanggal: "2026-11-19",
    tautan: "bk-akpd/",
    status: "aktif"
  },
  {
    nama: "Asesmen Diagnostik Kilat",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Asesmen awal literasi membaca dan numerasi 12 butir orisinal (bisa diganti soal sekolah), input benar/salah per siswa secepat ketuk atau ketik, lalu siswa otomatis dikelompokkan Perlu bimbingan/Cukup/Mahir lengkap dengan fokus indikator, saran aktivitas pembelajaran mendalam per kelompok, analisis butir, peta silang literasi × numerasi, dan putaran pemantauan untuk pengelompokan ulang. Saran AI Gemini opsional.",
    tanggal: "2026-11-19",
    tautan: "asesmen-diagnostik/",
    status: "aktif"
  },
  {
    nama: "Latihan TKA Bahasa Indonesia",
    kategori: "Persiapan TKA",
    jenis: "HTML",
    deskripsi: "Latihan TKA Bahasa Indonesia SMP dengan 17 teks orisinal (artikel, berita, dua teks, infografis, tabel, grafik, poster, cerpen, fabel, legenda, puisi, drama), satu teks untuk 2–3 soal (47 soal PG, PG kompleks, benar/salah), mode latihan berpembahasan, tes berwaktu 30 soal/75 menit, dan peta kemampuan per kompetensi. Soal tambahan AI Gemini opsional.",
    tanggal: "2026-11-18",
    tautan: "tka-bahasa-indonesia/",
    status: "aktif"
  },
  {
    nama: "Latihan TKAD Bahasa Inggris – Bacaan Panjang",
    kategori: "Persiapan TKA",
    jenis: "HTML",
    deskripsi: "Latihan membaca model TKAD DIY: 18 bacaan panjang orisinal berilustrasi dan 3 teks bergambar (label, papan aturan, denah) dari lima jenis teks, tiap bacaan untuk 2–3 soal (62 soal PG, PG kompleks, True/False), mode latihan berpembahasan, tes berwaktu ±40 soal/90 menit, dan peta kemampuan per jenis teks dan proses membaca. Bacaan dan soal tambahan dari AI Gemini bersifat opsional.",
    tanggal: "2026-11-18",
    tautan: "tkad-inggris-bacaan/",
    status: "aktif"
  },
  {
    nama: "Jurnal Layanan BK",
    kategori: "Bimbingan Konseling",
    jenis: "HTML",
    deskripsi: "Catat layanan BK harian (konseling individual/kelompok, bimbingan klasikal, konsultasi, mediasi, kunjungan rumah, rujukan) per bidang pribadi, sosial, belajar, karier lengkap dengan durasi, hasil, dan tindak lanjut; rekap bulanan/semester, grafik sebaran, dan laporan cetak agregat. Data hanya di perangkat, dikunci PIN.",
    tanggal: "2026-11-18",
    tautan: "bk-jurnal-layanan/",
    status: "aktif"
  },
  {
    nama: "Latihan TKA Matematika",
    kategori: "Persiapan TKA",
    jenis: "HTML",
    deskripsi: "Latihan TKA Matematika SMP per domain (Bilangan, Aljabar, Geometri dan Pengukuran, Data dan Peluang) dengan 52 soal orisinal berstimulus konteks sehari-hari, mode latihan berpembahasan langkah demi langkah, tes berwaktu 30 soal/75 menit, dan peta kekuatan per domain dan level kognitif. Soal tambahan AI Gemini opsional.",
    tanggal: "2026-11-18",
    tautan: "tka-matematika/",
    status: "aktif"
  },
  {
    nama: "Peta Beban Mengajar Guru",
    kategori: "Sekolah",
    jenis: "HTML",
    deskripsi: "Susun pembagian jam pelajaran per guru dan per kelas, hitung JP tatap muka plus ekuivalensi tugas tambahan (Permendikdasmen 11/2025), tandai guru di bawah 24 atau di atas 40 JP, deteksi mapel/rombel yang belum terisi, dan cetak lampiran SK pembagian tugas. Data guru dan jadwal mengajar bisa diimpor dari Excel/Google Sheets atau CSV; dasbor jadwal menampilkan siapa mengajar sekarang, guru yang kosong untuk pengganti, pencarian per guru/kelas/mapel, dan cek bentrok.",
    tanggal: "2026-11-18",
    tautan: "beban-mengajar-guru/?v=20261118g",
    status: "aktif"
  },
  {
    nama: "SERAT STEM – Mesin Pembuat Buku Berbasis STEM",
    kategori: "Pembelajaran",
    jenis: "AI Tool",
    deskripsi: "Mesin sekali klik untuk menulis naskah buku SMP berbasis STEM sesuai template penerbit (17,6 × 25 cm, ekspor .docx): judul, CP, prakata, semua bab, proyek PBL-STEM, asesmen, glosarium, dan pustaka. Dikunci pada Panduan STEM Kemendikdasmen 2025 dan Cetak Biru STEM Mendalam (Prof. Asri Widowati). Isi kunci API Gemini; simpan ke Google Drive lewat Apps Script sendiri.",
    tanggal: "2026-11-17",
    tautan: "serat-stem/",
    status: "aktif"
  },
  {
    nama: "Dompetku – Keuangan Pribadi",
    kategori: "Keuangan",
    jenis: "HTML",
    deskripsi: "Catat pemasukan dan pengeluaran, anggaran per kategori, batas aman belanja per hari, grafik harian, dan perkiraan akhir bulan. Versi ini menyimpan data di perangkat; versi Google Sheets ada di repo kode-apps-script.",
    tanggal: "2026-11-17",
    tautan: "dompetku/",
    status: "aktif"
  },
  {
    nama: "E-Course Pendidikan Karakter di Sekolah",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Lima modul untuk guru dan kepala sekolah: konsep karakter, kebijakan Kemendikdasmen 2026, empat jalur penerapan, langkah kepala sekolah, dan lembar kerja program, dengan kuis dan tanda selesai.",
    tanggal: "2026-11-16",
    tautan: "ecourse-pendidikan-karakter/",
    status: "aktif"
  },
  {
    nama: "Jurnal Harian Kepala Sekolah",
    kategori: "Sekolah",
    jenis: "HTML",
    deskripsi: "Catat kegiatan harian kepala sekolah lengkap dengan kategori, tempat, hasil, tindak lanjut, dan foto; bisa dicetak, diunduh, dan diimpor.",
    tanggal: "2026-11-16",
    tautan: "jurnal-harian-ks/",
    status: "aktif"
  },
  {
    nama: "PRANATA – Administrasi Kepala Sekolah",
    kategori: "Sekolah",
    jenis: "HTML",
    deskripsi: "Sistem administrasi kepala sekolah yang disusun menurut tugas pokok: perencanaan, supervisi, manajerial, kewirausahaan, dan dokumen.",
    tanggal: "2026-11-15",
    tautan: "pranata/",
    status: "aktif"
  },
  {
    nama: "Kamus Tiga Bahasa",
    kategori: "Pembelajaran",
    jenis: "AI Tool",
    deskripsi: "Kamus Inggris, Indonesia, dan Jawa (ngoko, krama, krama inggil) dengan latihan dan gambar AI (isi kunci API Gemini).",
    tanggal: "2026-11-14",
    tautan: "kamus-tiga-bahasa/",
    status: "aktif"
  },
  {
    nama: "Aset Pintar",
    kategori: "AI Tool",
    jenis: "AI Tool",
    deskripsi: "Mesin analisis aset sekolah dari Buku Inventaris/KIB dan rekap aset: ringkasan kondisi, temuan, dan rekomendasi. Data sekolah diimpor sendiri.",
    tanggal: "2026-11-11",
    tautan: "aset-pintar/",
    status: "aktif"
  },
  {
    nama: "RKAS Pintar",
    kategori: "AI Tool",
    jenis: "AI Tool",
    deskripsi: "Agen AI untuk bendahara sekolah menyusun RKAS Dana BOS sesuai juknis.",
    tanggal: "2026-11-11",
    tautan: "rkas-pintar/",
    status: "aktif"
  },
  {
    nama: "Bendahara Revit Pintar",
    kategori: "Sekolah",
    jenis: "AI Tool",
    deskripsi: "Agen AI bendahara P2SP revitalisasi SMP 2026: transaksi, upah tenaga kerja, buku kas, laporan, dan pemeriksaan otomatis.",
    tanggal: "2026-11-11",
    tautan: "bendahara-revit-pintar/",
    status: "aktif"
  },
  {
    nama: "Rapor Pintar",
    kategori: "AI Tool",
    jenis: "AI Tool",
    deskripsi: "Analisis hasil Rapor Pendidikan dan rencana tindak lanjut sekolah. Impor file Rapor Pendidikan sekolah Anda.",
    tanggal: "2026-11-11",
    tautan: "rapor-pintar/",
    status: "aktif"
  },
  {
    nama: "Kas Sekawan Touring Club",
    kategori: "Keuangan",
    jenis: "HTML",
    deskripsi: "Kas kelompok 5 anggota: iuran per orang, pengeluaran, saldo, dan riwayat.",
    tanggal: "2026-11-05",
    tautan: "kas-sekawan/",
    status: "aktif"
  },
  {
    nama: "Latihan TKAD Bahasa Inggris – Paket A",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Latihan soal TKAD Bahasa Inggris Paket A Tahap 1 dengan tampilan seperti aplikasi TKA.",
    tanggal: "2026-11-04",
    tautan: "latihan-tkad-inggris/",
    status: "aktif"
  },
  {
    nama: "7 Gerakan Indonesia Hebat",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Ceklis kebiasaan harian 7 Kebiasaan Anak Indonesia Hebat dengan rekap 7 hari dan cetak.",
    tanggal: "2026-11-02",
    tautan: "7-gerakan/",
    status: "aktif"
  },
  {
    nama: "Infak Siswa",
    kategori: "Keuangan",
    jenis: "HTML",
    deskripsi: "Pencatatan infak harian kelas 7, 8, dan 9: pemasukan, total, pengeluaran, dan salin rekap.",
    tanggal: "2026-10-30",
    tautan: "infak-siswa/",
    status: "aktif"
  },
  {
    nama: "Sahabat Kepsek",
    kategori: "AI Tool",
    jenis: "AI Tool",
    deskripsi: "Asisten tanya jawab kepala sekolah SMP/MTs: regulasi, BOS/BOSP, dokumen sekolah, dan surat dinas.",
    tanggal: "2026-10-21",
    tautan: "sahabat-kepsek/",
    status: "aktif"
  },
  {
    nama: "Asisten Kepala Sekolah",
    kategori: "AI Tool",
    jenis: "AI Tool",
    deskripsi: "Chatbot dan prompt siap pakai untuk tugas manajerial, kewirausahaan, dan supervisi kepala sekolah.",
    tanggal: "2026-10-21",
    tautan: "asisten-kepala-sekolah/",
    status: "aktif"
  },
  {
    nama: "Asisten MKKS SMP",
    kategori: "Organisasi",
    jenis: "AI Tool",
    deskripsi: "Asisten untuk kepala sekolah anggota MKKS: regulasi, juknis BOS/BOSP, dokumen sekolah, dan draf surat.",
    tanggal: "2026-10-10",
    tautan: "asisten-mkks/",
    status: "aktif"
  },
  {
    nama: "ATUR PRIKSA",
    kategori: "Sekolah",
    jenis: "Apps Script",
    deskripsi: "Layanan izin siswa: orang tua atau siswa melaporkan siswa yang tidak masuk atau tidak ikut kegiatan sekolah. Kode tersimpan di repo privat kode-apps-script.",
    tanggal: "2026-11-14",
    status: "kode"
  },
  {
    nama: "JAGA KELAS",
    kategori: "Sekolah",
    jenis: "Apps Script",
    deskripsi: "Lapor kelas kosong oleh ketua kelas dengan dasbor guru piket (bit.ly/jaga_kelas). Kode tersimpan di repo privat kode-apps-script.",
    tanggal: "2026-11-14",
    status: "kode"
  },
  {
    nama: "Belajar Mengaji untuk Pemula",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Belajar membaca Al-Qur'an bertahap seperti iqra: huruf hijaiyah, huruf bersambung, harakat, tanwin, sukun, mad, tasydid, alif lam, surat pendek dengan rekaman qari (Alafasy), dan kuis.",
    tanggal: "2026-11-17",
    tautan: "belajar-ngaji/",
    status: "aktif"
  },
  {
    nama: "E-Course Belajar HTML dari Nol",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Kursus HTML 12 bab untuk guru dan siswa: penjelasan singkat, editor kode dengan pratinjau langsung, tugas dinilai otomatis, contekan tag, dan sertifikat penyelesaian yang bisa dicetak.",
    tanggal: "2026-11-17",
    tautan: "belajar-html/",
    status: "aktif"
  },
  {
    nama: "Meja Host Podcast",
    kategori: "Organisasi",
    jenis: "HTML",
    deskripsi: "Pemandu host podcast PGRI DIY untuk satu tema dengan 2 atau 3 narasumber: rundown otomatis, naskah host, bank pertanyaan, dan Mode Siaran dengan timer serta pencatat waktu bicara. Tombol Buatkan 3 pertanyaan menambah pertanyaan otomatis (bank pola atau AI Gemini). Dilengkapi landing page.",
    tanggal: "2026-11-16",
    tautan: "meja-host-podcast/",
    status: "aktif"
  },
  {
    nama: "BOS Analitik AI",
    kategori: "AI Tool",
    jenis: "AI Tool",
    deskripsi: "Analisis dana BOS dari PDF DPA/DPPA SIPD atau Excel BKU/RKAS ARKAS: dashboard sumber dana dan jenis belanja, cek batas Juknis BOSP 2026, temuan otomatis, laporan dan tanya jawab AI (isi API key Gemini di Pengaturan).",
    tanggal: "2026-11-11",
    tautan: "bos-analitik-ai/",
    status: "aktif"
  },
  {
    nama: "PAMIT",
    kategori: "Sekolah",
    jenis: "Apps Script",
    deskripsi: "Pengajuan dan Monitoring Izin Terpadu untuk guru dan karyawan: lapor izin lewat HP, laporan otomatis ke Kepala Sekolah dan Kurikulum (email/Telegram), daftar izin hari ini, dan rekap bulanan.",
    tanggal: "2026-11-10",
    tautan: "https://thomasmumet-cell.github.io/pamit/",
    status: "aktif"
  },
  {
    nama: "Toko Bunga Melati",
    kategori: "Latihan",
    jenis: "HTML",
    deskripsi: "Halaman toko bunga dengan daftar harga dan keranjang belanja. Latihan pertama GitHub.",
    tanggal: "2026-11-10",
    tautan: "https://thomasmumet-cell.github.io/tokobunga/",
    status: "aktif"
  },
  {
    nama: "RKJM Pintar & RKT Pintar",
    kategori: "AI Tool",
    jenis: "AI Tool",
    deskripsi: "Penyusun Rencana Kerja Jangka Menengah dan Tahunan sekolah, dapat mengimpor Rapor Pendidikan.",
    status: "segera"
  },
  {
    nama: "Simulasi TKA",
    kategori: "Pembelajaran",
    jenis: "Apps Script",
    deskripsi: "Simulasi Tes Kemampuan Akademik berbasis komputer, dengan menu admin untuk input soal oleh guru.",
    status: "segera"
  },
  {
    nama: "SIMPATI",
    kategori: "Sekolah",
    jenis: "Apps Script",
    deskripsi: "Sistem Informasi Monitoring Presensi dan Tata Tertib untuk guru piket.",
    status: "segera"
  },
  {
    nama: "Pengumuman Kelulusan",
    kategori: "Sekolah",
    jenis: "Apps Script",
    deskripsi: "Pengumuman kelulusan siswa secara daring dengan data dari Google Sheets.",
    status: "segera"
  },
  {
    nama: "Chatbot Guru BK",
    kategori: "AI Tool",
    jenis: "AI Tool",
    deskripsi: "Asisten penyusunan Program Bimbingan dan Konseling untuk semua jenjang.",
    status: "segera"
  },
  {
    nama: "Chef Ramadhan Indonesia",
    kategori: "AI Tool",
    jenis: "AI Tool",
    deskripsi: "Resep, menu sahur, berbuka, takjil, menu 30 hari, daftar belanja, dan anggaran.",
    status: "segera"
  },
  {
    nama: "Aplikasi KBM Slash Command",
    kategori: "Pembelajaran",
    jenis: "AI Tool",
    deskripsi: "20 perintah garis miring (/diagram, /quiz, /RPP, dan lain-lain) pendukung kegiatan belajar mengajar.",
    status: "segera"
  },
  {
    nama: "Laporan Vokasional ABK",
    kategori: "ABK & Inklusi",
    jenis: "HTML",
    deskripsi: "Pelaporan penilaian keterampilan vokasional ABK (memasak, cuci motor, dan lainnya) dari PPI dan rubrik.",
    status: "segera"
  },
  {
    nama: "Gamifikasi IPA Kelas 7",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Permainan klasifikasi makhluk hidup yang ramah bagi siswa dengan kesulitan belajar.",
    status: "segera"
  },
  {
    nama: "Kalender Agenda MKKS",
    kategori: "Organisasi",
    jenis: "HTML",
    deskripsi: "Kalender agenda interaktif untuk web MKKS SMP/MTs Kota Yogyakarta, terhubung Google Sheets.",
    status: "segera"
  },
  {
    nama: "Jurnal Baca Digital",
    kategori: "Pembelajaran",
    jenis: "HTML",
    deskripsi: "Jurnal baca siswa untuk program literasi, disematkan di Google Sites.",
    status: "segera"
  }
];
