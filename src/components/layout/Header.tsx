import { useState } from 'react'

const navigationItems = [
  {
    label: 'Inicio',
    href: '#inicio',
  },
  {
    label: 'Platos',
    href: '#platos',
  },
  {
    label: 'Tradición',
    href: '#tradicion',
  },
  {
    label: 'Contacto',
    href: '#contacto',
  },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="relative z-50 flex items-center justify-between">
      <a href="#inicio" className="text-xl font-black tracking-wide">
        Raíces <span className="text-[#d49a3a]">Paisas</span>
      </a>

      <nav className="hidden items-center gap-8 text-sm font-semibold text-[#fff7e8]/75 md:flex">
        {navigationItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="transition duration-300 hover:text-[#d49a3a]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="hidden md:block">
        <a
          href="#contacto"
          className="inline-flex rounded-full border border-[#f7dfb2]/30 px-5 py-2 text-sm font-bold text-[#f7dfb2] transition duration-300 hover:border-[#d49a3a] hover:bg-[#d49a3a] hover:text-[#24130d]"
        >
          Reservar
        </a>
      </div>

      <button
        type="button"
        aria-label="Abrir menú"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f7dfb2]/25 bg-[#fff7e8]/5 text-[#fff7e8] transition duration-300 hover:border-[#d49a3a] hover:bg-[#d49a3a] hover:text-[#24130d] md:hidden"
      >
        <span className="relative h-4 w-5">
          <span
            className={`absolute left-0 top-0 h-0.5 w-full rounded-full bg-current transition duration-300 ${
              isMenuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`absolute left-0 top-[7px] h-0.5 w-full rounded-full bg-current transition duration-300 ${
              isMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-current transition duration-300 ${
              isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </span>
      </button>

      {isMenuOpen && (
        <div className="absolute left-0 right-0 top-16 z-50 rounded-3xl border border-[#fff7e8]/15 bg-[#24130d]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-2">
            {navigationItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-bold text-[#fff7e8]/80 transition duration-300 hover:bg-[#fff7e8]/10 hover:text-[#d49a3a]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contacto"
            onClick={() => setIsMenuOpen(false)}
            className="mt-4 flex w-full justify-center rounded-full bg-[#d49a3a] px-5 py-3 text-sm font-black text-[#24130d] transition duration-300 hover:scale-[1.02]"
          >
            Reservar
          </a>
        </div>
      )}
    </header>
  )
}

export default Header