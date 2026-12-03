# Rancangan: Halaman Login Sederhana

## Tujuan
Menambahkan layar login sederhana untuk situs Pesona Merbabu. Form ini hanya antarmuka; proyek saat ini merupakan situs statis dan tidak memiliki backend autentikasi.

## Cakupan
- Tombol Login di navigasi membuka layar login penuh.
- Tampilkan input email dan kata sandi, tombol masuk, serta tautan kembali ke beranda.
- Pertahankan palet hijau-emas dan tampilan responsif situs.
- Validasi dasar browser pada input wajib dan format email.
- Tidak mengirim atau menyimpan kredensial, dan tidak menampilkan keberhasilan login palsu. Submit menjelaskan bahwa autentikasi belum terhubung.

## Pendekatan
- **Layar login penuh (dipilih):** memberi pengalaman seperti halaman login tanpa menambahkan pustaka routing; cocok dengan permintaan pengguna.
- **Bagian pada halaman utama:** paling sederhana secara teknis, tetapi form bercampur dengan konten wisata dan tidak terasa sebagai halaman tersendiri.

## Batasan dan keputusan implementasi
Gunakan pola React/CSS yang sudah ada dan navigasi sederhana yang kompatibel dengan aplikasi Vite saat ini. Tidak menambahkan dependency, akun demo, atau backend.

## Belum ditentukan
Detail visual kecil dan implementasi navigasi diserahkan kepada builder selama tetap mengikuti keputusan dan batasan di atas.
