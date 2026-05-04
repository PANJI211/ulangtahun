import React from 'react'

const Music = () => {
  return (
    <div className='min-h-screen bg-[#121212] flex items-center justify-center p-4'>
      <div className='w-full max-w-3xl bg-[#1db954]/10 p-6 rounded-3xl border border-[#1db954]/20 shadow-2xl transition-all hover:scale-[1.01]'>
        
        {/* Judul/Header kecil biar makin estetik */}
        <div className='flex items-center gap-3 mb-6'>
          <div className='w-3 h-3 bg-[#1db954] rounded-full animate-pulse'></div>
          <h2 className='text-white font-bold tracking-widest text-sm uppercase'>Now Playing: My Fav Playlist</h2>
        </div>

        {/* Kata-kata di atas Spotify */}
        <div className='mb-8 text-center px-2'>
          <p className='font-madi text-white/80 text-2xl sm:text-3xl leading-relaxed'>
            saat melihat kamu,
          </p>
          <p className='font-madi text-white/80 text-2xl sm:text-3xl leading-relaxed'>
            aku selalu inget dengan lagu ini
          </p>
          <div className='mt-3 flex justify-center'>
            <div className='h-px w-16 bg-[#1db954]/50'></div>
          </div>
        </div>

        {/* Iframe Spotify */}
        <div className='relative w-full overflow-hidden rounded-2xl shadow-inner'>
          <iframe
            src="https://open.spotify.com/embed/track/5TpPSTItCwtZ8Sltr3vdzm"
            width="100%"
            height="80"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            style={{ borderRadius: '12px' }}
          />
        </div>

        {/* Footer */}
        <div className='mt-6 text-center'>
          <p className='text-gray-400 text-xs italic opacity-70'>
            "Saat Melihat Kamu" — Nadhif Basalamah
          </p>
        </div>

      </div>
    </div>
  )
}

export default Music