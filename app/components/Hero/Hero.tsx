// components/Hero/Hero.tsx
"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.12,
    },
  },
};

const fadeUp = (y = 12, opacity = 0) => ({
  hidden: { opacity, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] },
  },
});

const bgRectVariants = {
  hidden: { opacity: 0, scale: 0.95, x: 60, rotate: -6 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    x: 0,
    rotate: i === 0 ? -6 : -3,
    transition: { duration: 1.6 + i * 0.25, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

const imageVariants = {
  hidden: { opacity: 0, x: 60, rotate: 0 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 2.0, ease: [0.2, 0.8, 0.2, 1] },
  },
};

const floating = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
  },
};

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const controls = useAnimation();

  const prefix = "Hello! I'm Aryan Mane, I'm a";
  const role = "Web Developer";

  const [displayedPrefix, setDisplayedPrefix] = useState(prefix);
  const [displayedRole, setDisplayedRole] = useState(role);

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  return (
    <section
      ref={ref}
      className="relative flex flex-row items-center z-20 mx-auto md:gap-[37px] md:mx-10"
      aria-label="Hero section"
    >
      {/* Left column */}
      <motion.div
        className="flex flex-col gap-[13px] items-center md:gap-[34px] md:my-[58px] md:items-start"
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.h1
          variants={fadeUp(18, 0)}
          className="text-2xl/1 text-center font-semibold md:text-[29px] md:text-start"
          aria-live="polite"
        >
          <motion.span
            className="-ml-3 inline-block"
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, 20, -10, 20, -10, 0] }}
            transition={{
              delay: 1.5,
              duration: 1.8,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut",
            }}
          >
            👋🏻
          </motion.span>{" "}
          <span>
            {displayedPrefix}
            <span className="block text-[30px] md:text-[55px] highlight mt-2 md:mt-0">
              {displayedRole}
            </span>
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp(12, 0)}
          className="text-center text-sm mx-6 md:text-[20px] md:text-start md:mx-0"
        >
          I'm obsessed with code and creating eye-pleasing websites
        </motion.p>

        <motion.a
          variants={fadeUp(8, 0)}
          href="mailto:aryanmane4004@gmail.com"
          className="self-center bg-primary text-white p-2.5 rounded flex gap-2.5 items-center text-sm md:self-start md:text-xl/6 focus:outline-none focus:ring-2 focus:ring-primary/40"
          aria-label="Email Aryan"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="flex items-center gap-2">
            <motion.span
              initial={{ x: 0 }}
              whileHover={{ x: 8 }}
              transition={{ duration: 0.35 }}
            >
              Let's Connect
            </motion.span>
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 md:w-6 md:h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              role="img"
              aria-hidden="true"
              initial={{ x: 0 }}
              whileHover={{ x: 8 }}
              transition={{ duration: 0.35 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </motion.svg>
          </span>
        </motion.a>
      </motion.div>

      {/* Right column */}
      <motion.div
        className="relative"
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        whileHover={{
          scale: 1.02,
          y: -4,
          transition: { type: "spring", stiffness: 120 },
        }}
      >
        {/* Dark background */}
        <motion.div
          className="hidden md:block absolute right-0 -z-20 w-[372px] h-[430px] rounded-2xl overflow-hidden shadow-2xl"
          custom={0}
          variants={bgRectVariants}
        >
          <Image
            src="/profile_dark_purple.png"
            alt="Dark Purple Rectangle"
            fill
            sizes="(min-width: 768px) 372px, 100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Light background */}
        <motion.div
          className="hidden md:block absolute right-0 -z-10 w-[372px] h-[430px] rounded-2xl overflow-hidden shadow-xl"
          custom={1}
          variants={bgRectVariants}
        >
          <Image
            src="/profile_light_purple.png"
            alt="Light Purple Rectangle"
            fill
            sizes="(min-width: 768px) 372px, 100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Profile image */}
        <motion.div
          className="hidden md:block min-w-[357px] h-[417px] mr-[7.7px] my-[6.5px] relative rounded-xl overflow-hidden"
          variants={imageVariants}
        >
          <motion.div {...floating} className="w-full h-full will-change-transform">
            <Image
              src="/3d_profile_picture3.jpg"
              alt="Profile Picture"
              width={357}
              height={417}
              priority
              sizes="(min-width: 768px) 357px, 100vw"
              className="block rounded-xl object-cover"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
