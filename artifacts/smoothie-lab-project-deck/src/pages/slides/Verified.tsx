export default function Verified() {
  return <div className="relative w-screen h-screen overflow-hidden bg-bg px-[6vw] py-[5.5vh] font-body text-text">
    <div className="absolute right-0 bottom-0 h-[34vh] w-[23vw] rounded-tl-[60%] bg-primary" />
    <div className="absolute right-[5vw] bottom-[5vh] font-display text-[12vw] leading-none text-accent">5</div>
    <div className="w-[72vw]"><div className="font-bold text-[1.5vw] uppercase tracking-[0.18em] text-[#D66A24]">04 · Proof</div><h1 className="mt-[1.5vh] font-display text-[4.5vw] tracking-[-0.025em]">Built and verified end to end</h1></div>
    <div className="mt-[6vh] w-[70vw] space-y-[1.8vh]">
      <div className="grid grid-cols-[5vw_1fr] items-center border-b-[0.18vw] border-primary/15 pb-[1.8vh]"><div className="font-display text-[2.4vw] text-[#D66A24]">01</div><p className="text-[2vw] font-bold">Five products created, stocked, and published to the Replit sales channel</p></div>
      <div className="grid grid-cols-[5vw_1fr] items-center border-b-[0.18vw] border-primary/15 pb-[1.8vh]"><div className="font-display text-[2.4vw] text-[#D66A24]">02</div><p className="text-[2vw] font-bold">Live products load through the public shop API</p></div>
      <div className="grid grid-cols-[5vw_1fr] items-center border-b-[0.18vw] border-primary/15 pb-[1.8vh]"><div className="font-display text-[2.4vw] text-[#D66A24]">03</div><p className="text-[2vw] font-bold">Customized carts generate real Shopify-hosted checkout URLs</p></div>
      <div className="grid grid-cols-[5vw_1fr] items-center border-b-[0.18vw] border-primary/15 pb-[1.8vh]"><div className="font-display text-[2.4vw] text-[#D66A24]">04</div><p className="text-[2vw] font-bold">Ordering journey verified from product selection through checkout handoff</p></div>
      <div className="grid grid-cols-[5vw_1fr] items-center pb-[1.8vh]"><div className="font-display text-[2.4vw] text-[#D66A24]">05</div><p className="text-[2vw] font-bold">Frontend and API production builds pass</p></div>
    </div>
    <div className="absolute bottom-[6vh] right-[6vw] w-[18vw] text-center text-[1.5vw] font-bold uppercase tracking-[0.15em] text-[#FFF8E9]">Live Shopify products</div>
  </div>;
}