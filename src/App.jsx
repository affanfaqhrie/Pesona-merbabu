import { useEffect, useState } from 'react'
import './App.css' // CSS khusus halaman ini
import LoginPage from './Login.jsx'

// Semua gambar dan ornamen diambil dari folder src/assets
import heroMerbabu from './assets/hero-merbabu.jpg'
import tentangMerbabu from './assets/tentang-merbabu.jpg'
import jalurSelo from './assets/jalur-selo.jpg'
import jalurSuwanting from './assets/jalur-suwanting.jpg'
import jalurWekas from './assets/jalur-wekas.jpg'
import jalurThekelan from './assets/jalur-thekelan.jpg'
import galeriSabana from './assets/galeri-sabana.jpg'
import galeriPuncak from './assets/galeri-puncak.jpg'
import galeriSunrise from './assets/galeri-sunrise.jpg'
import galeriPanorama from './assets/galeri-panorama.jpg'
import gununganWayang from './assets/gunungan.svg'
import ornamenKawung from './assets/kawung.svg'

// ===== DATA STATIS =====
// Semua isi website ditulis langsung di sini, tanpa API atau database.

const daftarJalur = [
  {
    nama: 'Selo',
    titik: 'Boyolali - Sisi Utara',
    foto: jalurSelo,
    deskripsi:
      'Jalur paling populer. Memiliki pemandangan sabana luas dekat puncak. Waktu tempuh sekitar 4-5 jam.',
  },
  {
    nama: 'Suwanting',
    titik: 'Magelang - Sisi Timur',
    foto: jalurSuwanting,
    deskripsi:
      'Jalur cepat dan cukup curam. Favorit pendaki yang ingin mencapai sabana dengan waktu lebih singkat.',
  },
  {
    nama: 'Wekas',
    titik: 'Magelang - Sisi Timur',
    foto: jalurWekas,
    deskripsi:
      'Alternatif jalur timur yang lebih tenang. Melewati hutan pinus dengan tanjakan bertahap.',
  },
  {
    nama: 'Thekelan',
    titik: 'Salatiga - Sisi Barat',
    foto: jalurThekelan,
    deskripsi:
      'Jalur klasik paling tua. Dimulai dari Desa Thekelan, Getasan, dan melewati Pos 1 Cuntel.',
  },
]

const daftarGaleri = [
  { judul: 'Sabana', foto: galeriSabana },
  { judul: 'Puncak', foto: galeriPuncak },
  { judul: 'Sunrise', foto: galeriSunrise },
  { judul: 'Panorama Pegunungan', foto: galeriPanorama },
]

const daftarInfo = [
  {
    ikon: '🎒',
    judul: 'Persiapan Pendakian',
    isi: 'Latihan fisik sebelum naik, bawa air minimal 2 liter, makanan berenergi, jaket hangat, dan senter. Suhu di puncak bisa mencapai 5-10 derajat Celsius.',
  },
  {
    ikon: '⚠️',
    judul: 'Keselamatan',
    isi: 'Jangan mendaki sendirian, ikuti jalur resmi, dan perhatikan cuaca. Hindari berjalan di tepi tebing, terutama saat hujan atau berkabut.',
  },
  {
    ikon: '🌿',
    judul: 'Kebersihan',
    isi: 'Bawa kembali semua sampah ke bawah gunung. Jangan mencabut tanaman atau mengganggu satwa. Tinggalkan jejak, bawa hanya kenangan.',
  },
  {
    ikon: '📋',
    judul: 'Status Jalur',
    isi: 'Sebelum naik, cek status jalur ke pengelola resmi Taman Nasional Gunung Merbabu atau pos pendaftaran setempat untuk memastikan jalur aman dibuka.',
  },
]

// Data kearifan lokal masyarakat sekitar Merbabu
const daftarKearifan = [
  {
    ikon: '🤝',
    judul: 'Gotong Royong',
    isi: 'Warga bergotong royong membersihkan desa dan jalur pendakian, serta saling membantu saat ada hajatan atau panen raya.',
  },
  {
    ikon: '🙏',
    judul: 'Selamatan & Bersih Desa',
    isi: 'Sebelum panen raya atau acara penting, warga mengadakan selamatan dan bersih desa sebagai wujud syukur kepada Tuhan dan alam.',
  },
  {
    ikon: '🎭',
    judul: 'Seni Rakyat',
    isi: 'Wayang kulit dan jathilan (tarian kuda lumping) kerap menghibur hajatan warga di desa-desa di kaki gunung.',
  },
  {
    ikon: '🏡',
    judul: 'Keramahan Warga',
    isi: 'Masyarakat di kaki gunung menyambut pendaki dengan ramah. Warung kopi hangat dan penginapan sederhana siap menemani istirahat.',
  },
]

