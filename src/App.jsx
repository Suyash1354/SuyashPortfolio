import React from 'react'
import Landin from './Pages/Landin'
import RaiseHell from './Pages/RaiseHell'
import Archive from './Pages/Archive'
import Extra from './Pages/Extra'

const App = () => {
  return (
    <main className='w-full h-screen '>
      <Landin/>
      <RaiseHell/>
      <Archive/>
       <Extra/>
    </main>
  )
}

export default App