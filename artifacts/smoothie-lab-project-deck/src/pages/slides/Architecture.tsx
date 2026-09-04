export default function Architecture() {
  return <div className="relative w-screen h-screen overflow-hidden bg-bg px-[5.5vw] py-[5.5vh] font-body text-text">
    <div className="absolute inset-x-0 bottom-0 h-[2.2vh] bg-accent" />
    <div className="flex items-start justify-between"><div><div className="font-bold text-[1.5vw] uppercase tracking-[0.18em] text-[#D66A24]">03 · Foundation</div><h1 className="mt-[1.5vh] font-display text-[4.35vw] tracking-[-0.025em]">A practical commerce architecture</h1></div><div className="rounded-full border-[0.2vw] border-primary px-[1.5vw] py-[1.2vh] text-[1.5vw] font-bold uppercase tracking-[0.12em]">Card-safe by design</div></div>
    <div className="mt-[7vh] grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-[1.6vw]">
      <div className="rounded-[2vw] bg-primary p-[2.4vw] text-[#FFF8E9] shadow-[0_1.5vh_3vh_rgba(18,63,43,0.14)]"><div className="font-display text-[2.5vw] text-accent">React + Vite</div><p className="mt-[2vh] text-[2vw] leading-[1.3]">React + Vite frontend for catering and ordering</p></div>
      <div className="font-display text-[3.2vw] text-[#D66A24]">→</div>
      <div className="rounded-[2vw] border-[0.25vw] border-primary bg-[#FFF8E9] p-[2.4vw] shadow-[0_1.5vh_3vh_rgba(18,63,43,0.10)]"><div className="font-display text-[2.5vw]">Express API</div><p className="mt-[2vh] text-[2vw] leading-[1.3]">Express API provides quote and commerce endpoints</p></div>
      <div className="font-display text-[3.2vw] text-[#D66A24]">→</div>
      <div className="rounded-[2vw] bg-[#F28A3C] p-[2.4vw] text-primary shadow-[0_1.5vh_3vh_rgba(18,63,43,0.14)]"><div className="font-display text-[2.5vw]">Shopify</div><p className="mt-[2vh] text-[2vw] leading-[1.3]">Shopify remains the source of truth for products, inventory, carts, checkout, and orders</p></div>
    </div>
    <div className="mt-[5vh] grid grid-cols-2 gap-[2vw]">
      <div className="flex items-center gap-[1.5vw] rounded-[1.5vw] bg-primary/8 px-[2vw] py-[2vh]"><div className="font-display text-[3.3vw] text-primary/30">DB</div><p className="text-[2vw] font-bold">PostgreSQL persists catering quote requests</p></div>
      <div className="flex items-center gap-[1.5vw] rounded-[1.5vw] bg-accent px-[2vw] py-[2vh]"><div className="font-display text-[3.3vw] text-primary/30">$</div><p className="text-[2vw] font-bold">The app never handles card details</p></div>
    </div>
  </div>;
}