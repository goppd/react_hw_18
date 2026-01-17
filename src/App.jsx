import './App.css'
import Contacts from './components/contacts'
import { Routes, Route, Navigate } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/contacts" replace />} />
      <Route path="/contacts" element={<Contacts />} />
    </Routes>
  )
}

export default App
