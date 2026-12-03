import { useState } from 'react'
import kawung from './assets/kawung.svg'

function LoginPage() {
  const [pesan, setPesan] = useState('')

  function tanganiSubmit(event) {
    event.preventDefault()
    setPesan('Login belum terhubung ke sistem autentikasi.')
  }

  return (
    <main className="login-page">
      <section className="login-kartu" aria-labelledby="login-judul">
        <a className="login-logo" href="#beranda">
          <img src={kawung} alt="" />
          <span>PESONA <strong>MERBABU</strong></span>
        </a>

        <p className="login-label">Selamat datang kembali</p>
        <h1 id="login-judul">Masuk</h1>
        <p className="login-pengantar">Masuk untuk melanjutkan perjalanan Anda.</p>

        <form className="login-form" onSubmit={tanganiSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            required
          />

          <label htmlFor="login-password">Kata sandi</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Masukkan kata sandi"
            required
          />

          <button type="submit">Masuk</button>
          {pesan && <p className="login-pesan" role="status">{pesan}</p>}
        </form>

        <a className="login-kembali" href="#beranda">Kembali ke beranda</a>
      </section>
    </main>
  )
}

export default LoginPage
