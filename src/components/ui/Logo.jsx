/**
 * Official TEDxUFE wordmark as a compact white badge.
 * Rendered in code (instead of a bitmap) so it stays crisp at every size.
 * - TEDx: official TEDx red
 * - "French University In Egypt": French flag blue
 * - Small blue / white / red tricolor stripe on the right
 */
export default function Logo({ className = '' }) {
  return (
    <a
      href="#top"
      aria-label="TEDx French University in Egypt — home"
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-lg border border-black/10 bg-white px-3 py-2 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-y-0.5 ${className}`}
    >
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-black tracking-tighter text-tedx-red sm:text-[21px]">
          TEDx
        </span>
        <span className="mt-1 text-[8px] font-bold uppercase leading-[1.15] tracking-[0.01em] text-fr-blue sm:text-[9px]">
          French University
          <br />
          In Egypt
        </span>
      </span>

      {/* French tricolore accent */}
      <span
        aria-hidden="true"
        className="flex h-8 w-1 flex-col overflow-hidden rounded-full ring-1 ring-black/10"
      >
        <span className="flex-1 bg-fr-blue" />
        <span className="flex-1 bg-white" />
        <span className="flex-1 bg-fr-red" />
      </span>
    </a>
  )
}
