import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Linkedin, UserRound } from 'lucide-react'
import { team } from '../data/team'
import { committeeNames } from '../data/committees'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'

/** 'All', then the Management Board, then every other committee (in data order). */
const filters = [
  'All',
  'Management Board',
  ...committeeNames.filter((name) => name !== 'Management Board'),
]

function initialsOf(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

/** Image with a clean initials fallback while real photos are not uploaded yet. */
function MemberImage({ member }) {
  const [failed, setFailed] = useState(false)
  const showFallback = !member.image || failed

  return (
    <div className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-[#F3F3F5]">
      {showFallback ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_50%_22%,rgba(230,43,30,0.16),transparent_62%)]">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-2xl font-extrabold tracking-tight text-black/70">
            {initialsOf(member.name)}
          </span>
          <UserRound size={22} className="text-black/25" />
        </div>
      ) : (
        <img
          src={member.image}
          alt={`${member.name}, ${member.role}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      )}

      {/* Dark gradient keeps the hover icon legible on any photo. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

      {member.linkedin && (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on LinkedIn`}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white/90 text-tedx-ink opacity-0 backdrop-blur transition-all duration-300 hover:border-fr-blue-light hover:bg-fr-blue hover:text-white focus:opacity-100 group-hover:opacity-100"
        >
          <Linkedin size={16} strokeWidth={2.2} />
        </a>
      )}
    </div>
  )
}

function MemberCard({ member }) {
  return (
    <article className="group">
      <MemberImage member={member} />
      <div className="mt-4">
        <h3 className="text-base font-bold leading-snug tracking-tight transition-colors group-hover:text-fr-blue">
          {member.name}
        </h3>
        <p className="mt-1 text-sm text-tedx-muted">{member.role}</p>
        <span className="mt-3 inline-flex rounded-full border border-tedx-red/25 bg-tedx-red/10 px-2.5 py-1 text-[11px] font-semibold text-tedx-red">
          {member.committee}
        </span>
      </div>
    </article>
  )
}

export default function Team() {
  const [activeFilter, setActiveFilter] = useState('All')

  const visibleMembers =
    activeFilter === 'All'
      ? team
      : team.filter((member) => member.committee === activeFilter)

  return (
    <section id="team" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="The People"
          title="Meet Our Team"
          description="The students behind the stage. Filter by committee to meet the people who make it happen."
        />

        {/* Filter buttons */}
        <Reveal className="mt-10">
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter team by committee">
            {filters.map((filter) => {
              const isActive = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    isActive
                      ? 'border-tedx-red bg-tedx-red text-white'
                      : 'border-black/10 bg-black/[0.03] text-tedx-muted hover:border-fr-blue-light/40 hover:text-fr-blue'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </Reveal>

        <motion.div layout className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visibleMembers.map((member) => (
              <motion.div
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
              >
                <MemberCard member={member} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visibleMembers.length === 0 && (
          <p className="mt-10 text-center text-tedx-muted">
            No members in this committee yet — check back soon.
          </p>
        )}
      </div>
    </section>
  )
}
