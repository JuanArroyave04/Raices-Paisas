import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { type Dish, featuredDishes } from '../../data/dishes'

function buildImageKey(dish: Dish) {
  return `${dish.name}-${dish.image ?? 'fallback'}`
}

type DishArtworkProps = {
  dish: Dish
  imageHidden: boolean
  onImageError: () => void
  variant?: 'card' | 'modal'
}

function DishArtwork({
  dish,
  imageHidden,
  onImageError,
  variant = 'card',
}: DishArtworkProps) {
  const showImage = Boolean(dish.image) && !imageHidden
  const isModal = variant === 'modal'

  return (
    <div
      className={`relative overflow-hidden bg-[#24130d]/70 ring-1 ring-[#fff7e8]/8 ${
        isModal
          ? 'mb-7 h-72 rounded-[1.9rem] shadow-[0_28px_70px_rgba(0,0,0,0.35)]'
          : 'mb-7 h-60 rounded-[1.75rem] shadow-[0_22px_55px_rgba(0,0,0,0.3)]'
      }`}
    >
      {showImage ? (
        <>
          <img
            src={dish.image}
            alt={dish.name}
            className={`h-full w-full object-cover transition duration-700 ease-out ${
              isModal ? 'scale-[1.01]' : 'group-hover:scale-[1.06]'
            }`}
            onError={onImageError}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,10,7,0.05)_0%,rgba(18,10,7,0.16)_30%,rgba(18,10,7,0.5)_100%)]" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f7dfb2]/10 via-transparent to-transparent" />
        </>
      ) : (
        <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_50%_30%,rgba(212,154,58,0.16),transparent_30%),linear-gradient(180deg,rgba(255,247,232,0.04),rgba(36,19,13,0.12))]">
          <div
            className={`relative rounded-full border-[#fff7e8] shadow-xl transition duration-500 ${
              isModal
                ? 'h-36 w-36 border-[14px]'
                : 'h-28 w-28 border-[12px] group-hover:rotate-6 group-hover:scale-105'
            }`}
            style={{ backgroundColor: dish.accent }}
          >
            <div
              className={`absolute rounded-full bg-[#fff7e8]/75 ${
                isModal ? 'left-7 top-7 h-10 w-10' : 'left-5 top-5 h-8 w-8'
              }`}
            />
            <div
              className={`absolute rounded-full bg-[#24130d]/45 ${
                isModal
                  ? 'bottom-7 right-7 h-12 w-12'
                  : 'bottom-5 right-5 h-10 w-10'
              }`}
            />
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-[#fff7e8]/8" />
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl"
        style={{ backgroundColor: `${dish.accent}33` }}
      />
      <div className="pointer-events-none absolute -bottom-10 left-6 h-20 w-20 rounded-full bg-[#d49a3a]/12 blur-2xl" />
    </div>
  )
}

