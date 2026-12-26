import { ArrowUp, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import { footer, socials } from '../data/site'
import Logo from './ui/Logo'

const iconMap = {
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  youtube: Youtube,
}

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="container-x py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-tedx-muted">
              {footer.tagline}
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-black/50">
              Follow us
            </p>
            <div className="flex gap-3">
              {socials.map((social) => {
                const Icon = iconMap[social.icon] ?? Instagram
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-tedx-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-fr-blue-light hover:bg-fr-blue hover:text-white"
                  >
                    <Icon size={17} strokeWidth={2} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-black/10 pt-7 text-xs text-tedx-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.disclaimer}</p>
          <div className="flex items-center gap-5">
            <p>© {new Date().getFullYear()} TEDxUFE. All rights reserved.</p>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-black/55 transition-colors hover:border-fr-blue-light hover:text-fr-blue"
            >
              <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
