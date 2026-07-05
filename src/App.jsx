import React, { useState } from 'react'
import LenisSmoothScroll from './Componets/LenisSmoothScroll'
import Landin from './Pages/Landin'
import RaiseHell from './Pages/RaiseHell'
import Archive from './Pages/Archive'
import Footer from './Pages/Footer'
import TrailCursor from './Componets/TrailCursor'
import Loader from './Componets/Loader'

const App = () => {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {/* 1. Fixed prop name to match minDuration inside Loader component */}
      {loading && <Loader onFinish={() => setLoading(false)} minDuration={5000} />}

      <LenisSmoothScroll>
        <TrailCursor/>
        <main className='w-full min-h-screen bg-black selection:bg-[#DB6507] selection:text-white'>
          {/* 2. Pass the loading state down to the Landing page */}
          <Landin isLoaded={!loading} />
          <RaiseHell/>
          <Archive/>
          <Footer/>
        </main>
      </LenisSmoothScroll>
    </>
  )
}

export default App