"use client"
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import Reveal from "./Reveal";
import { motion, useMotionValue } from "framer-motion";

const Contact = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  const posX = useMotionValue(0);
  const posY = useMotionValue(0);

  useEffect(() => {
    const updatePos = (e: globalThis.MouseEvent) => {
      if (!ref.current) return;
      const { top, left } = ref.current.getBoundingClientRect();
      posX.set(e.clientX - left);
      posY.set(e.clientY - top);
    };

    window.addEventListener("mousemove", updatePos);
    return () => window.removeEventListener("mousemove", updatePos);
  }, []); // stable dependency array

  return (
    <Reveal initialY={40} delay={0.5}>
      <section
        ref={ref}
        id="Contact"
        className="card relative items-center mx-6 flex flex-col px-[33px] py-[27px] z-30 gap-[54px] md:gap-[35px] mb-[67px] md:mb-[42px] group"
      >
        <div className="flex flex-col md:flex-row gap-5 md:justify-between md:w-full">
          <h2 className="font-semibold text-[22px] md:text-[40px] md:max-w-[462px]">
            Want me on your team? Let&#8217;s Make it happen✨
          </h2>
          <div className="flex flex-col gap-5 items-center md:items-end">
            <a
              href="mailto:aryanmane4004@gmail.com"
              className="self-center md:self-start bg-primary text-white p-2.5 rounded flex gap-2.5 items-center text-lg md:text-xl/l font-normal"
            >
              Let's get in touch <img src="/mail_icon.svg" alt="Mail icon" />
            </a>
            <div className="flex flex-row gap-1">
              <a href="https://github.com/aryanex" className="contact-button">
                <Image
                  src="/github_logo_dark.svg"
                  alt="Github Icon"
                  height={16}
                  width={17}
                  className="hidden dark:block"
                />
                <Image
                  src="/github_logo.svg"
                  alt="Github Icon"
                  height={16}
                  width={17}
                  className="dark:hidden"
                />
              </a>
              <a href="https://x.com/AryanOnX" className="contact-button">
                <Image
                  src="/twitter_icon_dark.svg"
                  alt="Twitter Icon"
                  height={14}
                  width={17}
                  className="hidden dark:block"
                />
                <Image
                  src="/twitter_icon.svg"
                  alt="Twitter Icon"
                  height={14}
                  width={17}
                  className="dark:hidden"
                />
              </a>
              <a href="https://linkedin.com/in/aryanmane-/" className="contact-button">
                <Image
                  src="/linkedin_dark2.png"
                  alt="LinkedIn Icon"
                  height={16}
                  width={19}
                  className="hidden dark:block"
                />
                <Image
                  src="/linkedin_light2.png"
                  alt="LinkedIn Icon"
                  height={15}
                  width={17}
                  className="dark:hidden"
                />
              </a>
              <a href="https://instagram.com/aryanmane" className="contact-button">
                <Image
                  src="/instagram_dark.png"
                  alt="Instagram Icon"
                  height={16}
                  width={16}
                  className="hidden dark:block"
                />
                <Image
                  src="/instagram_light.png"
                  alt="Instagram Icon"
                  height={16}
                  width={16}
                  className="dark:hidden"
                />
              </a>
            </div>
          </div>
        </div>

        <small>Copyright &copy; Aryan Mane 2025</small>

        <motion.div
          className="absolute w-64 h-64 bg-gradient-radial from-violet-700 to-transparent rounded-full blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none"
          style={{
            left: posX,
            top: posY,
            transform: "translate(-50%, -50%)",
          }}
        />
      </section>
    </Reveal>
  );
};

export default Contact;