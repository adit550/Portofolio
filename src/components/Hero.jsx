import profilePhoto from '../assets/profil.jpg'

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[var(--color-charcoal)] text-[var(--color-warm-white)]">
      <div className="absolute bottom-0 left-0 right-0 -z-10 h-48 bg-gradient-to-t from-[#212222] to-transparent" />

      <div className="site-container grid gap-10 pb-12 pt-24 sm:gap-12 sm:pb-16 sm:pt-28 md:gap-10 md:pb-18 md:pt-[7.25rem] lg:min-h-screen lg:grid-cols-[1.18fr_0.82fr] lg:items-center lg:gap-12 lg:pb-14 lg:pt-28">
        <div className="reveal-item">
          <div className="mb-6 flex max-w-4xl items-center gap-3 text-[0.68rem] font-black uppercase tracking-[0.18em] text-[var(--color-lime)] sm:mb-7 sm:text-xs md:max-w-[43rem]">
            <span className="h-px w-8 bg-[var(--color-lime)] sm:w-12" />
            <span>Frontend &amp; Backend Developer</span>
          </div>

          <h1 className="max-w-4xl text-[2.35rem] font-black leading-[0.98] tracking-normal min-[390px]:text-[2.55rem] sm:text-[3.6rem] sm:leading-[0.95] md:max-w-[43rem] md:text-[3.9rem] lg:text-[3.95rem] xl:text-[4.45rem]">
            Adhitya Putra
            <span className="block text-[var(--color-warm-white)]">Mahendra</span>
          </h1>

          <div className="mt-7 max-w-[42rem] border-t border-[rgba(250,250,245,0.12)] pt-6 sm:mt-9 sm:pt-7">
            <p className="text-base leading-8 text-[rgba(250,250,245,0.72)] sm:text-xl sm:leading-9 lg:text-xl lg:leading-9">
              Perkenalkan, saya <strong>Adhitya Putra Mahendra</strong>, mahasiswa <strong>Program Studi Teknik Informatika Universitas Duta Bangsa Surakarta</strong> yang memiliki minat besar di bidang pengembangan perangkat lunak, pengembangan aplikasi mobile, kecerdasan buatan (Artificial Intelligence), dan analisis data. Saya senang mempelajari teknologi baru serta mengimplementasikannya melalui berbagai proyek akademik maupun pribadi menggunakan teknologi seperti <strong>Flutter (Dart)</strong>, <strong>Java</strong>, <strong>PHP</strong>, dan <strong>Python</strong>. Saya memiliki kemampuan bekerja secara individu maupun dalam tim, cepat beradaptasi, serta selalu berusaha menghasilkan solusi yang inovatif dan bermanfaat. Melalui portofolio ini, saya menampilkan berbagai proyek, pengalaman, dan keterampilan yang telah saya kembangkan sebagai bentuk komitmen untuk terus belajar dan berkembang sebagai profesional di bidang Teknologi Informasi.
            </p>

            <div className="mt-7 border-t border-[rgba(250,250,245,0.12)] pt-6 sm:mt-8 sm:pt-7">
              <div className="grid max-w-md gap-3 sm:grid-cols-2">
                <a
                  href="#projects"
                  className="hero-cta hero-cta-primary"
                >
                  <span>Lihat Projek</span>
                </a>
                <a
                  href="/CV Adhitya Putra Mahendra.docx"
                  download="CV Adhitya Putra Mahendra.docx"
                  className="hero-cta hero-cta-secondary"
                >
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <aside className="reveal-item relative" aria-label="Profile photo area">
          <figure className="hero-photo-shell">
            <div className="hero-photo-frame">
              <img
                src={profilePhoto}
                alt="Adhitya Putra Mahendra"
                className="hero-photo-image"
              />
            </div>
          </figure>
        </aside>
      </div>
    </section>
  )
}

export default Hero
