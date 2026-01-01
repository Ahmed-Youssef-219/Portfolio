
const Hero = () => {
  return (
     <section id="home" className="relative overflow-hidden">
      {/* background glow layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-[-160px] right-[-160px] h-[420px] w-[420px] rounded-full bg-orange-500/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl">
            Hi, I’m <span className="text-cyan-300">Ahmed Yousif</span> — <br />
            I build modern web apps with{" "}
            <span className="text-orange-300">Next.js</span>
          </h1>

          <p className="mt-4 text-white/70">
            Full-Stack Developer focused on fast, clean, responsive web apps.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-cyan-500/15 px-6 py-3 text-sm font-semibold text-cyan-200 ring-1 ring-cyan-400/30 hover:bg-cyan-500/25"
            >
              View Projects
            </a>

            {/* Contact button with bottom-right glow */}
            <a
              href="#contact"
              className="relative rounded-xl bg-white/5 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/10"
            >
              Contact Me
              <span className="pointer-events-none absolute -bottom-3 -right-3 h-10 w-10 rounded-full bg-orange-500/40 blur-xl" />
            </a>
          </div>

          <p className="mt-4 text-xs text-white/60">
            ✦ Open to freelance opportunities.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero