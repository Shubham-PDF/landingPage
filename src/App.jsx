import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HeroSection from './components/HeroSection'
import WhySection from './components/WhySection'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <HeroSection></HeroSection>
    <WhySection></WhySection>
    
    </>
  )
}

export default App
