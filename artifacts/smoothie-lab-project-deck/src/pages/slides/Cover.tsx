const base = import.meta.env.BASE_URL;
export default function Cover() {
  return <div className="relative w-screen h-screen overflow-hidden bg-primary font-body">
    <img src={base + 'smoothie-hero.jpg'} crossOrigin="anonymous" alt="Colorful smoothies framed by tropical foliage" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-r from-[#123F2B]/95 via-[#123F2B]/72 to-[#123F2B]/10" />
    <div className="absolute left-[5.5vw] top-[7vh] flex items-center gap-[1.3vw]">
      <img src={base + 'smoothie-lab-logo.png'} crossOrigin="anonymous" alt="Smoothie Lab" className="h-[11vh] w-auto rounded-[1.2vw] bg-bg/95 p-[1vh]" />
      <div className="font-display text-[1.65vw] uppercase tracking-[0.22em] text-accent">Project overview</div>
    </div>
    <div className="absolute left-[5.5vw] top-[33vh] w-[54vw]">
      <h1 className="font-display text-[6.6vw] leading-[0.92] tracking-[-0.035em] text-[#FFF8E9]">Smoothie Lab Catering</h1>
      <p className="mt-[4vh] w-[50vw] text-[2.05vw] leading-[1.35] text-[#FFF8E9]/90">A playful, production-ready catering and delivery experience—from custom quote to Shopify checkout.</p>
    </div>
    <div className="absolute bottom-[5.5vh] left-[5.5vw] flex items-center gap-[1vw] text-[1.5vw] font-bold uppercase tracking-[0.16em] text-accent"><span className="h-[0.45vh] w-[5vw] bg-accent"></span>Fresh commerce, built end to end</div>
  </div>;
}