import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Users } from 'lucide-react'
import { hero } from '../data/site'
import { fadeUp, staggerChildren } from '../lib/motion'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-white pt-20"
    >
      {/* Subtle radial red glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[980px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 bg-red-glow blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent"
      />

      <div className="container-x relative z-10 py-20 sm:py-24">
        <motion.div variants={staggerChildren} initial="hidden" animate="visible" className="max-w-4xl">
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-black/[0.04] px-4 py-2 text-xs font-semibold tracking-wide text-black/70 sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tedx-red opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-tedx-red" />
              </span>
              {hero.badge}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-8 text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {hero.headlineLead}{' '}
            <span className="text-tedx-red">{hero.headlineAccent}</span>{' '}
            {hero.headlineTail}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-base leading-relaxed text-tedx-muted sm:text-lg"
          >
            {hero.subtext}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
            <a href="#events" className="btn-primary">
              Explore Past Events
              <ArrowRight size={16} strokeWidth={2.4} />
            </a>
            <a href="#team" className="btn-outline">
              Meet the Team
              <Users size={16} strokeWidth={2.2} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-tedx-muted transition-colors hover:text-tedx-ink sm:flex"
      >
        Scroll
        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  )
}
