import { Check, Eye, Lightbulb, Target } from 'lucide-react'
import { about } from '../data/site'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'

function MissionCard({ title, body, icon: Icon }) {
  return (
    <Reveal className="surface-card group relative overflow-hidden p-7 transition-colors duration-300 hover:border-fr-blue-light/30 sm:p-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-tedx-red/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative">
        <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-tedx-red/30 bg-tedx-red/10 text-tedx-red">
          <Icon size={20} strokeWidth={2.2} />
        </div>
        <h3 className="text-2xl font-extrabold tracking-tight">{title}</h3>
        <p className="mt-4 leading-relaxed text-tedx-muted">{body}</p>
      </div>
    </Reveal>
  )
}

export default function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow={about.eyebrow} title={about.title} />
            {about.paragraphs.map((paragraph) => (
              <Reveal key={paragraph.slice(0, 24)}>
                <p className="mt-5 leading-relaxed text-tedx-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="surface-card relative overflow-hidden p-7 transition-colors duration-300 hover:border-fr-blue-light/30 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-tedx-red/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full border border-tedx-red/10"
              />
              <Lightbulb className="relative text-tedx-red" size={26} strokeWidth={1.8} />
              <h3 className="relative mt-6 text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl">
                Independently organized.
                <br />
                <span className="text-black/40">Officially licensed.</span>
              </h3>
              <p className="relative mt-4 leading-relaxed text-tedx-muted">
                TEDxUFE is run by a volunteer team of UFE students under license from TED —
                giving our community a real TEDx experience, made locally.
              </p>

              <div className="relative mt-8 space-y-4 border-t border-black/10 pt-6">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tedx-red/15 text-tedx-red">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <p className="text-sm leading-relaxed">
                      <span className="font-bold text-tedx-ink">{fact.label}</span>
                      <span className="text-tedx-muted"> — {fact.detail}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <MissionCard title={about.mission.title} body={about.mission.body} icon={Target} />
          <MissionCard title={about.vision.title} body={about.vision.body} icon={Eye} />
        </div>
      </div>
    </section>
  )
}
