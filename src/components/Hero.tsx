export default function Hero() {
  return (
    <section className="relative overflow-hidden px-8 pt-16 pb-24">
      {/* Decorative blobs */}
      <div className="absolute top-[-80px] right-[-120px] w-[500px] h-[500px] rounded-full bg-primary-container/30 blur-[80px]" />
      <div className="absolute bottom-[-60px] left-[-100px] w-[400px] h-[400px] rounded-full bg-tertiary-container/40 blur-[80px]" />

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="text-left">
          <h1 className="text-5xl md:text-[3.5rem] font-extrabold leading-[1.08] tracking-[-0.02em] text-on-surface">
            Playtime,
            <br />
            <span className="italic">Elevated.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-on-surface-variant max-w-md">
            Designed for the modern pet. Curated joy that blends seamlessly into your beautiful home.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#shop"
              className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-gradient-to-br from-primary to-primary-dim text-on-primary font-semibold text-base shadow-[0_8px_24px_rgba(0,104,79,0.18)] hover:shadow-[0_12px_32px_rgba(0,104,79,0.28)] transition-all hover:-translate-y-0.5"
            >
              Shop Now
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-secondary-container text-on-secondary-container font-semibold text-base hover:bg-secondary-container/80 transition-colors"
            >
              Our Story
            </a>
          </div>
        </div>

        {/* Hero image placeholder */}
        <div className="relative flex justify-center">
          <div className="w-full max-w-md aspect-square rounded-[3rem] bg-surface-container-low flex items-center justify-center overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=600&fit=crop&crop=faces"
              alt="Happy dog with toy"
              className="w-full h-full object-cover rounded-[3rem]"
            />
          </div>
          {/* Floating accent */}
          <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-primary-container flex items-center justify-center shadow-[0_8px_24px_rgba(137,240,203,0.3)]">
            <span className="text-3xl">🎾</span>
          </div>
        </div>
      </div>
    </section>
  )
}