// Data kuliner khas daerah sekitar Merbabu
const daftarKuliner = [
  {
    ikon: '🍢',
    judul: 'Sate Kambing Muda',
    asal: 'Boyolali',
    isi: 'Sate kambing muda dengan kecap dan taburan bawang goreng, kebanggaan kuliner Boyolali di sisi utara Merbabu.',
  },
  {
    ikon: '🍲',
    judul: 'Sop Senerek',
    asal: 'Magelang',
    isi: 'Sup hangat berisi kacang merah, daging sapi, dan wortel. Kuliner legendaris khas Magelang di sisi timur gunung.',
  },
  {
    ikon: '🍰',
    judul: 'Carabikang',
    asal: 'Salatiga',
    isi: 'Kue lapis ketan berwarna-warni bertekstur lembut. Sangat populer di Salatiga, kota di sisi barat Merbabu.',
  },
  {
    ikon: '☕',
    judul: 'Wedang Rondé',
    asal: 'Minuman Hangat',
    isi: 'Rondé berisi ketan, kacang, dan roti dalam kuah gula merah hangat. Cocok menghangatkan badan seusai mendaki.',
  },
]

// ===== KOMPONEN NAVBAR =====
function Navbar() {
  // State untuk membuka/menutup menu di layar HP
  const [menuTerbuka, setMenuTerbuka] = useState(false)
  // State untuk mengubah navbar jadi solid saat halaman di-scroll
  const [sedangScroll, setSedangScroll] = useState(false)

  // Dipanggil saat tombol menu atau link diklik
  function toggleMenu() {
    setMenuTerbuka(!menuTerbuka)
  }

  // Pasang pemantau scroll sekali saja saat halaman dibuka
  useEffect(function () {
    function cekScroll() {
      // Navbar berubah solid setelah turun 60px
      setSedangScroll(window.scrollY > 60)
    }
    window.addEventListener('scroll', cekScroll)
    // Hapus listener saat komponen hilang agar tidak menumpuk
    return function () {
      window.removeEventListener('scroll', cekScroll)
    }
  }, [])

  // Navbar transparan di atas hero, dan solid saat scroll ATAU menu HP terbuka
  const kelasNavbar = 'navbar' + (sedangScroll || menuTerbuka ? ' navbar-solid' : '')

  return (
    <nav className={kelasNavbar}>
      <div className="navbar-dalam">
        {/* Logo dengan ornamen batik kawung kecil */}
        <a href="#beranda" className="navbar-logo">
          <img src={ornamenKawung} alt="" className="logo-ikon" />
          PESONA <span className="logo-emas">MERBABU</span>
        </a>

        {/* Tombol hamburger, hanya tampil di layar kecil */}
        <button
          className={menuTerbuka ? 'menu-toggle aktif' : 'menu-toggle'}
          onClick={toggleMenu}
          aria-label="Buka atau tutup menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={menuTerbuka ? 'navbar-menu aktif' : 'navbar-menu'}>
          <li><a href="#beranda" onClick={toggleMenu}>Home</a></li>
          <li><a href="#tentang" onClick={toggleMenu}>Tentang Merbabu</a></li>
          <li><a href="#jalur" onClick={toggleMenu}>Jalur Pendakian</a></li>
          <li><a href="#galeri" onClick={toggleMenu}>Galeri</a></li>
          <li><a href="#informasi" onClick={toggleMenu}>Informasi</a></li>
          {/* Tombol login: fungsinya disambungkan di tahap berikutnya */}
          <li>
            <a href="#login" className="tombol-login" onClick={toggleMenu}>
              Login
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

// ===== KOMPONEN HERO =====
function Hero() {
  return (
    // Foto gunung dipakai sebagai background lewat inline style
    <section id="beranda" className="hero" style={{ backgroundImage: `url(${heroMerbabu})` }}>
      <div className="hero-overlay">
        {/* Ornamen gunungan wayang transparan sebagai dekorasi */}
        <img src={gununganWayang} alt="" className="hero-gunungan" />

        <p className="hero-pembuka">Explore The Beauty of Central Java</p>
        <h1 className="hero-judul">PESONA MERBABU</h1>
        <p className="hero-subtitle">
          Jelajahi Keindahan Alam dan Budaya Jawa Tengah
        </p>

        <div className="hero-tombol">
          <a href="#tentang" className="tombol-utama">
            Jelajahi Sekarang
          </a>
          {/* Arah ke section pemesanan tiket (dibuat di tahap berikutnya) */}
          <a href="#tiket" className="tombol-garis">
            Pesan Tiket
          </a>
        </div>
      </div>
    </section>
  )
}

// ===== KOMPONEN TENTANG =====
function Tentang() {
  return (
    <section id="tentang" className="bagian">
      <div className="bagian-dalam">
        <p className="bagian-label">Tentang Merbabu</p>
        <h2 className="bagian-judul">Gunung Merbabu</h2>
        <div className="garis"></div>

        <div className="tentang-grid">
          <div className="tentang-teks">
            <p>
              Gunung Merbabu adalah gunung api yang berdiri megah di Jawa Tengah.
              Gunung ini berbatasan dengan empat wilayah, yaitu Kabupaten
              Boyolali, Magelang, Semarang, dan Kota Salatiga.
            </p>
            <p>
              Puncak tertingginya mencapai 3.145 meter di atas permukaan laut.
              Merbabu pernah meletus pada tahun 1797 dan sejak itu tidak lagi
              menunjukkan aktivitas vulkanik.
            </p>

            {/* Daya tarik alam yang membuat wisatawan datang */}
            <ul className="tentang-lista">
              <li>Sabana alang-alang luas di ketinggian sekitar 2.500 mdpl</li>
              <li>Sunrise dengan latar Gunung Merapi di sisi timur</li>
              <li>Hutan pinus dan bunga edelweis di sepanjang jalur</li>
            </ul>

            {/* Fakta singkat tentang gunung ini */}
            <div className="tentang-fakta">
              <div className="fakta-item">
                <strong>3.145 mdpl</strong>
                <span>Ketinggian puncak</span>
              </div>
              <div className="fakta-item">
                <strong>4 Wilayah</strong>
                <span>Boyolali, Magelang, Semarang, Salatiga</span>
              </div>
              <div className="fakta-item">
                <strong>1797</strong>
                <span>Letusan terakhir</span>
              </div>
            </div>
          </div>

          {/* Foto dibungkus div agar bisa diberi bingkai emas */}
          <div className="tentang-foto-bingkai">
            <img
              className="tentang-foto"
              src={tentangMerbabu}
              alt="Panorama Gunung Merbabu"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// ===== KOMPONEN JALUR PENDAKIAN =====
function JalurPendakian() {
  return (
    <section id="jalur" className="bagian bagian-hijau">
      <div className="bagian-dalam">
        <p className="bagian-label">Jalur Pendakian</p>
        <h2 className="bagian-judul">Pilih Jalurmu</h2>
        <div className="garis"></div>

        {/* Satu card untuk setiap jalur, dibuat dengan map */}
        <div className="kartu-jalur-grid">
          {daftarJalur.map(function (jalur) {
            return (
              <div className="kartu-jalur" key={jalur.nama}>
                <img src={jalur.foto} alt={`Jalur ${jalur.nama}`} />
                <div className="kartu-jalur-isi">
                  <span className="kartu-tag">{jalur.titik}</span>
                  <h3>{jalur.nama}</h3>
                  <p>{jalur.deskripsi}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ===== KOMPONEN BUDAYA JAWA =====
function BudayaJawa() {
  return (
    <section id="budaya" className="bagian bagian-krem budaya">
      <div className="bagian-dalam">
        <p className="bagian-label">Pesona Budaya</p>
        <h2 className="bagian-judul">Budaya Jawa di Kaki Merbabu</h2>
        <div className="garis"></div>

        {/* Pengenalan budaya masyarakat sekitar Merbabu */}
        <p className="budaya-intro">
          Masyarakat di sekitar Gunung Merbabu hidup rukun bersama alam.
          Tradisi Jawa seperti gotong royong, selamatan, dan seni rakyat masih
          dijaga dengan baik, sehingga mendaki Merbabu terasa seperti pulang
          ke kampung halaman.
        </p>

        {/* Kearifan lokal */}
        <h3 className="budaya-subjudul">Kearifan Lokal</h3>
        <div className="kartu-budaya-grid">
          {daftarKearifan.map(function (budaya) {
            return (
              <div className="kartu-budaya" key={budaya.judul}>
                <span className="budaya-ikon">{budaya.ikon}</span>
                <h3>{budaya.judul}</h3>
                <p>{budaya.isi}</p>
              </div>
            )
          })}
        </div>

        {/* Kuliner khas daerah sekitar */}
        <h3 className="budaya-subjudul">Kuliner Khas Sekitar Merbabu</h3>
        <div className="kartu-budaya-grid">
          {daftarKuliner.map(function (kuliner) {
            return (
              <div className="kartu-budaya" key={kuliner.judul}>
                <span className="budaya-ikon">{kuliner.ikon}</span>
                <h3>{kuliner.judul}</h3>
                <span className="kartu-tag">{kuliner.asal}</span>
                <p>{kuliner.isi}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ===== KOMPONEN GALERI =====
function Galeri() {
  return (
    <section id="galeri" className="bagian">
      <div className="bagian-dalam">
        <p className="bagian-label">Galeri</p>
        <h2 className="bagian-judul">Momen Terbaik Merbabu</h2>
        <div className="garis"></div>

        {/* Grid foto statis */}
        <div className="galeri-grid">
          {daftarGaleri.map(function (item) {
            return (
              <div className="galeri-item" key={item.judul}>
                <img src={item.foto} alt={item.judul} />
                <p className="galeri-caption">{item.judul}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ===== KOMPONEN INFORMASI =====
function InformasiWisata() {
  return (
    <section id="informasi" className="bagian bagian-krem">
      <div className="bagian-dalam">
        <p className="bagian-label">Informasi Wisata</p>
        <h2 className="bagian-judul">Tips Sebelum Mendaki</h2>
        <div className="garis"></div>

        <div className="kartu-info-grid">
          {daftarInfo.map(function (info) {
            return (
              <div className="kartu-info" key={info.judul}>
                <span className="info-ikon">{info.ikon}</span>
                <h3>{info.judul}</h3>
                <p>{info.isi}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ===== KOMPONEN FOOTER =====
function Footer() {
  return (
    <footer className="footer">
      <div className="bagian-dalam">
        <div className="footer-grid">
          <div>
            <p className="footer-logo">
              PESONA <span className="logo-emas">MERBABU</span>
            </p>
            <p className="footer-deskripsi">
              Website statis perkenalan Gunung Merbabu. Dibuat untuk
              mengenalkan keindahan alam Jawa Tengah kepada wisatawan.
            </p>
          </div>
          <div>
            <p className="footer-judul">Navigasi</p>
            <ul className="footer-links">
              <li><a href="#beranda">Beranda</a></li>
              <li><a href="#tentang">Tentang</a></li>
              <li><a href="#jalur">Jalur Pendakian</a></li>
              <li><a href="#budaya">Budaya Jawa</a></li>
              <li><a href="#galeri">Galeri</a></li>
              <li><a href="#informasi">Informasi</a></li>
            </ul>
          </div>
          <div>
            <p className="footer-judul">Lokasi</p>
            <p className="footer-teks">Salatiga, Jawa Tengah, Indonesia</p>
            <p className="footer-teks">Gunung Merbabu, 3.145 mdpl</p>
          </div>
        </div>
        <div className="footer-bawah">
          <p>© 2026 Pesona Merbabu. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}

// ===== KOMPONEN UTAMA =====
// Menyusun semua bagian website dari atas ke bawah
function App() {
  const [loginTerbuka, setLoginTerbuka] = useState(
    window.location.hash === '#login',
  )

  useEffect(function () {
    function sinkronkanTampilan() {
      const menujuLogin = window.location.hash === '#login'
      setLoginTerbuka(menujuLogin)
      if (menujuLogin) {
        window.scrollTo(0, 0)
      }
    }

    window.addEventListener('hashchange', sinkronkanTampilan)
    return function () {
      window.removeEventListener('hashchange', sinkronkanTampilan)
    }
  }, [])

  if (loginTerbuka) {
    return <LoginPage />
  }

  return (
    <>
      <Navbar />
      <Hero />
      <Tentang />
      {/* Pembatas batik parang antar section */}
      <div className="pembatas-parang"></div>
      <JalurPendakian />
      <div className="pembatas-parang"></div>
      <BudayaJawa />
      <div className="pembatas-parang"></div>
      <Galeri />
      <div className="pembatas-parang"></div>
      <InformasiWisata />
      <div className="pembatas-parang"></div>
      <Footer />
    </>
  )
}

export default App
