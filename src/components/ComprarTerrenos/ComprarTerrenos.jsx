import React from 'react'
import '../ComprarCasas/Comprar.css'
import Hero4 from '../Hero4/Hero4'
import ProductsContainer from '../ProductsContainer/ProductsContainer'

const ComprarTerrenos = () => {
  return (
    <>
      <Hero4 title="Terrenos" img="https://res.cloudinary.com/do36rxfoe/image/upload/v1767885436/orlandi/static/terrenos.jpg" />
      <div className="comprarContainer">
        <ProductsContainer categoria='terrenos' />
      </div>
    </>
  )
}
export default ComprarTerrenos
