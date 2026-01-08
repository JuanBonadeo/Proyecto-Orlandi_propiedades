import React from 'react'
import '../ComprarCasas/Comprar.css'
import Hero4 from '../Hero4/Hero4'
import ProductsContainer from '../ProductsContainer/ProductsContainer'

const ComprarDeptos = () => {
  return (
    <>
      <Hero4 title="Departamentos" img="https://res.cloudinary.com/do36rxfoe/image/upload/v1767885433/orlandi/static/deptos.jpg" />
      <div className="comprarContainer">
        <ProductsContainer categoria='departamentos' />
      </div>
    </>
  )
}
export default ComprarDeptos
