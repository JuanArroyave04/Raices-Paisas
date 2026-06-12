function PaisaDecorations() {
  return (
    <>
      {/* Montañas de fondo */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 h-48 overflow-hidden opacity-35">
        <div className="absolute bottom-0 left-[-8%] h-44 w-[45%] rounded-t-[100%] bg-[#244d2f]" />
        <div className="absolute bottom-0 left-[20%] h-56 w-[48%] rounded-t-[100%] bg-[#1f3e2a]" />
        <div className="absolute bottom-0 right-[-10%] h-52 w-[52%] rounded-t-[100%] bg-[#2e5a3a]" />
      </div>

      {/* Grano de café */}
      <div className="pointer-events-none absolute left-[48%] top-[18%] z-0 hidden h-10 w-7 rotate-[28deg] rounded-full bg-[#6b351f] shadow-xl lg:block">
        <div className="absolute left-1/2 top-1 h-8 w-[2px] -translate-x-1/2 rounded-full bg-[#d49a3a]/60" />
      </div>

      {/* Hoja */}
      <div className="pointer-events-none absolute right-[10%] top-[23%] z-0 hidden h-14 w-28 rotate-[-18deg] rounded-[100%_0_100%_0] bg-[#244d2f]/80 shadow-xl lg:block">
        <div className="absolute left-4 top-1/2 h-[2px] w-20 -translate-y-1/2 rotate-[-8deg] bg-[#f7dfb2]/35" />
      </div>

      {/* Maíz decorativo */}
      <div className="pointer-events-none absolute bottom-[18%] left-[43%] z-0 hidden h-24 w-10 rotate-[-20deg] rounded-full bg-[#d49a3a]/90 shadow-xl lg:block">
        <div className="absolute left-2 top-3 h-3 w-3 rounded-full bg-[#f7dfb2]/45" />
        <div className="absolute right-2 top-8 h-3 w-3 rounded-full bg-[#f7dfb2]/45" />
        <div className="absolute left-2 top-14 h-3 w-3 rounded-full bg-[#f7dfb2]/45" />
        <div className="absolute right-2 bottom-4 h-3 w-3 rounded-full bg-[#f7dfb2]/45" />
      </div>

      {/* Brillos suaves */}
      <div className="pointer-events-none absolute right-[22%] top-[34%] z-0 h-56 w-56 rounded-full bg-[#d49a3a]/20 blur-3xl" />
      <div className="pointer-events-none absolute left-[8%] bottom-[16%] z-0 h-52 w-52 rounded-full bg-[#7a1f2b]/35 blur-3xl" />
    </>
  )
}

export default PaisaDecorations