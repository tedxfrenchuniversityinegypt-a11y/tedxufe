import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Check } from 'lucide-react'
import { committees } from '../data/committees'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { easeOut } from '../lib/motion'

export default function Committees() {
  // One accordion panel open at a time keeps the section uncluttered.
  const [openId, setOpenId] = useState(committees[0]?.id ?? null)

  return (
    <section id="committees" className="border-t border-black/5 bg-[#F7F7F8] py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="How We Work"
          title="Committees & Job Descriptions"
          description="Seven committees, one shared mission. Open a committee to see what it owns and who leads it."
        />

        <div className="mt-12 space-y-3">
          {committees.map((committee, index) => {
            const isOpen = openId === committee.id
            return (
              <Reveal key={committee.id} delay={Math.min(index * 0.04, 0.24)}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                    isOpen
                      ? 'border-tedx-red/30'
                      : 'border-black/10 hover:border-fr-blue-light/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : committee.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-8"
                  >
                    <span className="hidden w-8 shrink-0 font-mono text-xs text-tedx-red sm:block">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-bold tracking-tight sm:text-xl">
                        {committee.name}
                      </span>
                      <span className="mt-1 block text-sm text-tedx-muted">
                        {committee.tagline}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: easeOut }}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                        isOpen
                          ? 'border-tedx-red/40 bg-tedx-red/10 text-tedx-red'
                          : 'border-black/10 text-black/55'
                      }`}
                    >
                      <ChevronDown size={16} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: easeOut }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 border-t border-black/10 px-5 py-6 sm:px-8 sm:pl-[4.5rem] md:grid-cols-[0.9fr_1.1fr] md:gap-12">
                          <div>
                            <p className="text-sm leading-relaxed text-black/70">{committee.summary}</p>
                            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-tedx-muted">
                              Led by{' '}
                              <span className="text-tedx-ink">{committee.head}</span>
                            </p>
                          </div>
                          <div>
                            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-tedx-red">
                              Job Description
                            </h4>
                            <ul className="space-y-3">
                              {committee.responsibilities.map((item) => (
                                <li key={item} className="flex gap-3 text-sm leading-relaxed text-tedx-muted">
                                  <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-tedx-red/15 text-tedx-red">
                                    <Check size={10} strokeWidth={3.2} />
                                  </span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
