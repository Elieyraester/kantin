# Kantin KVKS - PWA + projek Android

Versi ini mengekalkan projek Android daripada `kantin(1).zip` dan melengkapkan laman web dengan ciri PWA daripada `kantin.zip`.

## Ciri PWA
- Manifest dengan nama aplikasi, paparan standalone, warna tema dan ikon 192/512.
- Service Worker untuk cache fail utama dan akses offline selepas aplikasi dibuka sekurang-kurangnya sekali.
- Menu 6 item termasuk Spaghetti.
- Ikon logo asal `logo.jpg` dikekalkan.

## Cara uji PWA
1. Letakkan folder `kantin` pada hosting yang menggunakan HTTPS (contohnya GitHub Pages) atau jalankan melalui localhost.
2. Buka `index.html` melalui hosting/localhost — jangan buka terus sebagai `file://` kerana PWA dan Service Worker memerlukan origin yang sesuai.
3. Chrome/Edge: pilih menu Install app / Add to Home screen.
4. Uji dengan buka aplikasi sekali, kemudian cuba akses ketika offline.

## Nota APK
Folder Android Studio masih disertakan daripada projek asal `kantin(1).zip`. Ia belum dikonfigurasi untuk memaparkan laman PWA di dalam aplikasi Android dan APK belum dibina. Untuk APK PWA sebenar, laman perlu dihoskan melalui HTTPS dan dibungkus menggunakan Trusted Web Activity (Bubblewrap) atau WebView.
