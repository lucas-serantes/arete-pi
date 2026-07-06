import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="px-6 lg:px-12 py-12 bg-primary">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <Link href="/">
          <Image
            src="/images/logo-arete.png"
            alt="ARETE Proyectos Inmobiliarios"
            width={160}
            height={55}
            className="h-14 w-auto brightness-0 invert opacity-90"
          />
        </Link>

        <div className="flex flex-wrap items-center gap-8">
          <a
            href="https://www.instagram.com/areteproyectos"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visitanos en Instagram"
            className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/company/areteproyectos"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visitanos en LinkedIn"
            className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
          >
            LinkedIn
          </a>
          <a
            href="https://www.facebook.com/pages/Aret%C3%A9-en-Proyectos-Inmob/637931732944050"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visitanos en Facebook"
            className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
          >
            Facebook
          </a>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
          <p className="text-xs text-primary-foreground/60">
            ARETE Proyectos Inmobiliarios. Todos los derechos reservados.
          </p>
          <span className="text-xs text-primary-foreground/50">
            Paredros
          </span>
        </div>
        <div className="flex gap-6">
          <Link
            href="/normativa"
            className="text-xs text-primary-foreground/60 hover:text-primary-foreground/80 transition-colors"
          >
            Normativa
          </Link>
          <Link
            href="/articulos"
            className="text-xs text-primary-foreground/60 hover:text-primary-foreground/80 transition-colors"
          >
            Articulos
          </Link>
        </div>
      </div>
    </footer>
  )
}
