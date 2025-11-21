import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Button} from "./components/ui/button.tsx";

function App() {

  return(
      <div className="p-6 space-x-4">
        <Button>Default</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost" size="lg">Ghost</Button>
      </div>
  )
}

export default App
