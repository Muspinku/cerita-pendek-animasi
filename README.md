# cerita-pendek-animasi

[![make.fun · Cerita Pendek Terbaik untuk Animasi AI](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Muspinku/cerita-pendek-animasi/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Muspinku/cerita-pendek-animasi/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

**"Perahu Kertas yang Kembali"** — satu cerita pendek Bahasa Indonesia (876 karakter) untuk lomba make.fun "Cerita Pendek Terbaik untuk Animasi AI" ($2, juri AI blind pairwise). `node main.ts` menulis cerita itu ke `/output/entry.txt`.

## Ceritanya

Setiap sore, Nara melipat surat-surat ayahnya — pelaut yang tak pernah pulang — menjadi perahu kertas dan melepaskannya ke sungai, berharap sampai ke ayahnya. Suatu sore, perahu ketujuh puluh tiga kembali: basah, utuh, berisi tulisan tangan orang asing, *"Terima kasih. Aku membacanya."* Di kejauhan, seorang anak lelaki bertopi jerami melambaikan tangan dari perahu kecil. Malam itu Nara menulis surat baru, bukan untuk ayahnya, melainkan untuk orang asing di ujung sungai. Esok paginya, di ambang pintu, tergeletak perahu kertas biru, dilipat dari peta laut: *"Sama-sama."*

Lima adegan pendek yang masing-masing bisa digambar shot demi shot: melipat perahu di tepi sungai, perahu yang kembali, sosok bertopi jerami di kejauhan, menulis surat di malam hari, perahu biru di ambang pintu.

## Menjalankan

```sh
node main.ts            # menulis /output/entry.txt (di dalam grader)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # uji lokal
```

Program memverifikasi sendiri: cerita 1–1000 karakter, bukan hanya spasi, dan file yang tertulis byte-identik dengan cerita (cek sha256), lalu mencetak jumlah karakter dan sha256-nya.
