import { useState } from 'react'
import ProfileCard from './ProfileCard'
import './App.css'

function App() {
  const [status, setStatus] = useState('')

  return (
    <div className="page">
      <input
        className="status-input"
        value={status}
        onChange={e => setStatus(e.target.value)}
        placeholder="Enter your status..."
      />
      <ProfileCard
        name="Tanishq Verma"
        bio="Frontend developer who loves React and building clean UIs."
        status={status}
      />
    </div>
  )
}

export default App
