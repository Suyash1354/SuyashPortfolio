import React from 'react'
import Landin from './Pages/Landin'
import RaiseHell from './Pages/RaiseHell'
import Archive from './Pages/Archive'

const App = () => {
  return (
    <main className='w-full h-screen '>
      <Landin/>
      <RaiseHell/>
      <Archive/>
    </main>
  )
}

export default App