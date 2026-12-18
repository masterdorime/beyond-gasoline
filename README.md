# BEYOND GASOLINE

Presentasi web interaktif pembuka untuk materi elektrokimia:

**Memahami Elektrokimia di Balik Teknologi Mobil Bertenaga Hidrogen**

Tiga belas slide sinematik: pembuka perlombaan EV global, identitas tim penyusun di slide 2, strategi Multi-Pathway Toyota, sains PEM fuel cell, lalu delapan slide deep-dive elektrokimia — redoks, sel elektrokimia, baterai Li-ion, elektrolisis, efisiensi rantai energi, empat tembok elektrokimia, use case, dan vonis penutup.

## Akses publik

Presentasi dapat dibuka siapa saja di:

**https://masterdorime.github.io/beyond-gasoline/**

Unduh versi PDF (13 halaman, 16:9) di:

**https://masterdorime.github.io/beyond-gasoline/beyond-gasoline-slides.pdf** — atau klik tombol `PDF` di top bar presentasi. File lokalnya ada di `public/beyond-gasoline-slides.pdf`.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://127.0.0.1:5173/`.

Build produksi:

```bash
npm run build
npm run preview
```

Ekspor ulang PDF slide (setelah `npm run build`, lalu build sekali lagi agar PDF ikut ter-deploy):

```bash
npm run export:pdf
npm run build
```

Skrip ekspor memakai `playwright-core` (Edge/Chrome yang terpasang) dan `pdf-lib`; hasilnya ditulis ke `public/beyond-gasoline-slides.pdf`.

## Kontrol presentasi

| Aksi | Kontrol |
|---|---|
| Slide berikutnya | `→`, `↓`, `PageDown`, `Space` |
| Slide sebelumnya | `←`, `↑`, `PageUp`, `Shift + Space` |
| Slide pertama / terakhir | `Home` / `End` |
| Ikhtisar slide | `O` |
| Narasi presenter | `N` |
| Galeri mobil asli | Klik `GALERI MOBIL` di top bar atau `C` |
| Unduh PDF | Klik `PDF` di top bar |
| Putar ulang slide | `R` |
| Layar penuh | `F` |
| Tutup panel / dialog | `Esc` |

Navigasi juga tersedia lewat tombol progres di bawah, tombol panah di tepi layar, dan tombol kontrol.

## Skrip presentasi

Skrip lengkap untuk 13 slide tersedia di [`skrip-presentasi.md`](skrip-presentasi.md) — mencakup durasi panduan tiap slide, arahan panggung, pembagian opsional untuk 5 pembicara, dan catatan Q&A. Saat presentasi, tekan `N` untuk membuka panel **Narasi Presenter**: panel menampilkan **Skrip Presentasi** lengkap, narasi singkat, catatan ilmiah, dan sumber untuk slide yang sedang aktif.

## Fitur

- **Tiga belas slide**:
  1. `THE WORLD IS GOING ELECTRIC.` — perlombaan EV global
  2. `TIM PENYUSUN.` — lima anggota kelompok dan NIM
  3. `BUT TOYOTA CHOSE ANOTHER PATH.` — strategi Multi-Pathway & cutaway Toyota Mirai
  4. `WHY HYDROGEN?` — hidrogen sebagai pembawa energi
  5. `BAGAIMANA REAKSI KIMIA DAPAT MENGHASILKAN LISTRIK?` — diagram interaktif PEM fuel cell
  6. `REDOKS: ELEKTRON BERPINDAH.` — simulasi transfer elektron Zn/Cu²⁺
  7. `SATU PRINSIP, DUA ARAH.` — toggle sel galvani/fuel cell vs sel elektrolisis
  8. `BATERAI: ENERGI YANG DISIMPAN.` — baterai Li-ion 3D + toggle charge/discharge
  9. `HIDROGEN BUTUH LISTRIK.` — simulasi tegangan & efisiensi elektrolisis
  10. `SETIAP KONVERSI MEMOTONG ENERGI.` — rantai efisiensi FCEV vs BEV
  11. `EMPAT TEMBOK ELEKTROKIMIA.` — Pt, membran & air, daya tahan, penyimpanan H₂
  12. `KAPAN HIDROGEN MASUK AKAL?` — pemilih use case: mobil kota, bus/armada, truk jarak jauh
  13. `HIDROGEN BUKAN PENGGANTI BATERAI. IA PELENGKAP.` — vonis & closing
- **Adegan 3D Three.js / React Three Fiber**:
  - Slide 1 — mobil listrik prosedural, stasiun pengisian daya, bayangan pabrik, modul sel baterai, dan lantai reflektif.
  - Slide 3 — Toyota Mirai bergaya sedan premium, transisi cutaway ke tiga tangki H₂, jalur hidrogen, dan fuel cell stack.
  - Slide 4 — molekul H₂/O₂/H₂O, reaksi di fuel cell, aliran elektron ke motor listrik, lalu air dan panas.
  - Slide 5 — diagram interaktif potongan melintang PEM fuel cell: anoda, membran, katoda, rangkaian eksternal, proton, elektron, dan air.
  - Slide 8 — baterai Li-ion: lapisan grafit dan oksida logam, ion Li⁺ yang bergerak, elektron di rangkaian luar, serta toggle discharge/charge.
