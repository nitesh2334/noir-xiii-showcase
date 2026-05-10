
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import { useState, useEffect } from "react";

import menPerfume from "./assets/man.png";
import womenPerfume from "./assets/women.png";
import unisexPerfume from "./assets/unisex.png";

export default function App() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll();

  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.25],
    [1, 0]
  );

  const heroScale = useTransform(
    scrollYProgress,
    [0, 0.25],
    [1, 0.92]
  );

  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -200]
  );

  const progressHeight = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "100%"]
  );

  if (loading) {
    return (
      <div className="h-screen w-full bg-black flex items-center justify-center overflow-hidden">

        <motion.h1
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{
            opacity: [0, 1, 1, 0],
            letterSpacing: ["0.5em", "0.2em", "0.2em", "0.5em"],
          }}
          transition={{
            duration: 2.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-4xl md:text-7xl font-light text-white"
          style={{
            fontFamily: "Cormorant Garamond",
          }}
        >
          NOIR XIII
        </motion.h1>

      </div>
    );
  }

  return (
    <main
      onMouseMove={(e) =>
        setPosition({
          x: e.clientX,
          y: e.clientY,
        })
      }
      className="bg-black text-white overflow-hidden relative transform-gpu"
    >

      {/* SCROLL INDICATOR */}
      <motion.div
        style={{
          height: progressHeight,
        }}
        className="fixed top-0 right-0 w-[2px] bg-white/30 z-[999]"
      />

      {/* MOUSE GLOW */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `radial-gradient(
            600px at ${position.x}px ${position.y}px,
            rgba(255,255,255,0.035),
            transparent 80%
          )`,
        }}
      />

      {/* AMBIENT LIGHT */}
      <motion.div
        style={{
          y: backgroundY,
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 blur-3xl rounded-full"
      />

      {/* HERO */}
      <motion.section
        style={{
          opacity: heroOpacity,
          scale: heroScale,
        }}
        className="min-h-screen flex flex-col items-center justify-center relative z-10 text-center px-6 py-40"
      >

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="tracking-[0.4em] text-sm uppercase text-zinc-400"
        >
          Luxury Fragrance
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] tracking-wide font-light mt-4"
          style={{
            fontFamily: "Cormorant Garamond",
          }}
        >
          NOIR XIII
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{
            delay: 0.5,
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-6 text-zinc-500 max-w-md text-center mx-auto"
        >
          A fragrance crafted from darkness,
          smoke, and obsession.
        </motion.p>

        <motion.img
          src={menPerfume}
          alt="NOIR XIII"

          initial={{
            opacity: 0,
            y: 40,
            scale: 0.9,
          }}

          animate={{
            opacity: 1,
            y: [0, -4, 0],
            rotate: [0, -0.4, 0.4, 0],
            scale: 1,
          }}

          transition={{
            duration: 10,
            repeat: Infinity,
            ease: [0.22, 1, 0.36, 1],
          }}

          className="mt-16 w-[220px] sm:w-[260px] md:w-[320px] object-contain drop-shadow-[0_0_60px_rgba(255,255,255,0.08)]"
        />

      </motion.section>

      {/* STORY SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: true }}
        className="min-h-screen flex items-center justify-center px-6 py-40 relative z-10"
      >

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="max-w-5xl text-center"
        >

          <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm mb-6">
            Crafted In Darkness
          </p>

          <h2
            className="text-5xl md:text-8xl leading-none font-light"
            style={{
              fontFamily: "Cormorant Garamond",
            }}
          >
            Smoke. Leather.
            <br />
            Obsession.
          </h2>

          <p className="mt-10 text-zinc-500 max-w-2xl mx-auto leading-relaxed">
            NOIR XIII blends deep amber,
            burnt vanilla, dark oud,
            and cold metallic notes
            into a fragrance designed
            to feel dangerous,
            elegant, and unforgettable.
          </p>

        </motion.div>

      </motion.section>

      {/* ORIGIN SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: true }}
        className="min-h-screen flex items-center justify-center px-6 md:px-20 py-40 relative z-10"
      >

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm mb-6">
              The Origin
            </p>

            <h2
              className="text-4xl sm:text-5xl md:text-7xl leading-[0.95] font-light"
              style={{
                fontFamily: "Cormorant Garamond",
              }}
            >
              Born From
              <br />
              Obsession.
            </h2>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.4,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
          >

            <p className="text-zinc-500 text-lg leading-relaxed">
              NOIR XIII was never created to simply smell pleasant.
              It was designed to feel dangerous —
              like a memory that lingers long after the room falls silent.
            </p>

            <p className="text-zinc-600 text-base leading-relaxed mt-8">
              Inspired by smoke-filled evenings, cold marble,
              burnt vanilla, and the quiet arrogance of midnight luxury,
              every note was crafted to leave an emotional imprint.
            </p>

          </motion.div>

        </div>

      </motion.section>

      {/* COLLECTION EXPERIENCE */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: true }}
        className="relative z-10 py-40 px-6 md:px-20 space-y-40"
      >

        {/* OBSIDIAN OUD */}
        <div className="grid md:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >

            <div className="absolute w-[350px] h-[350px] bg-white/10 blur-3xl rounded-full" />

            <motion.img
              src={menPerfume}
              alt="Obsidian Oud"

              animate={{
                y: [0, -3, 0],
                rotate: [0, -0.3, 0.3, 0],
              }}

              transition={{
                duration: 12,
                repeat: Infinity,
                ease: [0.22, 1, 0.36, 1],
              }}

              className="relative z-10 w-[260px] md:w-[360px] object-contain"
            />

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.4,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm mb-6">
              Signature Scent
            </p>

            <h2
              className="text-5xl sm:text-6xl md:text-8xl leading-[0.9] font-light"
              style={{
                fontFamily: "Cormorant Garamond",
              }}
            >
              Obsidian
              <br />
              Oud
            </h2>

            <p className="mt-10 text-zinc-500 text-lg leading-relaxed max-w-xl">
              Burnt amber, smoked oud, black leather,
              and metallic spice crafted for presence
              that refuses to disappear.
            </p>

          </motion.div>

        </div>

        {/* SILVER MIST */}
        <div className="grid md:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.4,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >

            <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm mb-6">
              Atelier Line
            </p>

            <h2
              className="text-5xl sm:text-6xl md:text-8xl leading-[0.9] font-light"
              style={{
                fontFamily: "Cormorant Garamond",
              }}
            >
              Silver
              <br />
              Mist
            </h2>

            <p className="mt-10 text-zinc-500 text-lg leading-relaxed max-w-xl">
              Cold citrus, silver mineral notes,
              and frozen musk blended into
              a scent inspired by midnight architecture.
            </p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="relative flex justify-center order-1 md:order-2"
          >

            <div className="absolute w-[350px] h-[350px] bg-cyan-100/10 blur-3xl rounded-full" />

            <motion.img
              src={unisexPerfume}
              alt="Silver Mist"

              animate={{
                y: [0, -3, 0],
                rotate: [0, 0.3, -0.3, 0],
              }}

              transition={{
                duration: 12,
                repeat: Infinity,
                ease: [0.22, 1, 0.36, 1],
              }}

              className="relative z-10 w-[260px] md:w-[360px] object-contain"
            />

          </motion.div>

        </div>

        {/* VELVET ROSE */}
        <div className="grid md:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >

            <div className="absolute w-[350px] h-[350px] bg-amber-100/10 blur-3xl rounded-full" />

            <motion.img
              src={womenPerfume}
              alt="Velvet Rose"

              animate={{
                y: [0, -3, 0],
                rotate: [0, -0.3, 0.3, 0],
              }}

              transition={{
                duration: 12,
                repeat: Infinity,
                ease: [0.22, 1, 0.36, 1],
              }}

              className="relative z-10 w-[260px] md:w-[360px] object-contain"
            />

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.4,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm mb-6">
              Private Collection
            </p>

            <h2
              className="text-5xl sm:text-6xl md:text-8xl leading-[0.9] font-light"
              style={{
                fontFamily: "Cormorant Garamond",
              }}
            >
              Velvet
              <br />
              Rose
            </h2>

            <p className="mt-10 text-zinc-500 text-lg leading-relaxed max-w-xl">
              Velvet rose, warm vanilla,
              golden musk, and soft smoke
              crafted into seductive elegance.
            </p>

          </motion.div>

        </div>

      </motion.section>

      {/* EDITORIAL SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: true }}
        className="min-h-screen grid md:grid-cols-2 gap-16 md:gap-24 items-center px-6 md:px-20 py-40 relative z-10 overflow-hidden"
      >

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="relative z-10"
        >

          <h2
            className="text-4xl sm:text-5xl md:text-[6rem] lg:text-[7rem] leading-[0.9] font-light max-w-[700px]"
            style={{
              fontFamily: "Cormorant Garamond",
            }}
          >
            Fragrance
            <br />
            As Identity.
          </h2>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.4,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="relative z-20 flex justify-start md:justify-end"
        >

          <p className="text-zinc-500 text-lg md:text-xl leading-relaxed max-w-md">
            NOIR XIII was designed not merely as a fragrance,
            but as an atmosphere — something remembered long after presence fades.
          </p>

        </motion.div>

      </motion.section>

      {/* MASSIVE TEXT */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: true }}
        className="min-h-screen flex items-center justify-center relative overflow-hidden py-40"
      >

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{
            opacity: 0.08,
            scale: 1,
          }}
          transition={{
            duration: 2,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{
            once: true,
          }}
          className="text-[18vw] font-black tracking-[-0.08em] text-white whitespace-nowrap"
        >
          NOIR XIII
        </motion.h2>

      </motion.section>
 {/* FOOTER */}
 <footer className="relative z-10 px-6 md:px-20 pt-32 pb-44 border-t border-white/5">

<div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-16">

  {/* LEFT */}
  <div>

    <p className="uppercase tracking-[0.4em] text-zinc-600 text-xs mb-6">
      NOIR XIII
    </p>

    <h2
      className="text-3xl sm:text-4xl md:text-6xl font-light leading-none"
      style={{
        fontFamily: "Cormorant Garamond",
      }}
    >
      Crafted
      <br />
      In Darkness.
    </h2>

  </div>

  {/* RIGHT */}
  <div className="md:text-right">

    <p className="text-zinc-500 max-w-md leading-relaxed">
      A fragrance universe shaped by smoke,
      obsession, silence, and memory.
    </p>

    <div className="mt-10 flex md:justify-end gap-8 text-sm text-zinc-600">

      <span className="hover:text-zinc-300 transition duration-500 cursor-pointer">
        Instagram
      </span>

      <span className="hover:text-zinc-300 transition duration-500 cursor-pointer">
        Archive
      </span>

      <span className="hover:text-zinc-300 transition duration-500 cursor-pointer">
        Contact
      </span>

    </div>

    <p className="mt-10 text-xs tracking-[0.3em] text-zinc-700 uppercase">
      © 2026 NOIR XIII
    </p>

  </div>

</div>

</footer>
    </main>
    
  );
}

