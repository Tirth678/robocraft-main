import { motion, useReducedMotion } from "framer-motion";
import heroImg from "@/assets/hero-robot.png";
import { motionEase } from "@/lib/motion";

const HeroSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" aria-labelledby="home-title" className="rc-hero relative min-h-[92svh] overflow-hidden">
      <img
        src={heroImg}
        alt="RoboCraft miniature desk companion robot with expressive digital face"
        fetchPriority="high"
        decoding="async"
        className="rc-hero-image absolute inset-0 h-full w-full object-cover"
      />
      <div className="rc-hero-shade absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex min-h-[92svh] max-w-7xl flex-col items-center justify-center px-6 pb-14 pt-28 text-center">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="mb-4 text-sm font-semibold uppercase tracking-[.24em] text-white/75">
          Meet RoboCraft
        </motion.p>
        <motion.h1 id="home-title" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: motionEase }} className="max-w-4xl font-display text-5xl font-semibold leading-[1.04] tracking-[-.055em] text-white sm:text-7xl md:text-8xl">
          A little robot.<br />A lot of personality.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .12 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
          Your tiny desk companion, ready to brighten the everyday with expressive moods, useful tools and playful moments.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .22 }} className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="#kits" className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black">Explore RoboCraft <span aria-hidden="true">↓</span></a>
          <a href="/products" className="rounded-full border border-white/50 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">View products <span aria-hidden="true">→</span></a>
        </motion.div>
        <motion.div aria-hidden="true" animate={{ y: reduceMotion ? 0 : [0, 7, 0], opacity: reduceMotion ? .65 : [.4, .8, .4] }} transition={{ duration: 2.4, repeat: reduceMotion ? 0 : Infinity }} className="absolute bottom-7 text-xs uppercase tracking-[.2em] text-white/60">Scroll to discover</motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
