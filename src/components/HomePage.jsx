import React from 'react'
import TextType from './TextType'
import { useNavigate } from 'react-router-dom'


const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className='min-h-screen flex bg-[#1A1A1A] flex-col items-center justify-center  overflow-hidden '>

      {/* teks gerak */}
      <TextType 
      className='mb-40 text-xl font-madi font-bold text-white'
      text={["HaiiiIii  Sayangg Akuu ada Sesuatu Buat Kamuu"]}
      typingSpeed={75}
      pauseDuration={2800}
      showCursor
      cursorCharacter="_"
      texts={["Hi, My Princes I have Something For You",]}
      deletingSpeed={55}
      variableSpeedEnabled={false}
      variableSpeedMin={60}
      variableSpeedMax={120}
      cursorBlinkDuration={0.5}
/>
    <div className='relative flex items-center justify-center w-full max-w-md '>
    {/* 1. Bunga (Paling Belakang) */}
    <img 
      src="/img/lilyflower.jpeg" 
      alt="lilyflower" 
      className="absolute z-10 w-75 -translate-y-20 -translate-x-10 -rotate-25" 
    />
    <img 
      src="/img/lilyflower.jpeg" 
      alt="lilyflower" 
      className="absolute z-10 w-75 -translate-y-20 scale-x-100 " 
    />
    <img 
      src="/img/lilyflower.jpeg" 
      alt="lilyflower" 
      className="absolute z-10 w-75 -translate-y-20 translate-x-10 -scale-x-100 rotate-25" 
    />

    {/* 2. Amplop (Di Depan Bunga) */}
    <img 
      src="/img/amplop.png" 
      alt="amplop" 
      className="relative z-20 w-42" 
    />

    {/* 3. Kunci (Bisa ditaruh di pojok atau sesuai selera) */}
    <img 
      src="/img/key.jpeg" 
      alt="key" 
      onClick={() => navigate('/letter')}
      className="absolute z-30 w-8 bottom-15 items-center cursor-pointer animate-bounce hover:scale-125 transition-transform" 
    />
  </div>
  <p className="font-madi text-base text-white ">pencet yang merah untuk buka pesan {'>'}</p>
</div>
  )
}

export default HomePage