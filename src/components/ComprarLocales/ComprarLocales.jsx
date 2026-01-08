import React from 'react'
import '../ComprarCasas/Comprar.css'
import Hero4 from '../Hero4/Hero4'
import ProductsContainer from '../ProductsContainer/ProductsContainer'

const ComprarLocales = () => {
  return (
    <>
      <Hero4 title="Locales Comerciales" img="https://res.cloudinary.com/do36rxfoe/image/upload/v1767885435/orlandi/static/locales.jpg" />
      <div className="comprarContainer">
        <ProductsContainer categoria='locales' />
      </div></>
  )
}
export default ComprarLocales
