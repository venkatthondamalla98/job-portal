import { BrowserRouter } from "react-router-dom"

import AppRoutes from "./routes/AppRoutes"
import { AuthProvider } from "./context/AuthContext"

import "./App.css"

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider >
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App