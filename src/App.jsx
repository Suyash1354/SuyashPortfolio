import React from 'react'
import LenisSmoothScroll from './Componets/LenisSmoothScroll'
import Landin from './Pages/Landin'
import RaiseHell from './Pages/RaiseHell'
import Archive from './Pages/Archive'
import Footer from './Pages/Footer'
import TrailCursor from './Componets/TrailCursor'

const App = () => {
  return (
    <LenisSmoothScroll>
      <TrailCursor/>
      {/* h-screen removed here to let the document naturally expand past the viewport for scrolling */}
      <main className='w-full min-h-screen bg-black selection:bg-[#DB6507] selection:text-white'>
        <Landin/>
        <RaiseHell/>
        <Archive/>
        <Footer/>
      </main>
    </LenisSmoothScroll>
  )
}

export default App