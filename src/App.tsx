import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import AuthPage from './AuthPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App