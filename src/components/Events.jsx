import { useState } from 'react'
import { ArrowUpRight, Images, Mic2, Play } from 'lucide-react'
import { pastEvents, upcomingEvent } from '../data/events'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import GalleryModal from './ui/GalleryModal'

/** Cinematic cover with a styled fallback until real photos are added. */
function EventCover({ event }) {
  const [failed, setFailed] = useState(false)
  const showFallback = !event.coverImage || failed

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#F3F3F5] shadow-card transition-colors duration-300 hover:border-fr-blue-light/30 sm:aspect-[16/9]">
      {showFallback ? (
        <div
          className="flex h-full w-full flex-col justify-end p-6 sm:p-8"
          style={{
            background:
              'radial-gradient(circle at 22% 12%, rgba(230,43,30,0.14), transparent 55%), linear-gradient(140deg, #F7F7F8 0%, #E9E9ED 100%)',
          }}
        >
          <span className="text-7xl font-extrabold leading-none tracking-tighter text-black/[0.07] sm:text-8xl">
            {event.year}
          </span>
          <span className="mt-3 text-xs font-bold uppercase tracking-[0.32em] text-tedx-red/80">
            TEDxUFE · {event.theme}
          </span>
        </div>
      ) : (
        <img
          src={event.coverImage}
          alt={`${event.title} event cover`}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full transition-transform duration-700 hover:scale-[1.03] ${
            event.coverFit === 'contain' ? 'object-contain' : 'object-cover'
          }`}
        />
      )}
      {event.coverFit !== 'contain' && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      )}
    </div>
  )
}

function EventRow({ event, reversed }) {
  const [galleryOpen, setGalleryOpen] = useState(false)

  return (
    <article>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal className={reversed ? 'lg:order-2' : ''}>
          <EventCover event={event} />
        </Reveal>

        <Reveal delay={0.1} className={reversed ? 'lg:order-1' : ''}>
          <span className="inline-flex items-center rounded-full border border-tedx-red/30 bg-tedx-red/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-tedx-red">
            {event.year}
          </span>
          <h3 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {event.theme}
          </h3>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-tedx-muted">
            <span className="inline-flex items-center gap-2">
              <Mic2 size={15} className="text-tedx-red" />
              {event.speakerCount} speakers
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-tedx-red" />
              {event.title}
            </span>
          </div>
          <p className="mt-5 max-w-xl leading-relaxed text-tedx-muted">{event.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={event.recapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-5 !py-2.5"
            >
              <Play size={15} fill="currentColor" />
              View Recap
            </a>
            {event.gallery?.length > 0 ? (
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                className="btn-outline !px-5 !py-2.5"
              >
                <Images size={15} />
                Photos
              </button>
            ) : (
              <a
                href={event.galleryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !px-5 !py-2.5"
              >
                <Images size={15} />
                Photos
              </a>
            )}
          </div>
        </Reveal>
      </div>

      <GalleryModal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        items={event.gallery ?? []}
        title={event.title}
      />
    </article>
  )
}

export default function Events() {
  return (
    <section id="events" className="border-t border-black/5 bg-[#F7F7F8] py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Past Editions"
          title="Ideas That Already Took the Stage"
          description="A look back at the themes, voices and moments from our past editions — Shbabeek 2026 and Puzzle 2025."
        />

        <div className="mt-14 space-y-20 sm:space-y-24">
          {pastEvents.map((event, index) => (
            <EventRow key={event.id} event={event} reversed={index % 2 === 1} />
          ))}
        </div>

        {/* Next event announcement banner — the "Stay Tuned" anchor target. */}
        <Reveal>
          <div
            id="upcoming"
            className="relative mt-24 overflow-hidden rounded-3xl border border-tedx-red/40 bg-white px-6 py-14 text-center sm:px-12 sm:py-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-red-glow opacity-70"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tedx-red/60 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-fr-blue-light/50 to-transparent" />

            <div className="relative">
              <span className="eyebrow justify-center">
                {upcomingEvent.eyebrow} · {upcomingEvent.dateLabel}
              </span>
              <h3 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {upcomingEvent.title}
              </h3>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-tedx-muted">
                {upcomingEvent.teaser}
              </p>
              <a
                href={upcomingEvent.notifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8"
              >
                {upcomingEvent.ctaLabel}
                <ArrowUpRight size={16} strokeWidth={2.4} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
