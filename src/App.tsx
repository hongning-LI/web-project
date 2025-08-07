import { RouterProvider } from 'react-router-dom'
import router from './router'
import { StoreProvider } from './store/root.tsx'
import './App.css'

function App() {
  return (
    <StoreProvider>
      <RouterProvider router={router} />
    </StoreProvider>
  )
}

export default App