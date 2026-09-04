export default function Journeys() {
  return <div className="relative w-screen h-screen overflow-hidden bg-bg px-[6vw] py-[6vh] font-body text-text">
    <div className="absolute right-0 top-0 h-[29vh] w-[22vw] rounded-bl-[100%] bg-accent/70" />
    <div className="absolute bottom-0 left-0 h-[19vh] w-[18vw] rounded-tr-[100%] bg-[#F28A3C]/80" />
    <div className="relative z-10 flex items-end justify-between">
      <div><div className="font-bold text-[1.5vw] uppercase tracking-[0.18em] text-[#D66A24]">01 · Experience</div><h1 className="mt-[1.5vh] font-display text-[4.5vw] leading-[1] tracking-[-0.025em]">One brand. Two customer journeys.</h1></div>
      <div className="font-display text-[7vw] leading-none text-primary/12">02</div>
    </div>
    <div className="relative z-10 mt-[8vh] grid grid-cols-2 gap-[3vw]">
      <section className="relative min-h-[53vh] overflow-hidden rounded-[2.4vw] bg-primary p-[3.2vw] text-[#FFF8E9] shadow-[0_2vh_4vh_rgba(18,63,43,0.16)]">
        <div className="font-display text-[2.7vw] text-accent">Catering</div><div className="mt-[2.5vh] h-[0.5vh] w-[5vw] bg-accent"></div>
        <p className="mt-[4vh] text-[2.15vw] leading-[1.35]">Catering: explore the brand, plan an event, and request a tailored quote</p>
        <div className="absolute bottom-[3.2vw] left-[3.2vw] right-[3.2vw] border-t border-[#FFF8E9]/25 pt-[2.5vh] text-[1.5vw] font-bold uppercase tracking-[0.14em] text-accent">Quote journey</div>
      </section>
      <section className="relative min-h-[53vh] overflow-hidden rounded-[2.4vw] border-[0.35vw] border-primary bg-[#FFF8E9] p-[3vw] shadow-[0_2vh_4vh_rgba(18,63,43,0.10)]">
        <div className="font-display text-[2.7vw] text-primary">Delivery</div><div className="mt-[2.5vh] h-[0.5vh] w-[5vw] bg-[#F28A3C]"></div>
        <p className="mt-[3vh] text-[2vw] leading-[1.3]">Delivery: browse five live smoothies, customize each drink, and build an order</p>
        <div className="mt-[3vh] space-y-[1.5vh] border-t border-primary/20 pt-[2.5vh] text-[2vw] font-bold leading-[1.25] text-primary"><p>A shared jungle-green, cream, yellow, and orange visual language</p><p>Responsive navigation connects both experiences</p></div>
      </section>
    </div>
  </div>;
}