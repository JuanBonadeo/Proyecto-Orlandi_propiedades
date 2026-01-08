import React from 'react'
import '../ComprarCasas/Comprar.css'
import Hero4 from '../Hero4/Hero4'
import ProductsContainer from '../ProductsContainer/ProductsContainer'

const ComprarRurales = () => {
  return (
    <>
      <Hero4 title="Propiedades Rurales" img="https://res.cloudinary.com/do36rxfoe/image/upload/v1767885438/orlandi/static/heroComprarRurales.jpg" />
      <div className="comprarContainer">
        <ProductsContainer categoria='campos' />
      </div>
    </>
  )
}
export default ComprarRurales
