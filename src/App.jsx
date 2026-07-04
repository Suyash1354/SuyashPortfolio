import React from 'react'
import Landin from './Pages/Landin'
import RaiseHell from './Pages/RaiseHell'
import Archive from './Pages/Archive'
import Footer from './Pages/Footer'


const App = () => {
  return (
    <main className='w-full h-screen '>
      <Landin/>
      <RaiseHell/>
      <Archive/>
       <Footer/>
    </main>
  )
}

export default App