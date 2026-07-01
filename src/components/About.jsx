function About() {
  const focus = ['Frontend Interface', 'Backend Structure', 'Clean Code']

  return (
    <section id="about" className="bg-[var(--color-warm-white)] pb-0 pt-8 text-[var(--color-charcoal)] sm:pb-6 sm:pt-10 lg:pb-0 lg:pt-10">
      <div className="site-container">
        <div className="about-shell">
          <div className="about-tag-row reveal-item">
            <span className="about-tag">About</span>
            <span className="about-tag-line" />
          </div>

          <div className="grid gap-7 pb-6 pt-4 sm:gap-8 sm:py-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14 lg:py-8">
            <div>
              <h2 className="about-title reveal-item mt-2.5 sm:mt-6 lg:mt-0">
                <span>Frontend jelas.</span>
                <span>Backend rapi.</span>
              </h2>
            </div>

            <div className="about-copy reveal-item">
              <p className="about-lead">
                Saya membangun website dari tampilan sampai alur data, dengan
                struktur yang mudah dikembangkan.
              </p>
              <p>
                Fokus saya ada pada interface yang responsif, logika backend
                yang jelas, dan kode yang tetap rapi saat proyek berkembang.
              </p>

              <div className="about-focus">
                {focus.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
