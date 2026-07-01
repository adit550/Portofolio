import hirelinkHome from '../assets/projects/hirelink-home.jpeg'
import bengkelBooking from '../assets/projects/bengkel-booking.jpg'
import bengkelSparepart from '../assets/projects/bengkel-sparepart.jpg'
import orbitransRegistrasi from '../assets/projects/orbitrans-registrasi.jpg'
import orbitransLaporan from '../assets/projects/orbitrans-laporan.jpg'


const projectPreview = ({ title, label, accent = '#a3e635' }) =>
  `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
      <rect width="1200" height="675" fill="#fafaf5"/>
      <path d="M0 0H1200V675H0Z" fill="none"/>
      <g opacity="0.08" stroke="#212222" stroke-width="1">
        <path d="M0 135H1200M0 270H1200M0 405H1200M0 540H1200"/>
        <path d="M200 0V675M400 0V675M600 0V675M800 0V675M1000 0V675"/>
      </g>
      <rect x="72" y="72" width="1056" height="531" fill="none" stroke="#212222" stroke-width="10"/>
      <rect x="72" y="72" width="280" height="12" fill="${accent}"/>
      <text x="96" y="156" fill="#212222" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="900" letter-spacing="8">${label}</text>
      <text x="96" y="470" fill="#212222" font-family="Arial, Helvetica, sans-serif" font-size="86" font-weight="900">${title}</text>
      <text x="96" y="534" fill="#64748b" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700">Project preview</text>
    </svg>
  `)}`

export const projects = [
  {
    hidden: false,
    title: 'HIRELINK',
    description:
      'Aplikasi Cari Kerja merupakan aplikasi mobile yang dikembangkan menggunakan Dart dan Flutter untuk menghubungkan pencari kerja dengan perusahaan dalam satu platform. Aplikasi ini menyediakan fitur pencarian dan daftar lowongan kerja, pengiriman lamaran pekerjaan secara online, serta sistem autentikasi dengan dua peran pengguna, yaitu Pencari Kerja dan Perusahaan. Selain itu, HIRELINK memungkinkan pengguna mengelola profil, perusahaan mengelola lowongan pekerjaan, dan pencari kerja memantau lamaran yang telah dikirim melalui antarmuka yang responsif, modern, dan mudah digunakan.',
    stack: ['Flutter', 'Dart'],
    accent: 'Aplikasi mobile',
    images: {
      main: hirelinkHome,
      hover: hirelinkHome,
    },
    links: {
      github: 'https://github.com/adit550/Hirelink',
    },
  },
  {
    hidden: false,
    title: 'APLIKASI PEMESANAN ONLINE TIKET BUS',
    description:
      'Aplikasi Pemesanan Online Tiket Bus merupakan aplikasi berbasis web yang dikembangkan menggunakan PHP, MySQL, HTML, dan CSS untuk mempermudah proses pemesanan tiket bus secara online. Aplikasi ini menyediakan fitur pemilihan jadwal keberangkatan, tujuan perjalanan, pemilihan kursi, serta proses pemesanan tiket yang praktis. Selain itu, sistem juga dilengkapi dengan pengelolaan data penumpang dan jadwal keberangkatan, serta perhitungan total pembayaran secara otomatis menggunakan database MySQL, sehingga proses administrasi menjadi lebih efisien dan akurat.',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS'],
    accent: 'Aplikasi web',
    images: {
      main: orbitransRegistrasi,
      hover: orbitransLaporan,
    },
    links: {
      github: '#',
    },
  },
  {
    hidden: false,
    title: 'WEB OPERASIONAL BENGKEL MOTOR',
    description:
      'Web Operasional Bengkel Motor merupakan aplikasi berbasis web yang dikembangkan menggunakan Laravel, MySQL, dan Bootstrap untuk mendukung kegiatan operasional bengkel secara lebih efektif dan terintegrasi. Aplikasi ini menyediakan fitur autentikasi untuk admin dan pengguna, pengelolaan data servis motor, booking servis secara online, serta manajemen stok sparepart. Selain itu, sistem dilengkapi dengan fitur CRUD untuk mengelola data pelanggan, transaksi servis, dan penjualan sparepart menggunakan database MySQL, sehingga proses administrasi dan operasional bengkel menjadi lebih efisien, terstruktur, dan mudah dikelola.',
    stack: ['Laravel', 'MySQL', 'Bootstrap'],
    accent: 'Web operasional',
    images: {
      main: bengkelBooking,
      hover: bengkelSparepart,
    },
    links: {
      github: 'https://github.com/adit550/WEB-OPERASIONAL-BENGKEL-MOTOR',
    },
  },
]
