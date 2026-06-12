import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const traditionItems = [
  {
    title: 'Montaña y fogón',
    description:
      'Sabores nacidos entre cocina lenta, humo noble y reuniones que convierten la mesa en hogar.',
  },
  {
    title: 'Maíz, café y memoria',
    description:
      'Ingredientes cotidianos que sostienen la identidad paisa y atraviesan generaciones con orgullo.',
  },
  {
    title: 'Abundancia con carácter',
    description:
      'Una propuesta visual cálida y contemporánea para servir tradición con presencia premium.',
  },
]

function Tradition() {
  const [traditionImageHidden, setTraditionImageHidden] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const hasAnimatedRef = useRef(false)
  const showTraditionImage = !traditionImageHidden

  useEffect(() => {
    const sectionElement = sectionRef.current

    if (!sectionElement) return

    const textElements = Array.from(
      sectionElement.querySelectorAll<HTMLElement>('[data-tradition-text]'),
    )
    const visualElement = sectionElement.querySelector<HTMLElement>(
      '[data-tradition-visual]',
    )

    gsap.set(textElements, { clearProps: 'all', opacity: 1, y: 0 })
    if (visualElement) {
      gsap.set(visualElement, { clearProps: 'all', opacity: 1, y: 0, scale: 1 })
    }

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
          { y: 34, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.1,
            immediateRender: false,
          },
        )
      }

      if (visualElement) {
        timeline.fromTo(
          visualElement,
          { y: 30, scale: 0.97, opacity: 0.001 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.9,
            immediateRender: false,
          },
          textElements.length > 0 ? '-=0.42' : 0,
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
      { threshold: 0.22 },
    )

    observer.observe(sectionElement)

    return () => {
      observer.disconnect()
      gsap.killTweensOf(textElements)
      if (visualElement) {
        gsap.killTweensOf(visualElement)
      }
      gsap.set(textElements, { clearProps: 'opacity,transform', opacity: 1, y: 0 })
      if (visualElement) {
        gsap.set(visualElement, {
          clearProps: 'opacity,transform',
          opacity: 1,
          y: 0,
          scale: 1,
        })
      }
    }
  }, [])

  return (
    <section
      id="tradicion"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1b0f0a] px-4 py-24 text-[#fff7e8] md:px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_25%,rgba(212,154,58,0.18),transparent_30%),radial-gradient(circle_at_76%_26%,rgba(122,31,43,0.28),transparent_34%),radial-gradient(circle_at_70%_82%,rgba(36,77,47,0.22),transparent_32%),linear-gradient(180deg,#24130d_0%,#1b0f0a_100%)]" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 opacity-80">
        <div className="absolute bottom-0 left-[-8%] h-28 w-[36%] rounded-t-[100%] bg-[#21412b]" />
        <div className="absolute bottom-0 left-[16%] h-40 w-[40%] rounded-t-[100%] bg-[#2d5738]" />
        <div className="absolute bottom-0 left-[44%] h-52 w-[36%] rounded-t-[100%] bg-[#193320]" />
        <div className="absolute bottom-0 right-[-10%] h-32 w-[34%] rounded-t-[100%] bg-[#23452d]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <article className="relative">
          <p
            data-tradition-text
            className="mb-4 text-xs font-black uppercase tracking-[0.45em] text-[#d49a3a]"
          >
            Nuestra tradición
          </p>

          <h2
            data-tradition-text
            className="max-w-3xl text-4xl font-black leading-tight md:text-6xl"
          >
            Antioquia servida con fuego lento, memoria y diseño contemporáneo.
          </h2>

          <p
            data-tradition-text
            className="mt-6 max-w-2xl text-base leading-8 text-[#f7dfb2]/75 md:text-lg"
          >
            Raíces Paisas toma la calidez de la cocina antioqueña y la convierte
            en una escena visual: montañas, café, maíz y fogón alrededor de una
            mesa que se siente cercana, abundante y elegante.
          </p>

          <div data-tradition-text className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#fff7e8]/15 bg-[#fff7e8]/8 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#f7dfb2]">
              Maíz
            </span>
            <span className="rounded-full border border-[#fff7e8]/15 bg-[#fff7e8]/8 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#f7dfb2]">
              Café
            </span>
            <span className="rounded-full border border-[#fff7e8]/15 bg-[#fff7e8]/8 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#f7dfb2]">
              Fogón
            </span>
          </div>

          <div className="mt-10 grid gap-4">
            {traditionItems.map((item, index) => (
              <div
                key={item.title}
                data-tradition-text
                className="rounded-[1.7rem] border border-[#fff7e8]/12 bg-[#fff7e8]/7 p-5 shadow-xl backdrop-blur-md"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d49a3a] text-sm font-black text-[#24130d]">
                    0{index + 1}
                  </span>

                  <h3 className="text-xl font-black">{item.title}</h3>
                </div>

                <p className="text-sm leading-7 text-[#f7dfb2]/72">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </article>

        <aside
          data-tradition-visual
          className="relative min-h-[560px] overflow-hidden rounded-[2.5rem] border border-[#fff7e8]/14 bg-[#fff7e8]/7 p-6 shadow-2xl backdrop-blur-md"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_26%,rgba(212,154,58,0.22),transparent_28%),radial-gradient(circle_at_75%_22%,rgba(122,31,43,0.26),transparent_24%),radial-gradient(circle_at_56%_78%,rgba(36,77,47,0.24),transparent_28%)]" />

          <div className="relative flex h-full min-h-[500px] flex-col justify-between">
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full bg-[#244d2f] px-5 py-3 text-sm font-black shadow-xl">
                Antioquia
              </span>

              <span className="rounded-full border border-[#f7dfb2]/25 px-5 py-3 text-sm font-black text-[#f7dfb2]">
                Tradición viva
              </span>
            </div>

            <div className="relative mx-auto flex w-full max-w-[32rem] flex-1 items-center justify-center py-8">
              <div className="absolute top-6 left-4 h-20 w-20 rounded-full bg-[#d49a3a]/16 blur-2xl" />
              <div className="absolute right-6 top-12 h-24 w-24 rounded-full bg-[#7a1f2b]/18 blur-2xl" />

              <div className="absolute bottom-8 left-0 right-0 h-28">
                <div className="absolute bottom-0 left-[6%] h-16 w-[28%] rounded-t-[100%] bg-[#244d2f]" />
                <div className="absolute bottom-0 left-[28%] h-24 w-[30%] rounded-t-[100%] bg-[#2f5c3b]" />
                <div className="absolute bottom-0 right-[8%] h-20 w-[30%] rounded-t-[100%] bg-[#1d3824]" />
              </div>

              <div className="relative mx-auto flex h-80 w-80 items-center justify-center rounded-[2.25rem] bg-[#f7dfb2]/10 p-4 shadow-[0_35px_90px_rgba(0,0,0,0.45)]">
                <div className="absolute left-6 top-10 h-20 w-12 rounded-full bg-[#3d2417]/80 blur-xl" />
                <div className="absolute right-5 top-16 h-16 w-16 rounded-full bg-[#d49a3a]/30 blur-xl" />

                {showTraditionImage ? (
                  <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-[#fff7e8]/35 shadow-[0_18px_60px_rgba(0,0,0,0.32)] ring-1 ring-[#d49a3a]/20">
                    <img
                      src="/images/tradition/tradicion-comida-paisa.jpg"
                      alt="Comida paisa tradicional servida en mesa"
                      className="h-full w-full object-cover"
                      onError={() => setTraditionImageHidden(true)}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,223,178,0.12)_0%,rgba(36,19,13,0.06)_40%,rgba(36,19,13,0.34)_100%)]" />
                    <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#fff7e8]/12 via-transparent to-transparent" />
                  </div>
                ) : (
                  <div className="relative h-full w-full overflow-hidden rounded-full border-[16px] border-[#fff7e8] bg-[#3b2418] shadow-inner">
                    <div className="absolute left-[18%] top-[20%] h-24 w-24 rounded-full bg-[#d49a3a]" />
                    <div className="absolute right-[16%] top-[24%] h-20 w-24 rounded-[45%] bg-[#7a1f2b]" />
                    <div className="absolute bottom-[18%] left-[22%] h-24 w-24 rounded-[55%_45%_55%_45%] bg-[#244d2f]" />
                    <div className="absolute bottom-[18%] right-[20%] h-20 w-20 rounded-full bg-[#fff7e8]" />
                    <div className="absolute left-[38%] top-[45%] h-14 w-28 rotate-6 rounded-2xl bg-[#c98232]" />
                    <div className="absolute left-[41%] top-[16%] h-10 w-10 rounded-full bg-[#fff7e8]/80" />
                  </div>
                )}

                <div className="absolute bottom-5 left-1/2 h-8 w-40 -translate-x-1/2 rounded-full bg-black/35 blur-2xl" />
              </div>

              <div className="absolute left-4 top-[26%] rounded-[1.5rem] border border-[#fff7e8]/12 bg-[#24130d]/70 px-4 py-3 backdrop-blur-md">
                <p className="text-[0.65rem] font-black uppercase tracking-[0.3em] text-[#d49a3a]">
                  Café
                </p>
                <p className="mt-1 text-sm font-black">Aroma de montaña</p>
              </div>

              <div className="absolute bottom-14 right-3 rounded-[1.5rem] border border-[#fff7e8]/12 bg-[#24130d]/70 px-4 py-3 backdrop-blur-md">
                <p className="text-[0.65rem] font-black uppercase tracking-[0.3em] text-[#d49a3a]">
                  Maíz
                </p>
                <p className="mt-1 text-sm font-black">Base de la casa</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-[#24130d]/55 p-4">
                <p className="text-2xl font-black text-[#d49a3a]">100%</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-[#f7dfb2]/65">
                  Paisa
                </p>
              </div>

              <div className="rounded-3xl bg-[#24130d]/55 p-4">
                <p className="text-2xl font-black text-[#d49a3a]">3</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-[#f7dfb2]/65">
                  Ingredientes clave
                </p>
              </div>

              <div className="rounded-3xl bg-[#24130d]/55 p-4">
                <p className="text-2xl font-black text-[#d49a3a]">1</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-[#f7dfb2]/65">
                  Misma raíz
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Tradition
