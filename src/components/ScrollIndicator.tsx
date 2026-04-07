import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4">
      <div className="w-[1px] h-32 bg-gray-200 relative overflow-hidden">
        <motion.div 
          className="absolute top-0 left-0 w-full bg-brand-primary origin-top"
          style={{ height: "100%", scaleY }}
        />
      </div>
      <motion.div 
        style={{ opacity: scrollYProgress }}
        className="text-[10px] font-mono text-brand-muted vertical-text tracking-widest uppercase"
      >
        Scroll
      </motion.div>
      
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
        }
      `}</style>
    </div>
  );
}
