function PaisaPlate() {
  return (
    <div className="relative h-64 w-64 rounded-full bg-[#f7dfb2] p-4 shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:h-72 sm:w-72 md:h-96 md:w-96 md:p-5">
      <div className="relative h-full w-full overflow-hidden rounded-full border-[14px] border-[#fff7e8] bg-[#3b2418] shadow-inner md:border-[18px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,247,232,0.08),transparent_42%)]" />

        <div className="absolute left-[17%] top-[14%] h-20 w-24 rotate-[-12deg] rounded-[45%] bg-[#fff1ce] shadow-inner md:h-28 md:w-32">
          <div className="absolute left-5 top-4 h-2 w-10 rounded-full bg-white/40" />
          <div className="absolute bottom-5 right-5 h-2 w-8 rounded-full bg-[#d8c28f]/40" />
        </div>

        <div className="absolute right-[15%] top-[16%] h-20 w-24 rotate-[10deg] rounded-[42%] bg-[#7a1f2b] shadow-inner md:h-28 md:w-32">
          <div className="absolute left-6 top-6 h-4 w-4 rounded-full bg-[#4b130f]/45" />
          <div className="absolute bottom-7 right-7 h-5 w-5 rounded-full bg-[#4b130f]/35" />
        </div>

        <div className="absolute bottom-[18%] left-[18%] h-20 w-20 rotate-[-18deg] rounded-[55%_45%_55%_45%] bg-[#244d2f] shadow-inner md:h-28 md:w-28">
          <div className="absolute left-4 top-4 h-12 w-12 rounded-full bg-[#80a95a] md:left-5 md:top-5 md:h-14 md:w-14" />
          <div className="absolute left-7 top-7 h-7 w-7 rounded-full bg-[#d49a3a]/80 md:left-8 md:top-8 md:h-8 md:w-8" />
        </div>

        <div className="absolute bottom-[16%] right-[17%] h-20 w-20 rotate-[8deg] rounded-full bg-[#fff7e8] shadow-inner md:h-28 md:w-28">
          <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d49a3a] shadow-md md:h-10 md:w-10" />
        </div>

        <div className="absolute left-[38%] top-[43%] h-14 w-24 rotate-[8deg] rounded-[1.2rem] bg-[#c98232] shadow-lg md:h-16 md:w-28">
          <div className="absolute left-3 top-2 h-9 w-3 rounded-full bg-[#f3c36b] md:h-11 md:w-4" />
          <div className="absolute left-9 top-2 h-9 w-3 rounded-full bg-[#f3c36b] md:left-10 md:h-11 md:w-4" />
          <div className="absolute right-4 top-2 h-9 w-3 rounded-full bg-[#f3c36b] md:h-11 md:w-4" />
        </div>

        <div className="absolute bottom-[37%] left-[8%] h-12 w-12 rounded-full bg-[#e0ad43] shadow-md md:h-16 md:w-16">
          <div className="absolute left-3 top-3 h-2 w-6 rounded-full bg-white/20 md:h-3 md:w-7" />
        </div>

        <div className="absolute bottom-[37%] right-[8%] h-10 w-20 rotate-[-20deg] rounded-full bg-[#f0b333] shadow-md md:h-12 md:w-24">
          <div className="absolute inset-x-4 top-3 h-2 rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  )
}

export default PaisaPlate