- **Interaksi ilmiah**:
  - Slide 5 — tombol 8 langkah, jeda/putar, klik persamaan atau label 3D untuk menyorot bagian, dan kartu penutup `INILAH ELEKTROKIMIA.`
  - Slide 6 — simulasi transfer elektron Zn → Cu²⁺ yang bisa diulang.
  - Slide 7 — toggle sel galvani vs sel elektrolisis; tanda elektroda dan arah konversi energi berubah, invariant redoks tetap.
  - Slide 8 — toggle discharge/charge yang membalik arah Li⁺ dan elektron.
  - Slide 9 — slider tegangan elektrolisis 1,23–2,2 V dengan readout efisiensi voltase.
  - Slide 10 — toggle jalur hidrogen vs baterai dengan chart rantai konversi.
  - Slide 12 — pemilih use case dengan rekomendasi, alasan, dan catatan.
- **Skrip presentasi + PDF**: skrip tiap slide di panel Narasi (`N`) dan `skrip-presentasi.md`; ekspor PDF 13 halaman 16:9 lewat tombol `PDF` di top bar atau `npm run export:pdf` (menjalankan build produksi lebih dulu, mengambil tiap slide dengan Playwright, lalu menggabungkannya dengan `pdf-lib`).
- **Galeri mobil asli — bisa dibuka dari slide mana pun**: tombol `GALERI MOBIL` di top bar (atau tombol `C`) membuka overlay berisi 12 kendaraan produksi nyata — 7 BEV, 2 HEV, 1 PHEV, dan 2 FCEV — dengan filter kategori. Foto asli (bukan render 3D) berasal dari Wikimedia Commons, disimpan lokal di `public/cars/`, dan tiap kartu mencantumkan fotografer, lisensi, serta tautan sumber. Galeri hanya muncul saat diklik; `Esc`, `C`, atau klik latar menutupnya tanpa mengubah slide.
- **GSAP** untuk koreografi entrance dan transisi wipe antar-slide.
- **Mode presentasi**: bingkai 16:9 terkunci, layar penuh, tanpa scroll halaman, indikator progres, tombol sebelumnya/berikutnya.
- **Ikhtisar 13 slide** (grid 7 kolom × 2 baris) dan **panel narasi presenter** dengan skrip presentasi lengkap, narasi singkat, catatan ilmiah, dan sumber per slide.
- **Reduced motion**: `prefers-reduced-motion: reduce` melewati transisi/animasi, menampilkan keadaan final, dan menonaktifkan auto-play slide 5.
- **Fallback WebGL**: jika WebGL tidak tersedia atau context hilang, konten DOM tetap lengkap dan setiap scene menampilkan ringkasan visual statis.
- **Low-power / presentasi offline**: font di-bundle lewat `@fontsource` dan seluruh foto galeri mobil disimpan lokal di `public/cars/`; tidak ada permintaan aset ke server luar saat presentasi.

## Akurasi ilmiah

- Fuel cell adalah sel elektrokimia; oksidasi terjadi di anoda dan reduksi di katoda.
- Pada PEMFC: anoda (−) mengoksidasi H₂ (`H₂ → 2H⁺ + 2e⁻`); katoda (+) mereduksi O₂ (`½O₂ + 2H⁺ + 2e⁻ → H₂O`); reaksi keseluruhan `H₂ + ½O₂ → H₂O`.
- Proton melewati membran penukar proton (PEM); elektron mengalir melalui rangkaian listrik eksternal dari anoda ke katoda.
- Slide 4 menegaskan hidrogen sebagai **pembawa energi**: produksi, kompresi, dan distribusinya membutuhkan energi.
- Toyota tidak digambarkan menolak EV: slide 3 menjelaskan HEV, PHEV, BEV, dan FCEV sebagai strategi Multi-Pathway.
- Animasi 3D slide 5 memakai stoikiometri `2 H₂ + O₂ → 2 H₂O` agar jumlah atom setara; persamaan di layar adalah bentuk per 1 mol H₂.

### Sumber utama

