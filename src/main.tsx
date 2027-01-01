import '@fontsource/dela-gothic-one/latin-400.css'
import '@fontsource-variable/familjen-grotesk'
import { MotionConfig } from 'motion/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles.css'
import { watchUpdates } from './update'

watchUpdates()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
)
