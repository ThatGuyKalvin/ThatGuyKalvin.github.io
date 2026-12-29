import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Site } from './Site'
import './base.css'

const root = document.getElementById('root')!
const app = <StrictMode><Site /></StrictMode>

// The built page already contains the HTML; the dev server's doesn't.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