- Toyota Motor Corporation — [Multi-Pathway Approach / Toyota Times](https://toyotatimes.jp/en/toyota_news/financial_results_2025/006_1.html), [Climate Public Policies 2024](https://global.toyota/pages/global_toyota/sustainability/esg/environmental/climate_public_policies_2024_en.pdf), [Toyota Mirai](https://pressroom.toyota.com/vehicle/2024-toyota-mirai/)
- U.S. Department of Energy — [How a Fuel Cell Works](https://www.energy.gov/sites/default/files/2022-10/Chapter_15-Hydrogen.pdf), [Hydrogen Storage](https://www.energy.gov/cmei/fuels/hydrogen-storage)
- U.S. DOE — [Technical Targets for PEM Electrolysis](https://www.energy.gov/cmei/fuels/technical-targets-proton-exchange-membrane-electrolysis)
- IEA — *Prospects for Hydrogen and Fuel Cells*
- Chisholm et al. — *Hydrogen From Water Electrolysis* (2016)

## Susunan proyek

```text
beyond-gasoline/
├─ index.html
├─ package.json
├─ skrip-presentasi.md            # skrip lengkap 13 slide untuk pembicara
├─ vite.config.js
├─ scripts/
│  └─ export-pdf.mjs              # ekspor 13 slide ke PDF (Playwright + pdf-lib)
├─ public/
│  ├─ beyond-gasoline-slides.pdf  # PDF final 13 halaman (16:9)
│  └─ cars/                       # 12 foto mobil asli (Wikimedia Commons)
└─ src/
   ├─ main.jsx
   ├─ App.jsx                     # shell presentasi, navigasi, transisi, dialog
   ├─ styles.css                  # sistem visual 16:9 berbasis container query
   ├─ data/slides.js              # narasi, catatan, sumber (13 slide)
   ├─ data/scripts.js             # skrip presentasi lengkap per slide
   ├─ data/cars.js                # data 12 mobil asli + atribusi foto
   ├─ hooks/usePrefersReducedMotion.js
   └─ components/
      ├─ Chrome.jsx               # top bar, progress, kontrol, PDF + galeri
      ├─ Overview.jsx             # ikhtisar 13 slide
      ├─ CarGallery.jsx           # galeri foto mobil asli + filter BEV/HEV/PHEV/FCEV
      ├─ NotesDrawer.jsx          # narasi + skrip presenter
      ├─ slides/Slide01..12.jsx   # konten + timeline GSAP per slide
      ├─ slides/SlideTeam.jsx     # slide 02 — tim penyusun (nama + NIM)
      └─ scenes/
         ├─ SceneCanvas.jsx       # WebGL guard, error boundary, overlay label
         ├─ ConceptCar.jsx        # model mobil prosedural + cutaway FCEV
         ├─ StudioEnvironment.jsx # environment map prosedural (Lightformer)
         ├─ Slide1Scene.jsx
         ├─ Slide2Scene.jsx
         ├─ Slide3Scene.jsx
         ├─ Slide4Scene.jsx
         ├─ Slide7Scene.jsx       # baterai Li-ion 3D
         └─ labelUtils.js         # proyeksi label 3D → DOM
```

## Aset & provenance

- Model mobil 3D, stasiun pengisian daya, pabrik, baterai, tangki hidrogen, fuel cell stack, molekul, dan diagram dibuat secara prosedural dengan Three.js di dalam kode ini.
- Foto mobil asli di galeri berasal dari Wikimedia Commons, disimpan lokal di `public/cars/`, dan dipakai dengan atribusi serta tautan lisensi di setiap kartu. Daftar lengkap fotografer, lisensi, dan sumber ada di `src/data/cars.js`:
  - Alexander Migl (CC BY-SA 4.0): Toyota bZ4X, BYD Atto 3, Nissan Leaf, Toyota Mirai, Hyundai Nexo
  - c M 93 (CC BY-SA 3.0 DE): Hyundai Ioniq 5, Toyota Prius, Toyota Innova Zenix Hybrid
  - Chanokchon, LuvsMG481, Mr.choppers (CC BY-SA 4.0): Wuling Air EV, Volkswagen ID.4, Toyota RAV4 Prime
  - Alexander-93 (CC BY-SA 4.0): Tesla Model 3
- Tidak ada logo Toyota yang direproduksi; nama `TOYOTA MIRAI` hanya muncul sebagai teks editorial.
- Ikon antarmuka: [Lucide](https://lucide.dev/).
- Font: Barlow Condensed, Instrument Sans, JetBrains Mono melalui `@fontsource`.
- Stack: React 19, Vite, Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP; ekspor PDF memakai `playwright-core` + `pdf-lib`.

## Batasan

- Model kendaraan bersifat prosedural dan artistik, bukan reproduksi CAD Toyota Mirai.
- Cakupan saat ini adalah pembuka dan deep-dive elektrokimia; topik lanjutan seperti manajemen baterai (BMS), produksi hidrogen skala industri, analisis biaya total kepemilikan, dan kebijakan energi belum dibahas mendalam.
- Auto-play slide 5 berjalan dengan timer tetap; gunakan tombol `Jeda` atau klik langkah untuk berhenti dan memeriksa diagram.
- Angka efisiensi pada slide 10 adalah ilustrasi rantai, bukan nilai universal; detail asumsi ada di catatan presenter dan sumber.
- PDF berisi tampilan statis default tiap slide (16:9, 13 halaman); elemen interaktif seperti toggle, slider, dan galeri mobil hanya berfungsi di versi web.
- Tombol layar penuh bergantung pada izin browser; presentasi tetap berfungsi tanpa mode layar penuh.
