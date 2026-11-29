# TikTok Video Maker (Remotion + Vite)

Website untuk membuat dan mem-preview video vertikal gaya TikTok (1080×1920, 30 fps) langsung di browser memakai `@remotion/player`. Isi video (hook, caption kata-per-kata, warna, akun) bisa diedit lewat form.

## Jalankan di komputer

Butuh Node.js 18 atau lebih baru.

```bash
npm install
npm run dev        # website di http://localhost:5173
npm run studio     # (opsional) Remotion Studio untuk edit timeline
npm run render     # render ke out/tiktok.mp4 (entry: entry.ts)
```

Semua paket `remotion` harus satu versi yang sama. Kalau muncul peringatan versi tidak cocok, jalankan `npx remotion upgrade`.

## Deploy ke GitHub dan Vercel

1. Buat repository kosong di GitHub, lalu dari folder project:

   ```bash
   git init
   git add .
   git commit -m "TikTok video maker"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```

2. Buka vercel.com, klik **Add New → Project**, pilih repository tadi.
3. Vercel otomatis mengenali Vite. Pengaturan yang dipakai: Build Command `npm run build`, Output Directory `dist`. Klik **Deploy**.

Setiap `git push` berikutnya akan otomatis men-deploy ulang.

## Catatan penting

- **Website hanya untuk preview.** Vercel tidak cocok untuk merender MP4 di server. Untuk file MP4, tombol "Salin perintah render" menghasilkan perintah yang dijalankan di komputer Anda. Kalau mau render langsung dari website, perlu Remotion Lambda (AWS) atau layanan render lain.
- **Lisensi Remotion**: gratis untuk individu dan perusahaan kecil, tetapi perusahaan berukuran tertentu wajib membeli lisensi. Cek remotion.dev/license sebelum dipakai komersial.

## Struktur (semua file ada di root repo)

- `TikTokVideo.tsx` komposisi video (hook, caption, outro, progress bar)
- `Root.tsx` dan `entry.ts` entry untuk Remotion Studio dan render
- `main.tsx`, `App.tsx`, `styles.css`, `index.html` website (form + player)

## Kustomisasi

- Kecepatan caption: ubah `WORD_FRAMES` di `TikTokVideo.tsx` (makin kecil makin cepat).
- Musik: taruh file di folder `public/` (misalnya `public/music.mp3`), lalu aktifkan komentar `<Audio>` di bagian bawah `TikTokVideo.tsx`.
- Template baru: tambahkan objek di array `presets` pada `App.tsx`.
