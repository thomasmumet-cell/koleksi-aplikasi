# Notulen Suara: Panduan Memasang dan Membuat APK

## Cara 1: Pasang langsung tanpa APK (paling cepat)
1. Unggah semua file di folder ini ke hosting HTTPS (GitHub Pages, Netlify, atau web sekolah smpn10yk.sch.id).
2. Buka alamat itu di Chrome Android.
3. Menu ⋮ → **Instal aplikasi** / **Tambahkan ke layar utama**.
4. Aplikasi muncul seperti aplikasi biasa dan tetap bisa dibuka saat sinyal lemah.

## Cara 2: Jadikan file APK (PWABuilder, tanpa Android Studio)
1. Pastikan Cara 1 berjalan (alamat HTTPS aktif).
2. Buka https://www.pwabuilder.com, tempel alamat aplikasi, ketuk **Start**.
3. Pilih **Package for stores → Android → Generate Package**.
4. Unduh zip hasilnya. Di dalamnya ada file `.apk` (untuk dipasang langsung) dan `.aab` (untuk Play Store).
5. Kirim `.apk` ke HP lalu pasang (izinkan "pasang dari sumber tidak dikenal").

Gunakan jalur PWABuilder (TWA), jangan dibungkus WebView biasa. Pengenalan suara dan perekaman mikrofon hanya andal di Chrome/TWA.

## Cara pakai
- **Teks langsung**: ketuk 🎙️, bicara, teks muncul saat itu juga. Gratis.
- **Rekam audio + AI**: cocok untuk rapat panjang. Isi kunci Gemini di tab ⚙️ Atur (gratis di aistudio.google.com).
- **Unggah audio**: ambil rekaman rapat atau voice note yang sudah ada, lalu ketuk Buat Notulen.
- Hasil bisa diunduh sebagai Word, dicetak/PDF, atau dibagikan ke WhatsApp.

## Catatan
- Rekaman audio dibatasi sekitar 19 MB per proses (sekitar 80 menit pada 32 kbps). Untuk rapat lebih panjang, bagi menjadi beberapa rekaman.
- Data dan kunci tersimpan hanya di perangkat.
- Layar dijaga tetap menyala selama merekam. Jangan pindah ke aplikasi lain agar rekaman tidak terhenti.
