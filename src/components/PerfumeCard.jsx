import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

export default function PerfumeCard({
  image,
  title,
  category,
  description,
  gradient,
}) {

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(rotateX, {
    stiffness: 120,
    damping: 20,
  });

  const smoothY = useSpring(rotateY, {
    stiffness: 120,
    damping: 20,
  });

  return (
    <motion.div

      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        rotateY.set((mouseX - centerX) / 25);
        rotateX.set(-(mouseY - centerY) / 25);
      }}

      onMouseLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}

      style={{
        rotateX: smoothX,
        rotateY: smoothY,
        transformStyle: "preserve-3d",
      }}

      whileHover={{
        y: -15,
        scale: 1.02,
      }}

      transition={{
        duration: 0.4,
      }}

      className="relative h-[520px] sm:h-[580px] md:h-[650px] rounded-[2rem] border border-white/10 bg-white/5 overflow-hidden backdrop-blur-xl"
    >

      {/* BACKGROUND GRADIENT */}
      <div
        className={`absolute inset-0 z-0 bg-gradient-to-b ${gradient}`}
      />

      {/* SPOTLIGHT */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-700 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_70%)] z-10" />

      {/* IMAGE */}
      <motion.img
        src={image}
        alt={title}

        animate={{
          y: [0, -10, 0],
        }}

        transition={{
          duration: 5,
          repeat: Infinity,
          ease: [0.22, 1, 0.36, 1]
        }}

        className="absolute z-20 left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2  object-contain opacity-90"
      />

      {/* TOP CONTENT */}
      <div className="absolute top-10 left-10 z-30">

        <p className="text-xs tracking-[0.4em] text-zinc-500 uppercase">
          {category}
        </p>

        <h3
          className="text-3xl md:text-4xl mt-4"
          style={{
            fontFamily: "Cormorant Garamond",
          }}
        >
          {title}
        </h3>

      </div>

      {/* DESCRIPTION */}
      <div className="absolute bottom-10 left-10 max-w-[260px] z-30">

        <p className="text-zinc-500 leading-relaxed text-sm">
          {description}
        </p>

      </div>

    </motion.div>
  );
}
