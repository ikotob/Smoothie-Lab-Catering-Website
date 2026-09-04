const base = import.meta.env.BASE_URL;
export default function Launch() {
  return <div className="relative w-screen h-screen overflow-hidden bg-primary px-[6vw] py-[6vh] font-body text-[#FFF8E9]">
    <div className="absolute right-0 top-0 h-[34vh] w-[24vw] rounded-bl-[100%] bg-accent" />
    <div className="absolute right-[7vw] top-[8vh] rotate-6 rounded-[2vw] bg-[#FFF8E9] p-[1.4vw] shadow-[0_2vh_4vh_rgba(0,0,0,0.18)]"><img src={base + 'smoothie-lab-logo.png'} crossOrigin="anonymous" alt="Smoothie Lab" className="h-[15vh] w-auto" /></div>
    <div className="relative z-10 w-[72vw]"><div className="font-bold text-[1.5vw] uppercase tracking-[0.18em] text-accent">05 · Launch</div><h1 className="mt-[1.5vh] font-display text-[4.6vw] leading-[1] tracking-[-0.025em]">Ready for the final launch steps</h1></div>
    <div className="relative z-10 mt-[7vh] grid w-[84vw] grid-cols-5 gap-[1.2vw]">
      <div className="rounded-[1.5vw] bg-[#FFF8E9]/8 p-[1.5vw] ring-[0.12vw] ring-[#FFF8E9]/20"><div className="font-display text-[2.5vw] text-accent">01</div><p className="mt-[2vh] text-[2vw] leading-[1.25]">Publishing failure traced to an undeclared React Query dependency</p></div>
      <div className="rounded-[1.5vw] bg-[#FFF8E9]/8 p-[1.5vw] ring-[0.12vw] ring-[#FFF8E9]/20"><div className="font-display text-[2.5vw] text-accent">02</div><p className="mt-[2vh] text-[2vw] leading-[1.25]">Dependency and lockfile corrected; clean production build now succeeds</p></div>
      <div className="rounded-[1.5vw] bg-[#FFF8E9]/8 p-[1.5vw] ring-[0.12vw] ring-[#FFF8E9]/20"><div className="font-display text-[2.5vw] text-[#F28A3C]">03</div><p className="mt-[2vh] text-[2vw] leading-[1.25]">Activate a Shopify plan and payment gateway</p></div>
      <div className="rounded-[1.5vw] bg-[#FFF8E9]/8 p-[1.5vw] ring-[0.12vw] ring-[#FFF8E9]/20"><div className="font-display text-[2.5vw] text-[#F28A3C]">04</div><p className="mt-[2vh] text-[2vw] leading-[1.25]">Configure local-delivery zones and rates</p></div>
      <div className="rounded-[1.5vw] bg-accent p-[1.5vw] text-primary"><div className="font-display text-[2.5vw]">05</div><p className="mt-[2vh] text-[2vw] font-bold leading-[1.25]">Publish the corrected build and begin accepting orders</p></div>
    </div>
    <div className="absolute bottom-[5vh] left-[6vw] h-[0.4vh] w-[50vw] bg-accent"></div><div className="absolute bottom-[3.7vh] right-[6vw] text-[1.5vw] font-bold uppercase tracking-[0.16em] text-accent">Smoothie Lab · launch path</div>
  </div>;
}