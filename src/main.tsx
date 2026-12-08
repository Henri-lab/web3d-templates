import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ThemeProvider } from '@/design-system'
import { MotionProvider, createBrowserMotionRuntime } from '@/motion'
import './design-system/generated/tokens.css'
import './styles/globals.scss'

const motionRuntime = createBrowserMotionRuntime()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <MotionProvider runtime={motionRuntime}>
        <App />
      </MotionProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
