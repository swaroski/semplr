import React, { useState } from 'react';
import HeadingDescription from './HeadingDescription';

import Lookup from '../../_data/Lookup';
import LogoDesig from '../../_data/LogoDesig';
import Image from 'next/image';

function LogoDesigns({ onHandleInputChange, formData }) {
  const [selectedOption, setSelectedOption] = useState(formData?.design?.title);

  return (
    <div className="my-1 w-full px-0">
      <HeadingDescription
        title={Lookup.LogoDesignTitle}
        description={Lookup.LogoDesignDesc}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-0">
        {LogoDesig.map((design, index) => (
          <div
            key={index}
            onClick={() => {
              setSelectedOption(design.title);
              onHandleInputChange(design);
            }}
            className={`p-2 hover:border-2 border-primary rounded-lg cursor-pointer ${
              selectedOption === design.title && 'border-2 rounded-lg border-primary'
            }`}
          >
            {/* Adjust width, height, and make logos rounded */}
            <div className="relative w-full h-60">
              <Image
                src={design.image}
                alt={design.title}
                fill // replaces layout="fill"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 300px"
                style={{ objectFit: 'contain' }}
                className="rounded-xl"
              />
            </div>

            {/* Reduce spacing between the logo and name */}
            <h2 className="text-center -mt-7 font-medium text-sm">{design.title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LogoDesigns;
