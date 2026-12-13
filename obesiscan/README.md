# ObesiScan - Klasifikasi Tingkat Obesitas (Decision Tree)

Website statis untuk memprediksi tingkat obesitas dari kebiasaan makan dan aktivitas fisik.
Model Decision Tree (scikit-learn) diekspor ke JSON lalu dijalankan di browser, tanpa server.

## Struktur folder
```
obesiscan/
├── index.html                  # halaman utama
├── static/style.css            # tampilan
├── static/app.js               # logika formulir, prediksi, BMI, riwayat
├── model/model.js              # model yang dipakai website
├── model/model_decision_tree.json   # salinan model (JSON murni)
└── klasifikasi-obesitas-decision-tree.ipynb   # notebook pelatihan
```

## Menjalankan di komputer
Klik dua kali `index.html`, atau jalankan server lokal:
```
python -m http.server 8000
```
lalu buka http://localhost:8000

## Membuat link sendiri
**Cara tercepat (Netlify Drop):** buka https://app.netlify.com/drop, seret seluruh folder `obesiscan` ke halaman itu. Link langsung jadi (bisa diganti namanya di pengaturan situs).

**GitHub Pages (gratis):**
1. Buat akun di github.com, klik **New repository**, beri nama `obesiscan`, pilih **Public**.
2. Klik **uploading an existing file**, seret semua isi folder `obesiscan` (index.html, folder static, folder model), lalu **Commit changes**.
3. Buka **Settings > Pages**. Pada *Branch* pilih `main` dan folder `/ (root)`, klik **Save**.
4. Tunggu 1-2 menit. Link Anda: `https://USERNAME.github.io/obesiscan/`

## Mengganti link Kaggle
Buka `static/app.js`, cari baris `const KAGGLE_URL=...`, lalu isi dengan link notebook Anda.
