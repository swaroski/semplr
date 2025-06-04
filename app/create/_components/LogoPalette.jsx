/*
import React, { useState } from 'react'
import HeadingDescription from './HeadingDescription'
import Lookup from '@/app/_data/Lookup'
import Colors from '@/app/_data/Colors'

function LogoPalette({onHandleInputChange,formData}) {

  const [selectedOption,setSelectedOption]=useState(formData?.palette);
  return (
    <div className='my-10'>
      <HeadingDescription
       title={Lookup.LogoColorPaletteTitle}
       description={Lookup.LogoColorPaletteDesc}
      />

      <div className='grid grid-cols-2 md:grid-cols-3 gap-5 mt-5'>
        {Colors.map((palette,index)=>(
          <div className={`flex p-1 cursor-pointer ${selectedOption==palette.name&&'border-2 rounded-lg border-primary'}`} key={index}>
            {palette?.colors.map((color,index)=>(
              <div className='h-24 w-full'
              key={index}
              onClick={()=>{setSelectedOption(palette.name);
                onHandleInputChange(palette.name)
              }}
              style={{
                backgroundColor:color
              }}>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default LogoPalette; 

*/ 


import { Heading, Palette } from 'lucide-react';
import React, { useState } from 'react'
import HeadingDescription from './HeadingDescription';
import Lookup from '../../_data/Lookup'
import Colors from '../../_data/Colors';

function LogoPalette({ onHandleInputChange, formData}) {
  const [selectedOption, setSelectedOption] = useState(formData?.palette);

  return (
    <div className='my-5 mx-0'>
      <HeadingDescription
        title={Lookup.LogoColorPaletteTitle}
        description={Lookup.LogoColorPaletteDesc}
      />
      <div className='grid grid-cols-4 md:grid-cols-4 gap-5 mt-5'>
        {Colors.map((palette, index) => (
          <div className='flex flex-col items-center' key={index}>
            <div className='text-center font-semibold'>{palette.name}</div>
            <div
              className={`flex p-1 cursor-pointer 
                ${selectedOption == palette.name && 'border-2 rounded-lg border-primary'}`}
            >
              {palette?.colors.map((color, index) => (
                <div
                  className='h-24 w-7'
                  key={index}
                  onClick={() => {
                    setSelectedOption(palette.name);
                    onHandleInputChange(palette.name); // Calling the function properly here
                  }}
                  style={{
                    backgroundColor: color
                  }}
                ></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LogoPalette;
