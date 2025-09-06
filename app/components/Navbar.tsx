"use client";

import cn from "classnames";
import React, { useCallback, useEffect, useState } from "react";
import Reveal from "./Reveal";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    setActiveSection("Home");
  }, []);

  const scrollToSection = useCallback((sectionID: string) => {
    const section = document.getElementById(sectionID);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="fixed top-12 right-6 mx-auto flex flex-col gap-2.5 items-end z-50 md:right-auto md:left-1/2 md:-translate-x-1/2">
      {/* Menu button (mobile) animated */}
      <Reveal initialY={-10} duration={0.8}>
        <button
          className="bg-background card-shadow p-3 rounded md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <img className="block dark:hidden" src="menu_icon_light.svg" alt="Menu Icon" />
          <img className="hidden dark:block" src="menu_icon_dark.svg" alt="Menu" />
        </button>
      </Reveal>

      {/* Navigation menu - animated */}
      <Reveal initialY={-20} duration={0.99}>
        <nav
          className={cn(
            "bg-background card-shadow p-3 rounded duration-300 ease-in-out md:block",
            {
              hidden: !isOpen, // Hidden on mobile when closed
              block: isOpen, // Visible on mobile when open
            }
          )}
        >
          <ul className="flex flex-col items-center gap-4 text-lg font-normal md:flex-row">
            {["Home", "Skills", "Projects", "Certifications", "Experience", "Contact"].map(
              (section) => (
                <li key={section}>
                  <div
                    className={cn(
                      "rounded p-1 whitespace-nowrap duration-300 ease-in-out cursor-pointer",
                      { "bg-primary text-white": activeSection === section }
                    )}
                    onClick={() => {
                      setActiveSection(section);
                      scrollToSection(section);
                      setIsOpen(false); // close menu on mobile
                    }}
                  >
                    {section.toLowerCase() === "contact" ? "Contact Me" : section}
                  </div>
                </li>
              )
            )}
          </ul>
        </nav>
      </Reveal>
    </div>
  );
};

export default Navbar;
