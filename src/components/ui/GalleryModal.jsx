import { useEffect } from 'react'
import { X } from 'lucide-react'

/**
 * Lightweight photo lightbox. Kept intentionally free of scroll-triggered
 * animation wrappers so the images are always visible as soon as it opens.
 */
export default function GalleryModal({ open, onClose, items, title }) {
  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/85 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="mx-auto my-6 w-full max-w-6xl rounded-3xl bg-white p-5 shadow-2xl sm:p-8"
      >
        <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-tedx-red">
              Photo Gallery
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-black/[0.03] text-tedx-ink transition-colors hover:border-fr-blue hover:bg-fr-blue hover:text-white"
          >
            <X size={19} />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <figure key={item.image} className="group">
              <div className="aspect-square overflow-hidden rounded-xl border border-black/10 bg-[#F3F3F5]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-3">
                <p className="text-sm font-bold leading-snug">{item.name}</p>
                <p className="mt-1 text-xs leading-snug text-tedx-muted">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}