function FeaturedDishes() {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null)
  const [hiddenImages, setHiddenImages] = useState<Record<string, boolean>>({})
  const sectionRef = useRef<HTMLElement | null>(null)
  const titleRef = useRef<HTMLDivElement | null>(null)
  const cardsRef = useRef<HTMLElement[]>([])
  const dishKeys = useMemo(
    () => featuredDishes.map((dish) => buildImageKey(dish)),
    [],
  )

  useEffect(() => {
    const sectionElement = sectionRef.current
    const titleElement = titleRef.current
    const cardElements = cardsRef.current.filter(Boolean)

    if (!sectionElement || !titleElement || cardElements.length === 0) return

    gsap.set([titleElement, ...cardElements], {
      clearProps: 'all',
      opacity: 1,
      y: 0,
    })

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
          overwrite: 'auto',
        },
      })

      timeline.fromTo(
        titleElement,
        { y: 28, opacity: 0.001 },
        { y: 0, opacity: 1, duration: 0.72, immediateRender: false },
      )

      timeline.fromTo(
        cardElements,
        { y: 32, opacity: 0.001 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          immediateRender: false,
        },
        '-=0.32',
      )
    }, sectionElement)

    return () => {
      ctx.revert()
      gsap.set([titleElement, ...cardElements], {
        clearProps: 'opacity,transform',
        opacity: 1,
        y: 0,
      })
    }
  }, [])

  useEffect(() => {
    function closeWithEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedDish(null)
      }
    }

    window.addEventListener('keydown', closeWithEscape)

    return () => {
      window.removeEventListener('keydown', closeWithEscape)
    }
  }, [])

  useEffect(() => {
    const { body } = document
    const previousOverflow = body.style.overflow

    if (selectedDish) {
      body.style.overflow = 'hidden'
    } else {
      body.style.overflow = previousOverflow
    }

    return () => {
      body.style.overflow = previousOverflow
    }
  }, [selectedDish])

  function handleImageError(dish: Dish) {
    const imageKey = buildImageKey(dish)

    setHiddenImages((currentState) => {
      if (currentState[imageKey]) return currentState

      return {
        ...currentState,
        [imageKey]: true,
      }
    })
  }

  return (
    <section
      ref={sectionRef}
      id="platos"
      className="relative overflow-hidden bg-[#24130d] px-4 py-20 text-[#fff7e8] md:px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,154,58,0.18),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(122,31,43,0.35),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div
          ref={titleRef}
          className="mb-12 flex flex-col justify-between gap-6 opacity-100 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.45em] text-[#d49a3a]">
              Platos destacados
            </p>

            <h2 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
              Sabores paisas preparados con alma de tradición.
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#f7dfb2]/75">
            Una selección inicial para construir la carta visual de Raíces
            Paisas con estilo moderno, cálido y gastronómico.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featuredDishes.map((dish, index) => {
            const imageKey = dishKeys[index]
            const imageHidden = hiddenImages[imageKey] ?? false

            return (
              <article
                key={dish.name}
                ref={(element) => {
                  if (element) cardsRef.current[index] = element
                }}
                className="group relative min-h-[540px] overflow-hidden rounded-[2rem] border border-[#fff7e8]/12 bg-[#fff7e8]/7 p-5 opacity-100 shadow-2xl backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-[#d49a3a]/60"
              >
                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition duration-500 group-hover:scale-125"
                  style={{ backgroundColor: `${dish.accent}55` }}
                />

                <div className="relative flex h-full flex-col">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="rounded-full bg-[#24130d]/65 px-4 py-2 text-[0.68rem] font-black uppercase tracking-[0.25em] text-[#d49a3a]">
                      {dish.tag}
                    </span>

                    <span className="text-sm font-black text-[#f7dfb2]">
                      {dish.price}
                    </span>
                  </div>

                  <DishArtwork
                    dish={dish}
                    imageHidden={imageHidden}
                    onImageError={() => handleImageError(dish)}
                    variant="card"
                  />

                  <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] text-[#f7dfb2]/55">
                    {dish.category}
                  </p>

                  <h3 className="text-2xl font-black">{dish.name}</h3>

                  <p className="mt-4 text-sm leading-6 text-[#f7dfb2]/75">
                    {dish.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedDish(dish)}
                    className="mt-auto w-full rounded-full border border-[#fff7e8]/18 px-5 py-3 text-sm font-black text-[#fff7e8] transition duration-300 hover:border-[#d49a3a] hover:bg-[#d49a3a] hover:text-[#24130d]"
                  >
                    Ver detalle
                  </button>

                  <span className="pointer-events-none absolute bottom-0 right-0 text-6xl font-black text-[#fff7e8]/5">
                    0{index + 1}
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {selectedDish && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md">
          <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-[#fff7e8]/15 bg-[#24130d] p-6 text-[#fff7e8] shadow-2xl">
            <div
              className="absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
              style={{ backgroundColor: `${selectedDish.accent}55` }}
            />

            <div className="relative">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="mb-3 text-xs font-black uppercase tracking-[0.35em] text-[#d49a3a]">
                    {selectedDish.tag}
                  </p>

                  <h3 className="text-4xl font-black leading-tight">
                    {selectedDish.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#fff7e8]/20 text-xl font-black transition hover:border-[#d49a3a] hover:bg-[#d49a3a] hover:text-[#24130d]"
                  aria-label="Cerrar detalle"
                >
                  ×
                </button>
              </div>

              <DishArtwork
                dish={selectedDish}
                imageHidden={hiddenImages[buildImageKey(selectedDish)] ?? false}
                onImageError={() => handleImageError(selectedDish)}
                variant="modal"
              />

              <div className="mb-5 flex flex-wrap gap-3">
                <span className="rounded-full bg-[#fff7e8]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#f7dfb2]">
                  {selectedDish.category}
                </span>

                <span className="rounded-full bg-[#d49a3a] px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#24130d]">
                  {selectedDish.price}
                </span>
              </div>

              <p className="text-base leading-8 text-[#f7dfb2]/80">
                {selectedDish.description}
              </p>

              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                className="mt-8 w-full rounded-full bg-[#d49a3a] px-6 py-4 font-black text-[#24130d] transition hover:scale-[1.02]"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default FeaturedDishes
