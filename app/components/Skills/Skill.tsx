"use client";
import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion"; // ✅ added useMotionTemplate
import OptimizedImage from "../OptimizedImage";
import Reveal from "../Reveal";

interface Props {
  icon: string;
  name: string;
}

const Skill: React.FC<Props> = ({ icon, name }) => {
  const ref = useRef<HTMLDivElement>(null);
  const xDistance = useMotionValue(0);
  const yDistance = useMotionValue(0);

  const mask = useMotionTemplate`radial-gradient(100px 100px at ${xDistance}px ${yDistance}px, #000, transparent)`;

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return; // ✅ check if ref exists
    const clientRect = ref.current.getBoundingClientRect(); // ✅ use ref.current
    xDistance.set(e.clientX - clientRect.x); // ✅ clientX instead of e.x
    yDistance.set(e.clientY - clientRect.y); // ✅ clientY instead of e.y
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <Reveal duration={1.9}>
    <div className="relative flex gap-2 p-2 border-primary border rounded-lg h-[46px] items-center">
      <motion.div
        ref={ref}
        className="absolute inset-0 border-2 border-purple-500 dark:border-purple-100 rounded-lg"
        style={{
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <OptimizedImage
        src={icon}
        alt={`${name} icon`}
        width={27}
        height={27}
      />
      <p className="text-lg">{name}</p>
    </div>
    </Reveal>
  );
};

export default Skill;
