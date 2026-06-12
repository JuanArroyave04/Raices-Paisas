import { useEffect, useRef, useState, type FormEvent } from 'react'
import gsap from 'gsap'

const contactDetails = [
  {
    label: 'Horario',
    value: 'Martes a domingo, 12:00 m. a 10:00 p. m.',
  },
  {
    label: 'Ubicación',
    value: 'Medellín, Antioquia. Punto gastronómico en preparación.',
  },
  {
    label: 'WhatsApp',
    value: 'Canal de reservas habilitado próximamente.',
  },
  {
    label: 'Atención',
    value: 'Te ayudamos a coordinar mesas familiares y celebraciones especiales.',
  },
]

const dishOptions = [
  'Bandeja paisa',
  'Arepa antioqueña',
  'Café de montaña',
  'Mondongo paisa',
  'Quiero recomendaciones',
]

function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const hasAnimatedRef = useRef(false)

  useEffect(() => {
    const sectionElement = sectionRef.current

    if (!sectionElement) return

    const textElements = Array.from(
      sectionElement.querySelectorAll<HTMLElement>('[data-contact-text]'),
    )
    const cardElements = Array.from(
      sectionElement.querySelectorAll<HTMLElement>('[data-contact-card]'),
    )

    gsap.set([...textElements, ...cardElements], {
      clearProps: 'all',
      opacity: 1,
      y: 0,
    })

    const runAnimation = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true

      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
          overwrite: 'auto',
        },
      })

      if (textElements.length > 0) {
        timeline.fromTo(
          textElements,
          { y: 30, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.76,
            stagger: 0.1,
            immediateRender: false,
          },
        )
      }

      if (cardElements.length > 0) {
        timeline.fromTo(
          cardElements,
          { y: 34, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.82,
            stagger: 0.12,
            immediateRender: false,
          },
          textElements.length > 0 ? '-=0.34' : 0,
        )
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.18 },
    )

    observer.observe(sectionElement)

    return () => {
      observer.disconnect()
      gsap.killTweensOf([...textElements, ...cardElements])
      gsap.set([...textElements, ...cardElements], {
        clearProps: 'opacity,transform',
        opacity: 1,
        y: 0,
      })
    }
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#120a07] px-4 py-24 text-[#fff7e8] md:px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(212,154,58,0.16),transparent_28%),radial-gradient(circle_at_82%_26%,rgba(122,31,43,0.28),transparent_34%),radial-gradient(circle_at_74%_78%,rgba(36,77,47,0.18),transparent_28%),linear-gradient(180deg,#1b0f0a_0%,#120a07_100%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p
            data-contact-text
            className="mb-4 text-xs font-black uppercase tracking-[0.45em] text-[#d49a3a]"
          >
            Reserva y contacto
          </p>

          <h2
            data-contact-text
            className="text-4xl font-black leading-tight md:text-6xl"
          >
            Reserva una mesa con sabor paisa.
          </h2>

          <p
            data-contact-text
            className="mt-6 max-w-2xl text-base leading-8 text-[#f7dfb2]/75 md:text-lg"
          >
            Cuéntanos cómo imaginas tu visita y preparamos una experiencia
            cálida, abundante y pensada para compartir alrededor de la mesa.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <form
            data-contact-card
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-[2.25rem] border border-[#fff7e8]/12 bg-[#fff7e8]/7 p-6 shadow-2xl backdrop-blur-md md:p-8"
          >
            <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-[#d49a3a]/10 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-44 w-44 rounded-full bg-[#7a1f2b]/15 blur-3xl" />

            <div className="relative">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-bold text-[#f7dfb2]"
                  >
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full rounded-2xl border border-[#fff7e8]/12 bg-[#24130d]/70 px-4 py-3 text-[#fff7e8] outline-none transition placeholder:text-[#f7dfb2]/35 focus:border-[#d49a3a]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-sm font-bold text-[#f7dfb2]"
                  >
                    Teléfono
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="Tu número"
                    className="w-full rounded-2xl border border-[#fff7e8]/12 bg-[#24130d]/70 px-4 py-3 text-[#fff7e8] outline-none transition placeholder:text-[#f7dfb2]/35 focus:border-[#d49a3a]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-party-size"
                    className="mb-2 block text-sm font-bold text-[#f7dfb2]"
                  >
                    Número de personas
                  </label>
                  <input
                    id="contact-party-size"
                    name="partySize"
                    type="number"
                    min="1"
                    placeholder="Ej. 4"
                    className="w-full rounded-2xl border border-[#fff7e8]/12 bg-[#24130d]/70 px-4 py-3 text-[#fff7e8] outline-none transition placeholder:text-[#f7dfb2]/35 focus:border-[#d49a3a]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-dish"
                    className="mb-2 block text-sm font-bold text-[#f7dfb2]"
                  >
                    Plato de interés
                  </label>
                  <select
                    id="contact-dish"
                    name="dish"
                    defaultValue=""
                    className="w-full rounded-2xl border border-[#fff7e8]/12 bg-[#24130d]/70 px-4 py-3 text-[#fff7e8] outline-none transition focus:border-[#d49a3a]"
                  >
                    <option value="" disabled className="bg-[#24130d] text-[#f7dfb2]/60">
                      Selecciona una opción
                    </option>
                    {dishOptions.map((dish) => (
                      <option
                        key={dish}
                        value={dish}
                        className="bg-[#24130d] text-[#fff7e8]"
                      >
                        {dish}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-bold text-[#f7dfb2]"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Cuéntanos si celebras algo especial o qué experiencia te gustaría vivir."
                  className="w-full resize-none rounded-[1.6rem] border border-[#fff7e8]/12 bg-[#24130d]/70 px-4 py-3 text-[#fff7e8] outline-none transition placeholder:text-[#f7dfb2]/35 focus:border-[#d49a3a]"
                />
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex justify-center rounded-full bg-[#d49a3a] px-7 py-4 text-sm font-black text-[#24130d] shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:scale-[1.01]"
                >
                  Reservar mesa
                </button>

                <p className="text-sm leading-6 text-[#f7dfb2]/62">
                  No se enviará al backend todavía. Preparamos la solicitud en
                  esta interfaz.
                </p>
              </div>

              {isSubmitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 rounded-[1.5rem] border border-[#d49a3a]/35 bg-[#d49a3a]/10 px-4 py-4 text-sm leading-6 text-[#fff7e8]"
                >
                  Reserva preparada. Ya tenemos tus datos listos para conectar
                  este formulario con el canal de atención.
                </div>
              ) : null}
            </div>
          </form>

          <aside
            data-contact-card
            className="relative overflow-hidden rounded-[2.25rem] border border-[#fff7e8]/12 bg-[#fff7e8]/7 p-6 shadow-2xl backdrop-blur-md md:p-8"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_18%,rgba(212,154,58,0.18),transparent_24%),radial-gradient(circle_at_25%_76%,rgba(36,77,47,0.16),transparent_24%)]" />

            <div className="relative flex h-full flex-col">
              <div>
                <span className="rounded-full border border-[#fff7e8]/15 bg-[#24130d]/55 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-[#d49a3a]">
                  Atención cercana
                </span>

                <h3 className="mt-6 text-3xl font-black leading-tight">
                  Una mesa lista para encuentros, antojos y celebraciones.
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#f7dfb2]/72">
                  Diseñamos este punto de contacto para que la experiencia se
                  sienta tan cuidada como el primer plato que llega a la mesa.
                </p>
              </div>

              <div className="mt-8 grid gap-4">
                {contactDetails.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.5rem] border border-[#fff7e8]/10 bg-[#24130d]/50 p-4"
                  >
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-[#d49a3a]">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#f7dfb2]/78">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="#"
                className="mt-8 inline-flex justify-center rounded-full border border-[#d49a3a]/45 bg-[#d49a3a]/12 px-6 py-4 text-sm font-black text-[#f7dfb2] transition duration-300 hover:-translate-y-1 hover:border-[#d49a3a] hover:bg-[#d49a3a] hover:text-[#24130d]"
              >
                Abrir WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Contact
