"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

type Props = {
  children: React.ReactNode;
  initialX?: number;
  initialY?: number;
  duration?: number;
  delay?: number;
  once?: boolean; // if true, animation only runs first time in view
  className?: string;
};

const Reveal: React.FC<Props> = ({
  children,
  initialX = 0,
  initialY = 0,
  duration = 1,
  delay = 0,
  once = true,
  className,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else if (!once) {
      controls.start("hidden");
    }
  }, [isInView, controls, once]);

  const variants = {
    hidden: { opacity: 0, x: initialX, y: initialY },
    visible: { opacity: 1, x: 0, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      transition={{ duration, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
