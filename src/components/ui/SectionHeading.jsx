import Reveal from './Reveal'

/** Consistent section header used by About, Committees, Team and Events. */
export default function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      <span className="accent-rule" aria-hidden="true" />
      {description && <p className="section-copy">{description}</p>}
    </Reveal>
  )
}
