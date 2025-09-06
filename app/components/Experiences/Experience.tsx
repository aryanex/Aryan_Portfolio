import Image from 'next/image'
import React from 'react'
import Reveal from '../Reveal'

type Props = {
  id: number
  image: string
  company: string
  role: string
  description: string
  dates: string
}

const Experience = ({ id, image, company, role, description, dates }: Props) => {
  return (
    <Reveal initialX={id % 2 === 0 ? -60 : 60} delay={0.5 * id}>
      <div className="relative rounded-xl group">
        <div
          aria-hidden={true}
          className="absolute -inset-1 rounded-xl bg-[#522ffe] opacity-0 blur-2xl transition-opacity duration-300 ease-out -z-10 group-hover:opacity-40"
        />
        <div
          className="relative z-20 card w-full max-w-screen-lg px-6 py-6 gap-4 rounded-xl
                      bg-white border border-gray-200 shadow-sm
                      transform transition-all duration-300 ease-out group-hover:scale-105 group-hover:-translate-y-1 group-hover:shadow-2xl
                      dark:bg-neutral-900/80 dark:border-gray-800 dark:shadow-lg"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 relative flex-shrink-0">
                <Image src={image} alt={`Company logo: ${company}`} fill style={{ objectFit: 'contain' }} sizes="40px" />
              </div>
              <div>
                <h3
                  className="text-lg font-semibold bg-gradient-to-r from-teal-400 via-indigo-400 to-pink-400 text-transparent bg-clip-text"
                  aria-label={`Company: ${company}`}
                >
                  {company}
                </h3>
                <p
                  className="text-sm md:text-base font-medium bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-transparent bg-clip-text"
                  aria-label={`Role: ${role}`}
                >
                  {role}
                </p>
              </div>
            </div>
            <p className="text-sm md:text-base text-gray-600 dark:text-white">{dates}</p>
          </div>
          <p className="mt-2 text-sm md:text-base leading-relaxed text-gray-700 dark:text-white">{description}</p>
        </div>
      </div>
    </Reveal>
  )
}

export default Experience
