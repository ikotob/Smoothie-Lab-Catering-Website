const base = import.meta.env.BASE_URL;
export default function Ordering() {
  return <div className="relative w-screen h-screen overflow-hidden bg-primary font-body text-[#FFF8E9]">
    <div className="absolute right-0 top-0 h-full w-[43vw] bg-accent" />
    <img src={base + 'smoothie-products.png'} crossOrigin="anonymous" alt="Mango and strawberry smoothies" className="absolute bottom-[0vh] right-[0vw] h-[77vh] w-[48vw] object-contain" />
    <div className="absolute right-[3vw] top-[5vh] rounded-full bg-[#FFF8E9] px-[2vw] py-[1vh] font-bold text-[1.55vw] uppercase tracking-[0.13em] text-primary">Live catalog</div>
    <div className="absolute left-[5.5vw] top-[6vh] w-[54vw]">
      <div className="font-bold text-[1.5vw] uppercase tracking-[0.18em] text-accent">02 · Ordering</div>
      <h1 className="mt-[2vh] font-display text-[4.5vw] leading-[1.02] tracking-[-0.025em]">Ordering that feels made to order</h1>
      <div className="mt-[5vh] w-[46vw] space-y-[2.5vh]">
        <div className="flex gap-[1.5vw]"><span className="font-display text-[2.1vw] text-accent">01</span><p className="text-[2vw] leading-[1.3]">Live Shopify catalog with availability and pricing</p></div>
        <div className="flex gap-[1.5vw]"><span className="font-display text-[2.1vw] text-accent">02</span><p className="text-[2vw] leading-[1.3]">Custom liquid base, sweetness, boosts, quantity, and item notes</p></div>
        <div className="flex gap-[1.5vw]"><span className="font-display text-[2.1vw] text-accent">03</span><p className="text-[2vw] leading-[1.3]">Requested delivery date and instructions captured before checkout</p></div>
        <div className="flex gap-[1.5vw]"><span className="font-display text-[2.1vw] text-accent">04</span><p className="text-[2vw] leading-[1.3]">Secure payment and delivery address collection through Shopify-hosted checkout</p></div>
      </div>
    </div>
  </div>;
}