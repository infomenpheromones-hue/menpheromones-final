import './clone/site.css'
import './clone/extra.css'

import React from 'react'
import ReactDOM from 'react-dom'
import * as JSXRuntime from 'react/jsx-runtime'
import { createRoot } from 'react-dom/client'

import { loadSiteConfig } from './clone/site'
import { navigation, usePathname } from './clone/router'
import * as checkoutHelper from './clone/checkoutHelper'
import { setupRuntime, load } from './clone/runtime'

// Original menpheromones.in chunks (see src/clone/runtime.js)
import './clone/chunks/core.js'
import './clone/chunks/home.js'
import './clone/chunks/checkout.js'
import './clone/chunks/confirmation.js'

setupRuntime({
  43476: JSXRuntime, // react/jsx-runtime
  71645: React, // react
  74080: ReactDOM, // react-dom
  76562: navigation, // next/navigation
  47167: {}, // next's process polyfill
  900001: checkoutHelper, // real order placement (COD + Cashfree)
})

const PAGES = {
  '/': 31713,
  '/checkout': 37142,
  '/checkout/confirmation': 34210,
}

function NotFound() {
  return (
    <div className="mp-404">
      <div>
        <h1>404</h1>
        <div>
          <h2>This page could not be found.</h2>
        </div>
      </div>
    </div>
  )
}

function App() {
  const path = usePathname()
  const id = PAGES[path]
  if (!id) return <NotFound />
  const Page = load(id).default
  return <Page />
}

loadSiteConfig().finally(() => {
  createRoot(document.getElementById('root')).render(<App />)
})
