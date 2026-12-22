import { useEffect } from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import { useCart } from "@/contexts/CartContext";
import { featuredProduct, getProductImage } from "@/data/productCatalog";

const Index = () => {
  const { addToCart } = useCart();
  const addFeatured = () => {
    addToCart({ id: featuredProduct.id, name: featuredProduct.name, price: featuredProduct.price, originalPrice: featuredProduct.originalPrice, image: featuredProduct.image });
    toast.success("Added to cart!", { description: `${featuredProduct.name} × 1` });
  };

  useEffect(() => {
    document.title = "RoboCraft — A Tiny Desk Companion with Big Personality";
    const description = "Meet RoboCraft, your expressive desk companion robot. Discover 40+ expressions, five moods, clock and focus modes, and a playful friend for your workspace.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", "RoboCraft — A Tiny Desk Companion with Big Personality");
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }, []);

  return (
    <main className="rc-home">
      <Navbar />
      <div className="pt-12">
        <div className="flex min-h-10 items-center justify-center bg-white px-4 text-center text-xs text-[#1d1d1f] sm:text-sm">
          Meet the little companion made for big days. <a href="#shop" className="ml-1 text-[#06c] hover:underline">Shop RoboCraft <span aria-hidden="true">›</span></a>
        </div>
        <section id="home" aria-labelledby="hero-title" className="mx-auto max-w-[1600px] overflow-hidden bg-[#d6cdf5] p-2 sm:p-3">
          <div className="grid h-[66svh] min-h-[510px] max-h-[760px] grid-cols-12 grid-rows-2 gap-1.5 sm:gap-2">
            <a href="/products" className="group relative col-span-3 overflow-hidden bg-[#8c72c9] sm:col-span-4"><img src={getProductImage("robocraft-angry")} alt="RoboCraft showing its fiery mood" fetchPriority="high" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs text-white backdrop-blur">A little fire</span></a>
            <a href="/products" className="group relative col-span-3 overflow-hidden bg-[#25afd1] sm:col-span-4"><img src={getProductImage("robocraft-clock")} alt="RoboCraft clock mode" fetchPriority="high" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs text-white backdrop-blur">Time, with personality</span></a>
            <a href="/products" className="group relative col-span-6 overflow-hidden bg-[#d9f3fb] sm:col-span-4"><img src={getProductImage("robocraft-custom")} alt="Custom RoboCraft companion" fetchPriority="high" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs text-white backdrop-blur">Make it yours</span></a>
            <a href="/products" className="group relative col-span-3 overflow-hidden bg-[#75cafa]"><img src={getProductImage("robocraft-happy")} alt="RoboCraft smiling companion" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></a>
            <div className="col-span-6 flex min-w-0 flex-col items-center justify-center bg-gradient-to-br from-[#082854] via-[#073a73] to-[#061d3e] px-4 py-5 text-center text-white sm:px-8 sm:py-7">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[.25em] text-white/65 sm:text-xs">Your new favorite desk neighbor</p>
              <img src="/logo.png" alt="RoboCraft Solutions" className="my-1 h-auto w-[92%] max-w-[390px] object-contain mix-blend-screen" />
              <h1 id="hero-title" className="mt-1 font-display text-xl font-medium tracking-[-.035em] text-white/90 sm:text-2xl">Small bot. Big feelings.</h1>
            </div>
            <a href="/products" className="group relative col-span-3 overflow-hidden bg-[#8e78c6]"><img src={getProductImage("robocraft-sad")} alt="RoboCraft displaying a gentle mood" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></a>
          </div>
        </section>
        <div className="bg-[#f5f5f7] px-5 py-12 text-center text-[#1d1d1f] sm:py-14">
          <h2 className="font-display text-4xl font-semibold tracking-[-.05em] sm:text-6xl">Meet the RoboCraft family.</h2>
          <p className="mt-2 text-lg text-[#6e6e73] sm:text-xl">A tiny companion. An impressive amount of character.</p>
          <a href="/products" className="mt-3 inline-flex items-center gap-1 text-sm text-[#06c] hover:underline">Explore products <ArrowRight size={14} /></a>
        </div>
      </div>

      <section id="discover" className="bg-[#f5f5f7] px-5 py-20 text-center md:py-28">
        <p className="text-sm font-semibold tracking-wide text-[#6e6e73]">THE DESK, REIMAGINED</p>
        <h2 className="mx-auto mt-3 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-[-.05em] text-[#1d1d1f] sm:text-6xl md:text-7xl">Your workspace just<br className="hidden sm:block" /> got a little more human.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#6e6e73]">A friendly face to greet you, a little nudge to focus, and a tiny reason to smile. RoboCraft brings a whole lot of character to the corner of your desk.</p>
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_rgba(0,0,0,.08)]">
          <img src={getProductImage("robocraft-happy")} alt="RoboCraft robot showing a happy expression" loading="lazy" decoding="async" className="mx-auto max-h-[570px] w-full object-contain" />
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="order-2 overflow-hidden rounded-[2rem] bg-[#f5f5f7] md:order-1"><img src={getProductImage("robocraft-clock")} alt="RoboCraft clock mode for your desk" loading="lazy" decoding="async" className="aspect-square w-full object-cover" /></div>
          <div className="order-1 md:order-2 md:pl-8"><p className="text-sm font-semibold tracking-wide text-[#6e6e73]">MORE THAN A CUTE FACE</p><h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-[-.05em] text-[#1d1d1f] sm:text-6xl">A mood for<br />every moment.</h2><p className="mt-5 max-w-lg text-lg leading-relaxed text-[#6e6e73]">From cheerful hellos to focused work sessions, RoboCraft responds with more than 40 expressions and five distinct moods. Set the vibe, then get on with your day.</p><a href="/products" className="mt-7 inline-flex items-center gap-2 font-medium text-[#06c] hover:underline">Explore the features <ArrowRight size={16} /></a></div>
        </div>
      </section>

      <section className="bg-[#f5f5f7] px-5 py-20 text-center md:py-28">
        <p className="text-sm font-semibold tracking-wide text-[#6e6e73]">A LITTLE PERSONALITY GOES A LONG WAY</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-.05em] text-[#1d1d1f] sm:text-6xl">Pick your kind of company.</h2>
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-3">
          {[{id:"robocraft-happy",title:"The optimist",sub:"Always looking on the bright side."},{id:"robocraft-angry",title:"The firecracker",sub:"Big feelings. Tiny footprint."},{id:"robocraft-sad",title:"The softie",sub:"A little tender, a lot lovable."}].map((mood) => <a key={mood.id} href="/products" className="group overflow-hidden rounded-[1.7rem] bg-white text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl"><img src={getProductImage(mood.id)} alt={`${mood.title} RoboCraft mood`} loading="lazy" decoding="async" className="aspect-[.95] w-full object-cover transition duration-500 group-hover:scale-[1.025]" /><div className="p-6"><h3 className="font-display text-2xl font-semibold tracking-tight text-[#1d1d1f]">{mood.title}</h3><p className="mt-1 text-[#6e6e73]">{mood.sub}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#06c]">See details <ArrowRight size={15} /></span></div></a>)}
        </div>
      </section>

      <section id="shop" className="bg-[#08090b] px-5 py-20 text-center text-white md:py-28">
        <p className="text-sm font-semibold tracking-wide text-white/60">YOUR NEW DESK BUDDY</p>
        <h2 className="mt-3 font-display text-5xl font-semibold tracking-[-.055em] sm:text-7xl">Say hello to RoboCraft.</h2>
        <p className="mt-4 text-lg text-white/70">Small robot. Surprisingly big presence.</p>
        <div className="mx-auto mt-10 grid max-w-5xl overflow-hidden rounded-[2rem] bg-[#111317] md:grid-cols-2">
          <img src={featuredProduct.image} alt="RoboCraft desk companion robot" loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
          <div className="flex flex-col items-center justify-center px-8 py-12"><span className="text-sm text-white/60">RoboCraft Bot</span><h3 className="mt-2 font-display text-4xl font-semibold">Meet your companion.</h3><p className="mt-4 text-white/70">40+ expressions · 5 moods · Focus and clock modes</p><p className="mt-7 text-3xl font-semibold">₹{featuredProduct.price}</p><button onClick={addFeatured} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#06c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0077ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><ShoppingBag size={16} /> Add to bag</button><a href="/products" className="mt-5 text-sm text-[#2997ff] hover:underline">Learn more <ArrowRight className="ml-1 inline" size={14} /></a></div>
        </div>
      </section>
      <FooterSection />
    </main>
  );
};

export default Index;
