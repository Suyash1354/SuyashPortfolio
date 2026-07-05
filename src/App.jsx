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
      {/* Real loader: runs purely on window asset fulfillment signals */}
      {loading && <Loader onFinish={() => setLoading(false)} />}

      <LenisSmoothScroll>
        <TrailCursor/>
        <main className='w-full min-h-screen bg-black selection:bg-[#DB6507] selection:text-white'>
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