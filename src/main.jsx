
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthContext.js'
import { BrowserRouter } from 'react-router-dom'
import { TaskProvider } from './context/TaskContext.js'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      {/* AuthProvider goes here — wrap TaskProvider inside it */}
      <AuthProvider>
      <TaskProvider>
        <App />
      </TaskProvider>
      </AuthProvider>
    </BrowserRouter>
)

