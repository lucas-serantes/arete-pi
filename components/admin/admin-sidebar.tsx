"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import Image from "next/image"
import { createClient } from "@/lib/supabase/client"
import { FileText, BookOpen, Users, LayoutDashboard, LogOut, Globe, HelpCircle, Instagram } from "lucide-react"

const navItems = [
  { label: "Inicio",     href: "/admin",            icon: LayoutDashboard },
  { label: "Normativa",  href: "/admin/normativa",  icon: FileText },
  { label: "Articulos",  href: "/admin/articulos",  icon: BookOpen },
  { label: "Equipo",     href: "/admin/equipo",     icon: Users },
  { label: "FAQ",        href: "/admin/faq",        icon: HelpCircle },
  { label: "Novedades",  href: "/admin/novedades",  icon: Instagram },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
    router.refresh()
  }

  return (
    <aside className="w-56 min-h-screen bg-primary flex flex-col">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-primary-foreground/10">
        <Image
          src="/images/logo-arete.png"
          alt="ARETÉ"
          width={120}
          height={40}
          className="object-contain brightness-0 invert"
        />
        <p className="text-primary-foreground/50 text-[10px] uppercase tracking-widest mt-1">
          Panel de administración
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-accent text-accent-foreground font-medium"
                  : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 py-4 border-t border-primary-foreground/10 flex flex-col gap-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
        >
          <Globe className="w-4 h-4 flex-shrink-0" />
          Ver sitio
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors w-full text-left"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
