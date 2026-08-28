import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Preloader from './components/Preloader.jsx'

function App() {
  return (
    <>
      <Preloader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}

export default App