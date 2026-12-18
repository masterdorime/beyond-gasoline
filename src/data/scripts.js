export const PRESENTER_SCRIPTS = {
  'electric-race': [
    'Selamat datang di Beyond Gasoline. Mari kita mulai dengan gambaran besarnya. Industri otomotif dunia sedang mengalami perubahan besar: dari mesin pembakaran menuju kendaraan listrik. Perusahaan-perusahaan berlomba membangun pabrik baterai, jaringan pengisian daya, dan platform mobil listrik baru.',
    'Bagi banyak orang, masa depan transportasi terlihat seperti satu jalur: baterai. Tetapi ada satu perusahaan besar yang mengambil pendekatan berbeda. Toyota tidak hanya bertaruh pada satu teknologi. Ia mengembangkan beberapa jalur elektrifikasi sekaligus. Pertanyaannya: mengapa? Dan apa hubungannya dengan elektrokimia? Mari kita telusuri.',
  ],
  'multi-pathway': [
    'Toyota sebenarnya juga mengembangkan mobil listrik berbasis baterai. BEV seperti bZ4X adalah bagian dari strategi mereka. Namun Toyota memilih pendekatan yang mereka sebut Multi-Pathway: mengembangkan HEV, PHEV, BEV, dan FCEV secara bersamaan.',
    'HEV adalah hibrida yang motor listriknya membantu mesin. PHEV bisa diisi dari luar. BEV sepenuhnya mengandalkan baterai. FCEV—kendaraan listrik berbasis sel bahan bakar hidrogen—menggunakan listrik yang dihasilkan dari hidrogen.',
    'Di sini kita melihat Toyota Mirai. Di balik bodinya ada tiga tangki hidrogen bertekanan tinggi dan fuel cell stack. Hidrogen masuk ke stack, bereaksi dengan oksigen, dan menghasilkan listrik untuk motor. Tidak ada pembakaran. Jadi, Toyota tidak menolak EV; mereka bertaruh pada beberapa elektrokimia sekaligus. Salah satunya adalah hidrogen. Mengapa hidrogen?',
  ],
  'why-hydrogen': [
    'Mengapa hidrogen? Pertama, pahami bahwa hidrogen adalah pembawa energi, bukan sumber energi primer. Hidrogen menyimpan energi kimia, tetapi untuk mendapatkannya kita perlu energi—misalnya listrik untuk elektrolisis air.',
    'Di dalam mobil, hidrogen dialirkan ke fuel cell. Di sana, hidrogen dan oksigen bereaksi menghasilkan listrik, air, dan panas. Listrik itu menggerakkan motor listrik yang memutar roda.',
    'Bandingkan dengan BEV: pada BEV, listrik disimpan di baterai lalu dipakai motor. Pada FCEV, listrik baru dibuat di fuel cell dari hidrogen. Keduanya sama-sama mobil listrik. Bedanya: BEV menyimpan listrik; FCEV mengonversinya dari hidrogen. Perhatikan bahwa produksi dan distribusi hidrogen juga membutuhkan energi. Jadi hidrogen bukan energi gratis. Ia pembawa energi.',
    'Sekarang, bagaimana reaksi kimia bisa menghasilkan listrik? Mari kita lihat ke dalam fuel cell.',
  ],
  'pem-fuel-cell': [
    'Di sini kita melihat potongan melintang PEM fuel cell—proton exchange membrane fuel cell. Mari kita jalankan reaksinya langkah demi langkah.',
    'Pertama, gas hidrogen masuk ke sisi anoda. Di anoda, hidrogen teroksidasi: H₂ terurai menjadi proton H⁺ dan elektron e⁻. Perhatikan bahwa anoda adalah elektroda negatif pada fuel cell.',
    'Kedua, proton melewati membran penukar proton menuju katoda. Membran ini selektif: ia melewatkan proton, tetapi menahan elektron.',
    'Ketiga, karena elektron tidak bisa melewati membran, mereka mengalir melalui rangkaian listrik eksternal dari anoda ke katoda. Aliran elektron inilah arus listrik.',
    'Keempat, oksigen masuk ke katoda dan terreduksi: oksigen bereaksi dengan proton dan elektron membentuk air. Reaksi keseluruhannya adalah H₂ + ½O₂ menjadi H₂O. Air dan panas keluar sebagai produk. Tidak ada pembakaran.',
    'Inilah elektrokimia: reaksi redoks yang terkendali mengubah energi kimia menjadi listrik. Diagram ini interaktif—Anda bisa mengklik langkah atau label anoda, membran, katoda, dan rangkaian untuk menyorot bagian tertentu.',
  ],
  redoks: [
    'Sekarang kita mulai dari fondasi paling dasar: reaksi redoks. Redoks adalah transfer elektron. Oksidasi adalah proses melepaskan elektron; reduksi adalah proses menangkap elektron.',
    'Di layar, kita melihat contoh klasik: logam seng, Zn, bereaksi dengan ion tembaga(II), Cu²⁺. Seng melepaskan dua elektron dan berubah menjadi Zn²⁺—ini oksidasi. Ion tembaga menangkap dua elektron dan berubah menjadi logam Cu—ini reduksi. Elektron bergerak dari seng ke tembaga melalui rangkaian luar. Kalau aliran elektron ini kita manfaatkan, kita mendapatkan arus listrik.',
    'Ingat: oksidasi terjadi di anoda, reduksi terjadi di katoda. Elektron tidak melewati elektrolit; ion-ion di elektrolit yang menjaga keseimbangan muatan. Prinsip inilah yang dipakai oleh baterai dan fuel cell.',
  ],
  'sel-elektrokimia': [
    'Prinsipnya satu, tetapi arahnya bisa dua. Sel galvani—termasuk fuel cell dan baterai saat dipakai—mengubah energi kimia menjadi listrik secara spontan. Reaksi redoks berlangsung sendiri dan menghasilkan arus listrik. Sebaliknya, sel elektrolisis menggunakan listrik dari luar untuk memaksa reaksi yang tidak spontan berlangsung. Contohnya elektrolisis air dan pengisian baterai.',
    'Perhatikan bahwa dalam kedua jenis sel, oksidasi selalu terjadi di anoda dan reduksi selalu terjadi di katoda. Elektron juga selalu mengalir dari anoda ke katoda melalui rangkaian luar. Yang berubah adalah tanda elektroda dan arah konversi energi.',
    'Pada sel galvani, anoda negatif dan katoda positif. Pada sel elektrolisis, anoda terhubung ke kutub positif sumber listrik dan katoda ke kutub negatif. Tanda boleh berubah; peran reaksi tidak.',
  ],
  'baterai-liion': [
    'Baterai lithium-ion menyimpan energi kimia di dalam elektroda. Mari kita lihat cara kerjanya. Di kiri ada elektroda negatif berbahan grafit; di kanan elektroda positif berbahan oksida logam. Di tengah ada elektrolit dan separator.',
    'Saat baterai dipakai—mode discharge—ion litium, Li⁺, keluar dari grafit dan bergerak melalui elektrolit menuju oksida logam. Elektron tidak ikut melewati elektrolit; mereka mengalir melalui rangkaian luar dari elektroda negatif ke elektroda positif. Aliran elektron inilah yang memberi energi pada motor listrik.',
    'Saat baterai diisi—mode charge—sumber listrik memaksa proses berbalik. Ion litium kembali ke grafit, dan elektron mengalir ke arah sebaliknya. Perhatikan bahwa peran anoda dan katoda mengikuti arah reaksi. Saat discharge, elektroda negatif adalah anoda dan elektroda positif adalah katoda. Saat charge, perannya berbalik. Proses penyisipan Li⁺ ke dalam lapisan host ini disebut interkalasi.',
  ],
  elektrolisis: [
    'Kalau baterai menyimpan listrik, bagaimana kita mendapatkan hidrogen? Kita harus memecah air melalui elektrolisis. Di anoda, air teroksidasi menghasilkan oksigen, proton, dan elektron. Di katoda, proton dan elektron bergabung menjadi gas hidrogen. Reaksi keseluruhannya: 2H₂O menjadi 2H₂ dan O₂.',
    'Secara termodinamika, dibutuhkan setidaknya 1,23 volt. Tetapi di sel nyata, overpotensial dan resistansi membuat tegangan operasi lebih tinggi—umumnya sekitar 1,8 sampai 2,0 volt. Coba geser slider: semakin tinggi tegangan di atas batas minimum, semakin rendah efisiensi voltasenya. Pada 1,9 volt, efisiensi voltasenya sekitar 65 persen. Efisiensi stack elektrolisis umumnya berada di kisaran 60 sampai 80 persen.',
    'Karena itu, hidrogen adalah pembawa energi: produksi, kompresi, dan distribusinya semuanya membutuhkan energi. Sumber listriknya juga menentukan warna hidrogen—abu-abu, biru, atau hijau.',
  ],
  efisiensi: [
    'Setiap konversi energi memotong energi. Mari kita mulai dari 100 unit listrik. Pada jalur hidrogen, listrik melewati elektrolisis dengan efisiensi sekitar 70 persen, menyisakan 70 unit. Kompresi dan distribusi menyisakan sekitar 63. Fuel cell mengubahnya menjadi listrik dengan efisiensi sekitar 55 persen, menyisakan 35. Motor listrik menyisakan sekitar 31 unit yang sampai ke roda. Jadi hanya sekitar sepertiga listrik awal yang berakhir sebagai gerakan.',
    'Bandingkan dengan jalur baterai: listrik melewati pengisian, baterai, dan motor—lebih sedikit konversi—sehingga sekitar 79 unit sampai ke roda. Tapi efisiensi bukan satu-satunya kriteria. Kecepatan isi ulang, jangkauan, muatan, dan infrastruktur juga penting.',
    'Angka-angka ini ilustratif; nilai aktualnya bergantung pada teknologi dan sumber listrik. Namun pesannya jelas: hidrogen membawa biaya efisiensi yang harus dibayar dengan keunggulan di tempat lain.',
  ],
  'empat-tembok': [
    'Kalau hidrogen punya biaya efisiensi, mengapa belum menjadi arus utama? Ada empat tembok. Pertama, katalis. Reaksi reduksi oksigen di katoda berlangsung lambat, sehingga membutuhkan platinum untuk mempercepatnya. Platinum mahal dan pasokannya terbatas.',
    'Kedua, manajemen air. Membran harus terhidrasi agar proton bisa lewat, tetapi air berlebih dapat membanjiri elektroda. Saat dingin, air bahkan bisa membeku. Ketiga, daya tahan. Katalis dan membran menua karena siklus beban, start-stop, dan kontaminan.',
    'Keempat, penyimpanan hidrogen. Hidrogen dapat disimpan pada 700 bar atau sebagai cairan pada suhu sekitar minus 253 derajat Celsius. Kompresi memakan energi, dan energi per liternya rendah. Ini bukan masalah pemasaran; ini batas material dan kinetika.',
  ],
  'use-case': [
    'Jadi, kapan hidrogen masuk akal? Tidak untuk semua kendaraan. Mari kita lihat tiga penggunaan. Untuk mobil kota harian, BEV hampir selalu lebih rasional: rantai energinya lebih pendek, pengisian bisa dilakukan di rumah atau kantor, dan biaya per kilometer biasanya lebih rendah.',
    'Untuk bus dan armada dengan depot terpusat, pilihannya bisa BEV atau FCEV, tergantung rute, waktu operasi, dan ketersediaan energi di depot. Sedangkan untuk truk jarak jauh, hidrogen menawarkan energi per kilogram yang tinggi dan pengisian beberapa menit—dua hal yang sulit disaingi baterai. Tetapi itu bukan jaminan menang. Harga hidrogen dan infrastruktur harus kompetitif, dan hidrogen paling masuk akal di koridor tetap dengan volume tinggi.',
    'Jadi keputusannya bergantung pada beban, rute, dan infrastruktur—bukan pada label teknologi.',
  ],
  'tim-penyusun': [
    'Sebelum kita mulai, ini adalah tim penyusun presentasi Beyond Gasoline. Kami lima anggota kelompok: Tristan Edgina Rakahdewa, Diral Mayendri Pratama, Afzal Andika Fikri, Refa Miftah Sabila, dan Dhika Dearlysyah Zai.',
    'Terima kasih atas perhatiannya. Mari kita mulai dari gambaran besar industri otomotif.',
  ],
  vonis: [
    'Jadi inilah vonisnya. Hidrogen bukan pengganti baterai. Ia pelengkap—pilihan untuk tempat baterai tidak sanggup. BEV dan FCEV sama-sama menggerakkan motor listrik dengan elektrokimia. Bedanya, BEV menyimpan listrik di baterai, sedangkan FCEV membuatnya dari hidrogen di fuel cell.',
    'Hidrogen adalah pembawa energi, dan setiap konversi memotong efisiensi, jadi ia harus menang di tempat yang tepat. Toyota memilih portofolio karena tidak ada satu solusi untuk semua transportasi.',
    'Tiga hal untuk dibawa pulang: dua elektrokimia, satu motor listrik; hidrogen adalah pembawa energi; dan tidak ada teknologi yang selalu unggul. Terima kasih. Kami membuka sesi tanya jawab.',
  ],
};
