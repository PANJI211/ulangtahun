import React, { useState } from 'react'
import BlurText from './BlurText';

const Latter = () => {
  const [showSecond, setShowSecond] = useState(false);

  const handleFirstComplete = () => {
    setShowSecond(true);
  };

  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up {
          opacity: 0;
          animation: fadeUp 0.8s ease forwards;
        }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.4s; }
        .delay-3 { animation-delay: 0.7s; }
        .delay-4 { animation-delay: 1.0s; }
        .delay-5 { animation-delay: 1.3s; }
      `}</style>

      <div className='min-h-screen flex flex-col items-center justify-center px-4 py-12'>
        <div className='flex flex-col items-center w-full max-w-sm sm:max-w-lg mx-auto'>

          {/* Pita */}
          <img 
            src="/img/pita.jpeg"
            alt=""
            className='w-10 z-20 -mb-2.5 fade-up delay-1' 
          />

          {/* Kertas Surat */}
          <div className='w-full relative bg-[#FDF8ED] flex flex-col items-center shadow-lg px-6 sm:px-10 py-10 fade-up delay-2'>
            <div className='w-full flex flex-col justify-center items-center text-center'>
              
              <BlurText
                text="Selamat ulang tahun ke 16, PrinceskuuuUu"
                delay={50}
                animateBy="letters"
                direction="top"
                onAnimationComplete={handleFirstComplete}
                className="font-madi leading-relaxed text-lg sm:text-xl text-center"
              />
              
              {showSecond && (
                <>
                  <br />
                  <BlurText
                    text="Semoga di usia 16 ini, kamu makin bersinar dan jadi versi terbaik dari dirimu sendiri. Setiap tawa, setiap air mata, setiap momen yang kita lewatin bareng — semuanya jadi kenangan yang selalu aku syukuri. Terima kasih udah ada dan selalu jadi cahaya di hari-hariku."
                    delay={50}
                    animateBy="letters"
                    direction="top"
                    onAnimationComplete={handleAnimationComplete}
                    className="font-madi leading-relaxed text-base sm:text-lg text-center"
                  />
                  <br />
                  <BlurText
                    text="Aku bakal selalu di sini buat nemenin setiap langkah kamu, di saat senang maupun susah. Semoga semua impian kamu tercapai satu persatu. I love you more than words can say. Cheers to your sweet sixteen!"
                    delay={50}
                    animateBy="letters"
                    direction="top"
                    onAnimationComplete={handleAnimationComplete}
                    className="font-madi leading-relaxed text-base sm:text-lg text-center"
                  />
                </>
              )}

            </div>
          </div>

          {/* Dekorasi bawah - mobile only */}
          <div className='flex flex-col items-center w-full mt-6 gap-4 sm:hidden'>

            {/* Polaroid */}
            <div className='bg-[#FDF8ED] shadow-xl p-2 rotate-3 fade-up delay-3'>
              <img className='w-40 h-48 object-cover' src="/img/intean.jpeg" alt="Intan" />
              <p className='font-madi text-center mt-2 text-gray-600 text-sm'>My Love</p>
            </div>

            {/* Bunga */}
            <div className='flex flex-row items-end justify-center gap-6'>
              <img 
                src="/img/lilyflower.jpeg" 
                alt="Flower"
                className='w-28 absolute right-60 -rotate-12 object-contain fade-up delay-4'
              />
            </div>

          </div>

          {/* Desktop */}
          <div className='hidden sm:block'>
            <div className='relative w-full max-w-lg'>
              <div className='w-36 h-48 bg-[#FDF8ED] absolute -right-16 -top-48 rotate-12 shadow-2xl z-10 p-2 fade-up delay-3'>
                <img className='w-full h-36 object-cover' src="/img/intean.jpeg" alt="Intan" />
                <p className='font-madi text-center mt-2 text-gray-600 text-sm'>Our Memory</p>
              </div>
              <img 
                className='absolute w-36 -right-14 -top-16 z-20 fade-up delay-4' 
                src="/img/cameraa.jpeg" 
                alt="Camera" 
              />
              <img 
                className='absolute w-48 -rotate-45 -left-20 -top-32 z-20 fade-up delay-5' 
                src="/img/lilyflower.jpeg" 
                alt="Flower" 
              />
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Latter