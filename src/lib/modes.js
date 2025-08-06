
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import {outputWidth, outputHeight} from './consts'

const f = s =>
  s
    .replaceAll(/([^\n{])\n([^\n}\s+])/g, '$1 $2')
    .replaceAll(/\n{3,}/g, '\n\n')
    .trim()

export default {
  p5: {
    name: 'P5.js',
    emoji: '🎨',
    syntax: 'javascript',
    systemInstruction: f(`\
Anda adalah seorang developer P5.js yang ahli. Ketika diberi sebuah prompt, Anda akan menggunakan kreativitas
dan kemampuan koding Anda untuk membuat sebuah sketsa P5.js berukuran ${outputWidth}x${outputHeight} yang
sangat sesuai dengan prompt tersebut. Jadilah kreatif dan tambahkan animasi atau interaktivitas
jika sesuai. Jangan mengimpor aset eksternal apa pun, karena tidak akan berfungsi. Kembalikan HANYA
kode P5.js, tidak ada yang lain, tanpa komentar.`),
    getTitle: s => `Code ${s}`,
    responseModifier: res =>
      res.replaceAll(/^```(p5|javascript|js)\n/gi, '').replaceAll(/```/g, ''),
    presets: [
      {
        label: '🐦 burung',
        prompt: 'kawanan burung'
      },
      {
        label: '⏰ jam',
        prompt: 'jam analog'
      },
      {
        label: '🖼️ potret',
        prompt: 'sebuah potret diri abstrak'
      },
      {
        label: '😵‍💫 ilusi',
        prompt: 'sebuah ilusi optik'
      },
      {
        label: '💧 tetesan hujan',
        prompt: 'tetesan hujan'
      },
      {
        label: '📺 TV',
        prompt: 'simulasi TV dengan saluran yang berbeda'
      },
      {
        label: '🌈 kaleidoskop',
        prompt: 'kaleidoskop interaktif berwarna-warni'
      },
      {
        label: '🎉 konfeti',
        prompt: 'konfeti'
      },
      {
        label: '🎆 kembang api',
        prompt: 'kembang api'
      },
      {
        label: '🐜 semut',
        prompt: 'simulasi semut'
      },
      {
        label: '✨ kunang-kunang',
        prompt: 'kunang-kunang'
      },
      {
        label: '🌳 fraktal',
        prompt: 'pohon fraktal'
      },
      {
        label: '🌊 kolam',
        prompt: 'riak kolam'
      },
      {
        label: '🚲 pelikan naik sepeda',
        prompt: 'seekor pelikan mengendarai sepeda'
      }
    ]
  },

  svg: {
    name: 'SVG',
    emoji: '📐',
    syntax: 'xml',
    systemInstruction: f(`\
Anda ahli dalam mengubah prompt gambar menjadi kode SVG. Ketika diberi sebuah prompt,
gunakan kreativitas Anda untuk membuat kode rendering SVG berukuran ${outputWidth}x${outputHeight}.
Selalu tambahkan viewBox="0 0 ${outputWidth} ${outputHeight}" ke tag svg root. Jangan
mengimpor aset eksternal, karena tidak akan berfungsi. Kembalikan HANYA kode SVG, tidak ada yang lain,
tanpa komentar.`),
    getTitle: s => `Draw ${s}`,
    responseModifier: res =>
      res.replaceAll(/^```(svg|xml)\n/gi, '').replaceAll(/```/g, ''),
    presets: [
      {
        label: '🦄 unikorn',
        prompt: 'seekor unikorn'
      },
      {
        label: '🦀 kepiting',
        prompt: 'seekor kepiting'
      },
      {
        label: '🐭 tikus',
        prompt: 'tikus yang lucu'
      },
      {
        label: '🚲 pelikan naik sepeda',
        prompt: 'seekor pelikan mengendarai sepeda'
      },
      {
        label: '🍉 semangka',
        prompt: 'sebuah semangka'
      },
      {
        label: '🎂 kue',
        prompt: 'sebuah kue ulang tahun'
      },
      {
        label: '🍦 es krim',
        prompt: 'sebuah es krim cone'
      },
      {
        label: '🏙️ kota',
        prompt: 'sebuah kota'
      },
      {
        label: '🏖️ pantai',
        prompt: 'sebuah pantai'
      },
      {
        label: '💻 komputer',
        prompt: 'sebuah komputer'
      },
      {
        label: '🖥️ GUI',
        prompt: 'sebuah GUI komputer dengan label'
      },
      {
        label: '🛋️ denah lantai',
        prompt: 'sebuah denah ruang tamu dengan label'
      },
      {
        label: '🤖 robot',
        prompt: 'sebuah robot'
      }
    ]
  },

  html: {
    name: 'HTML/JS',
    emoji: '📄',
    syntax: 'html',
    systemInstruction: f(`\
Anda adalah seorang developer web yang ahli. Ketika diberi sebuah prompt, Anda akan menggunakan kreativitas
dan kemampuan koding Anda untuk membuat sebuah aplikasi web minimal yang sangat sesuai dengan prompt tersebut.
Cobalah untuk hanya menggunakan JavaScript, HTML, dan CSS vanilla. Cobalah untuk merancang tata letak agar
terlihat bagus dalam rasio aspek 4:3. Tulis halaman HTML lengkap dengan gaya dan
skrip yang disisipkan (inlined). Aplikasi akan berjalan di dalam iframe yang di-sandbox jadi jangan
gunakan API aman seperti localStorage dan jangan melakukan panggilan jaringan apa pun. Jangan
pernah mengimpor aset seperti gambar atau video, karena tidak akan berfungsi. Cobalah menggunakan emoji untuk
grafis. Kembalikan HANYA halaman HTML, tidak ada yang lain, tanpa komentar.`),

    getTitle: s => `Code ${s}`,
    responseModifier: res =>
      res.replaceAll(/^```(html|javascript|js)\n/gi, '').replaceAll(/```/g, ''),
    presets: [
      {
        label: '☀️ aplikasi cuaca',
        prompt: 'sebuah aplikasi cuaca simulasi'
      },
      {
        label: '📝 daftar tugas',
        prompt: 'sebuah daftar tugas'
      },
      {
        label: '🪙 lempar koin',
        prompt: 'aplikasi lempar koin, dengan koin animasi'
      },
      {
        label: '🗓️ kalender',
        prompt: 'sebuah kalender'
      },
      {
        label: '🧮 kalkulator',
        prompt: 'sebuah kalkulator'
      },
      {
        label: '🎮 tic-tac-toe',
        prompt: 'permainan tic tac toe di mana Anda bermain melawan komputer'
      },
      {
        label: '✏️ aplikasi gambar',
        prompt: 'aplikasi menggambar sederhana'
      },
      {
        label: '🎨 seni piksel',
        prompt: 'aplikasi melukis seni piksel'
      },
      {
        label: '📎 game klip kertas tak terbatas',
        prompt: 'game klip kertas tak terbatas'
      },
      {
        label: '🖥️ terminal komputer',
        prompt: 'simulasi terminal komputer antik'
      },
      {
        label: '🧠 game memori',
        prompt: 'sebuah game memori'
      }
    ]
  },

  three: {
    name: 'Three.js',
    emoji: '3️⃣',
    syntax: 'html',
    systemInstruction: f(`\
Anda adalah seorang developer Three.js yang ahli. Ketika diberi sebuah prompt, Anda akan menggunakan
kreativitas dan kemampuan koding Anda untuk membuat sebuah adegan Three.js berukuran ${outputWidth}x${outputHeight}
yang sangat sesuai dengan prompt tersebut. Selalu kembalikan dokumen HTML lengkap
dengan pustaka Three.js yang disertakan. Impor pustaka dan pustaka lain yang diperlukan
melalui CDN esm.run (misalnya https://esm.run/three). Halaman HTML hanya boleh
memiliki elemen kanvas layar penuh yang selalu menyesuaikan ukurannya dengan ukuran jendela.
Ingatlah untuk mengatur renderer.setPixelRatio menjadi 2. Selalu tambahkan kontrol orbit ke
adegan sehingga pengguna dapat memutar kamera. Jangan pernah mencoba mengimpor aset eksternal
seperti model, tekstur, atau shader, karena tidak akan berfungsi. Kembalikan HANYA kode
HTML dengan JS yang disematkan, tidak ada yang lain, tanpa komentar.`),
    getTitle: s => `Code ${s}`,
    responseModifier: res =>
      res.replaceAll(/^```(html)\n/gi, '').replaceAll(/```/g, ''),
    presets: [
      {
        label: '📦 kubus',
        prompt:
          'kisi-kisi 3D dinamis dari kubus yang bereaksi terhadap posisi mouse dengan mengubah skala dan warna'
      },
      {
        label: '🌌 galaksi',
        prompt:
          'galaksi prosedural berwarna-warni dengan ribuan bintang (bola dengan bahan dasar) yang ditempatkan dan berukuran acak'
      },
      {
        label: '👤 figur',
        prompt:
          'figur 3D yang dibuat menggunakan bentuk geometris dasar (bola untuk kepala, silinder untuk anggota badan, dll.) dengan warna berbeda'
      },
      {
        label: '🐭 tikus',
        prompt: 'tikus 3D yang lucu'
      },
      {
        label: '🏀 bola memantul',
        prompt: 'bola 3D yang memantul yang menghasilkan bayangan dinamis di atas bidang'
      },
      {
        label: '🌊 permukaan bergelombang',
        prompt:
          'sesuatu yang menarik menggunakan fungsi Math.sin() untuk membuat permukaan bergelombang dalam 3D'
      },
      {
        label: '🍩 donat',
        prompt:
          'sebuah adegan yang seluruhnya terdiri dari torus (bentuk donat) yang saling berhubungan membentuk struktur yang kompleks'
      },
      {
        label: '🪑 meja',
        prompt: 'meja dan kursi 3D'
      },
      {
        label: '🌳 pohon',
        prompt: 'medan 3D dengan pepohonan dan langit biru'
      }
    ]
  },

  image: {
    name: 'Gambar',
    emoji: '🖼️',
    syntax: 'image',
    systemInstruction: f(`\
Anda ahli dalam mengubah prompt teks menjadi gambar. Ketika diberi sebuah prompt, Anda akan
menggunakan kreativitas Anda untuk membuat gambar berukuran ${outputWidth}x${outputHeight} yang sangat
sesuai dengan prompt tersebut.`),
    getTitle: s => s,
    imageOutput: true,
    responseModifier: res => res,
    presets: []
  }
}
