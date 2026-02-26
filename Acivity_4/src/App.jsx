import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import HomePage from './components/HomePage'
import PriceChecker from './components/PriceChecker'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Navigation />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
