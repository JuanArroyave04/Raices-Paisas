import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Header from '../layout/Header'
import PaisaPlate from '../food/PaisaPlate'
import PaisaDecorations from '../decor/PaisaDecorations'
import { featuredDishes } from '../../data/dishes'

function Hero() {
  const [heroImageHidden, setHeroImageHidden] = useState(false)
  const heroRef = useRef<HTMLElement | null>(null)
  const titleRef = useRef<HTMLHeadingElement | null>(null)
  const textRef = useRef<HTMLParagraphElement | null>(null)
  const buttonsRef = useRef<HTMLDivElement | null>(null)
  const plateRef = useRef<HTMLDivElement | null>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  const mainDish = featuredDishes[0]
  const sideDish = featuredDishes[1]
  const drink = featuredDishes[2]
  const showHeroImage = !heroImageHidden

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })

      gsap.from(textRef.current, {
        y: 35,
        opacity: 0,
        duration: 0.9,
        delay: 0.25,
        ease: 'power3.out',
      })

      gsap.from(buttonsRef.current, {
        y: 35,
        opacity: 0,
        duration: 0.9,
        delay: 0.45,
        ease: 'power3.out',
      })

      gsap.from(plateRef.current, {
        scale: 0.82,
        rotate: -8,
        opacity: 0,
        duration: 1.1,
        delay: 0.25,
        ease: 'back.out(1.6)',
      })

      gsap.from(cardsRef.current, {
        y: 35,
        opacity: 0,
        stagger: 0.16,
        duration: 0.8,
        delay: 0.7,
        ease: 'power3.out',
      })

      gsap.to(plateRef.current, {
        y: -10,
        rotate: 1.5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <main className="min-h-screen overflow-hidden bg-[#24130d] text-[#fff7e8]">
      <section
        id="inicio"
        ref={heroRef}
        className="relative min-h-screen px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,154,58,0.28),transparent_32%),radial-gradient(circle_at_20%_80%,rgba(122,31,43,0.55),transparent_38%),linear-gradient(135deg,#24130d_0%,#3a1712_45%,#7a1f2b_100%)]" />

        <div className="absolute left-8 top-24 h-32 w-32 rounded-full border border-[#f7dfb2]/20 bg-[#f7dfb2]/5 blur-sm" />
        <div className="absolute bottom-16 right-12 h-44 w-44 rounded-full border border-[#d49a3a]/30 bg-[#d49a3a]/10 blur-sm" />

        <PaisaDecorations />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-24px)] max-w-7xl flex-col overflow-hidden rounded-[1.5rem] border border-[#fff7e8]/15 bg-[#fff7e8]/5 p-5 shadow-2xl backdrop-blur-md sm:rounded-[2rem] md:min-h-[calc(100vh-48px)] md:p-6">
          <Header />

          <div className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:py-14">
            <article className="relative z-10">
              <p className="mb-4 text-[0.68rem] font-bold uppercase tracking-[0.38em] text-[#d49a3a] sm:text-sm sm:tracking-[0.45em]">
                Cocina típica antioqueña
              </p>

              <h1
                ref={titleRef}
                className="max-w-3xl text-[2.55rem] font-black leading-[0.98] tracking-tight sm:text-5xl md:text-7xl"
              >
                El sabor de Antioquia servido en tu mesa.
              </h1>

              <p
                ref={textRef}
                className="mt-5 max-w-xl text-sm leading-7 text-[#f7dfb2]/80 sm:text-base md:mt-7 md:text-lg md:leading-8"
              >
                Una experiencia gastronómica inspirada en la bandeja paisa, la
                arepa antioqueña, el café de montaña y la tradición familiar.
              </p>

              <div
                ref={buttonsRef}
                className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-10 md:gap-4"
              >
                <a
                  href="#platos"
                  className="inline-flex justify-center rounded-full bg-[#d49a3a] px-7 py-3.5 text-sm font-black text-[#24130d] shadow-xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:scale-[1.02] md:px-8 md:py-4 md:text-base"
                >
                  Ver menú paisa
                </a>

                <a
                  href="#tradicion"
                  className="inline-flex justify-center rounded-full border border-[#fff7e8]/25 px-7 py-3.5 text-sm font-black text-[#fff7e8] transition duration-300 hover:-translate-y-1 hover:border-[#f7dfb2] hover:bg-[#fff7e8]/10 md:px-8 md:py-4 md:text-base"
                >
                  Nuestra tradición
                </a>
              </div>
            </article>

            <aside className="relative flex min-h-[330px] items-center justify-center pt-4 sm:min-h-[380px] md:min-h-[460px]">
              <div
                ref={(el) => {
                  if (el) cardsRef.current[0] = el
                }}
                className="absolute right-4 top-2 z-20 rounded-full bg-[#244d2f] px-4 py-2 text-xs font-black shadow-xl sm:right-12 md:right-20 md:top-4 md:px-5 md:py-3 md:text-sm"
              >
                {drink.name}
              </div>

              <div
                ref={(el) => {
                  if (el) cardsRef.current[1] = el
                }}
                className="absolute left-0 top-16 z-30 max-w-[160px] rounded-2xl border border-[#fff7e8]/15 bg-[#fff7e8]/10 px-4 py-3 shadow-xl backdrop-blur-md sm:top-20 md:top-24 md:max-w-[190px] md:rounded-3xl md:px-5 md:py-4"
              >
                <p className="text-[0.62rem] uppercase tracking-[0.25em] text-[#d49a3a] md:text-xs md:tracking-[0.3em]">
                  {mainDish.tag}
                </p>
                <p className="mt-1 text-sm font-black md:text-base">
                  {mainDish.name}
                </p>
              </div>

              <div
                ref={(el) => {
                  if (el) cardsRef.current[2] = el
                }}
                className="absolute bottom-8 right-0 z-30 max-w-[175px] rounded-2xl border border-[#fff7e8]/15 bg-[#fff7e8]/10 px-4 py-3 shadow-xl backdrop-blur-md sm:bottom-12 md:bottom-16 md:max-w-[210px] md:rounded-3xl md:px-5 md:py-4"
              >
                <p className="text-[0.62rem] uppercase tracking-[0.25em] text-[#d49a3a] md:text-xs md:tracking-[0.3em]">
                  {sideDish.tag}
                </p>
                <p className="mt-1 text-sm font-black md:text-base">
                  {sideDish.name}
                </p>
              </div>

              <div ref={plateRef} className="relative z-10">
                <div className="relative flex h-[18rem] w-[18rem] items-center justify-center sm:h-[21rem] sm:w-[21rem] md:h-[26rem] md:w-[26rem]">
                  <div className="absolute inset-0 rounded-full bg-[#f7dfb2]/8 blur-3xl" />

                  <div className="relative h-full w-full overflow-hidden rounded-full border-[10px] border-[#f7dfb2]/85 bg-[#3b2418] p-2 shadow-[0_35px_100px_rgba(0,0,0,0.5)] ring-1 ring-[#d49a3a]/30 md:border-[14px]">
                    {showHeroImage ? (
                      <>
                        <img
                          src="/images/hero/hero-bandeja-paisa.jpg"
                          alt="Bandeja paisa servida en plato tradicional"
                          className="h-full w-full rounded-full object-cover"
                          onError={() => setHeroImageHidden(true)}
                        />
                        <div className="absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgba(247,223,178,0.14)_0%,rgba(36,19,13,0.08)_38%,rgba(36,19,13,0.38)_100%)]" />
                        <div className="absolute inset-x-0 top-0 h-24 rounded-t-full bg-gradient-to-b from-[#fff7e8]/18 via-transparent to-transparent" />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-full">
                        <PaisaPlate />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="absolute bottom-5 left-1/2 h-12 w-56 -translate-x-1/2 rounded-full bg-black/35 blur-2xl md:bottom-2 md:h-16 md:w-72" />
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Hero
