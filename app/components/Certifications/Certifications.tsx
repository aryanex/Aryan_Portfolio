import React from 'react'
import SectionContainer from '../Section/SectionContainer'
import SectionHeader from '../Section/SectionHeader'
import certifications from "@/Data/certifications.json"
import Certification from './Certification'

const Certifications = () => {
  return (
    <SectionContainer id="Certifications">
      <div className="section-contents">
        <SectionHeader plainText="📃Check Out My " highlightText="Certifications" />
        <div className="w-full overflow-x-clip">
          <div className="w-[1758px] sm:w-[2754px] flex items-stretch justify-start gap-[23px] pr-[23px] overflow-x-clip animate-scroll hover:[animation-play-state:paused]">
            {
                [...certifications, ...certifications].map((certification, id) => (<Certification key={id} image={certification.image} title={certification.title} company={certification.company} description={certification.description} />))
            }
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}

export default Certifications
