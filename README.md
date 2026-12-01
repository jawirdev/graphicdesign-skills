# graphicdesign-skills

Skills untuk membantu AI membuat gambar dan desain grafis dengan konsep yang punya alasan, keputusan visual yang sesuai brief, serta hasil yang diperiksa sebelum diserahkan.

Versi v0.3: **Graphicdesign Art Direction**, untuk desainer yang membutuhkan ide segar, eksplorasi visual, atau perbaikan hasil generatif yang terasa generik dan kaku. Pembaruan ini menambahkan pengerucutan brief melalui pilihan referensi dan feedback, serta dasar profesional dan penelitian dengan batas penerapan yang jelas.

## Cara kerja

1. Baca brief dan elemen yang diberikan; tanyakan hanya informasi yang mengubah arah.
2. Untuk brief terbuka, sajikan beberapa arah di chat dan opsi **“Tidak ada yang cocok.”** Tampilkan referensi visual yang benar-benar tersedia; beri label jika hanya deskripsi.
3. Catat bagian yang disukai dan ditolak; perbaiki pilihan sampai arah cukup jelas. Penolakan tidak dianggap persetujuan.
4. Cari pengetahuan atau referensi tambahan sesuai kebutuhan. Koleksi contoh adalah pelengkap, bukan batas gaya.
5. Setelah arah dipilih atau didelegasikan, rangkum brief dan buat desain tanpa meminta konfirmasi berulang.
6. Audit hasil nyata terhadap brief dan kualitas visual; revisi cacat serta buka ulang arah jika masalahnya konsep.
7. Serahkan hasil dengan status audit yang jujur.

Brief yang sudah rinci atau instruksi “pilihkan, langsung buat” dapat langsung dikerjakan. Skill tidak memaksakan proses pemilihan kepada pengguna yang sudah menentukan arah.

“Terasa manusia” berarti keputusan yang spesifik, koheren, peka terhadap konteks, dan punya sudut pandang. Tekstur atau ketidaksempurnaan bukan syarat wajib. Desain bersih dan simetris tetap bisa tepat.

## Pakai di agent atau model lain

Baca [instruksi inti](skills/graphicdesign-art-direction/SKILL.md) beserta referensi yang dirujuk. Untuk platform yang mendukung skill berbasis folder, salin seluruh folder `skills/graphicdesign-art-direction` ke lokasi skill yang ditentukan platform itu. Untuk chat biasa, lampirkan instruksi inti dan referensi yang dibutuhkan, lalu berikan brief. Tautan GitHub tidak otomatis dibaca oleh model.

Instruksi inti berbahasa Inggris untuk portabilitas; jawaban mengikuti bahasa pengguna. `agents/openai.yaml` hanya metadata opsional untuk host yang mendukungnya. Tidak ada ketergantungan wajib pada satu penyedia model.

## Batas kemampuan

- Skill membimbing proses, tidak melatih ulang model atau menjamin hasil identik di semua AI.
- Model teks dapat membuat konsep dan prompt. Audit visual memerlukan akses ke gambar hasil serta kemampuan melihat gambar.
- Tren terbaru memerlukan sumber terkini. Tanpa browsing, status tren disebut belum diverifikasi.
- Ketelitian satu piksel memerlukan resolusi asli dan alat inspeksi yang sesuai. Prompt saja tidak menjaminnya.
- Sebagian alat langsung menampilkan gambar saat selesai; audit setelah render tidak menjamin gambar belum pernah terlihat pengguna.
- Versi awal belum membuktikan peningkatan kualitas gambar melalui benchmark; uji hasil visual dan penilaian desainer masih diperlukan.

## Isi

| Bagian | Fungsi |
| --- | --- |
| [SKILL.md](skills/graphicdesign-art-direction/SKILL.md) | Alur kerja utama |
| [Prinsip desain](skills/graphicdesign-art-direction/references/design-craft.md) | Keputusan dan eksekusi visual |
| [Riset tren](skills/graphicdesign-art-direction/references/trend-research.md) | Kesegaran dan adaptasi referensi |
| [Audit](skills/graphicdesign-art-direction/references/visual-audit.md) | Pemeriksaan artefak dan revisi |
| [Format kerja](skills/graphicdesign-art-direction/references/work-records.md) | Brief, arahan render, dan catatan audit |
| [Dialog brief](skills/graphicdesign-art-direction/references/briefing-dialogue.md) | Pilihan di chat, penolakan, preferensi, dan kesiapan generate |
| [Belajar dari referensi](skills/graphicdesign-art-direction/references/reference-learning.md) | Membaca ide, layout, lettering, garis, dan material tanpa menyalin |
| [Dasar profesional](skills/graphicdesign-art-direction/references/professional-foundations.md) | Komunikasi, persepsi, tipografi, warna, dan produksi |
| [Basis bukti](skills/graphicdesign-art-direction/references/evidence-base.md) | Sembilan sumber terpilih beserta akses, temuan, penerapan, dan batasnya |
| [Riset dan pengetahuan](skills/graphicdesign-art-direction/references/knowledge-research.md) | Memilih modul, memeriksa sumber, dan menyintesis pengetahuan sesuai brief |
| [Studi SampleLearn 01](studies/samplelearn-01.md) | Pengamatan 87 gambar, pembacaan individual 16 contoh, dan pelajaran untuk skill |
| [Evaluasi](evals/cases.md) | Kasus uji dan protokol pembandingan |

Studi SampleLearn mengajarkan hubungan antarbagian, bukan satu gaya wajib: komposisi menyesuaikan aset; lettering bisa menjadi gambar; setiap jenis garis punya fungsi; kepadatan perlu jenjang; keputusan ekspresif tidak otomatis dibetulkan menjadi seragam. Bukti visual dipisahkan dari dugaan niat dan proses pembuat. Gambar sumber tidak disalin ke repository publik. Studi ini bukan benchmark kualitas generasi gambar atau bukti tren terkini.

Pengembangan berikutnya mengikuti bukti penggunaan nyata: perbaiki aturan ketika ditemukan kegagalan, simpan prinsip yang berguna, dan perbarui referensi tren secara terpisah.

Pengetahuan disusun modular dan dipanggil sesuai tugas. Pedoman Design Council, W3C, IBM, dan Adobe dipisahkan dari kajian persepsi serta penelitian kreativitas manusia–AI. Sumber yang baru terbaca abstrak atau cuplikannya ditandai. Ini fondasi yang dapat diperluas, bukan klaim telah menguasai semua desain grafis atau melatih ulang model.
