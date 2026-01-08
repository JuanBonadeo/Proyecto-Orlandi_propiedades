import React from 'react'
import './Comprar.css'
import Hero4 from '../Hero4/Hero4'
import ProductsContainer from '../ProductsContainer/ProductsContainer'

const ComprarCasas = () => {

  return (
    <>
      <Hero4 title="Casas" img="https://res.cloudinary.com/do36rxfoe/image/upload/v1767885432/orlandi/static/casas.jpg" />
      <div className="comprarContainer">
        <ProductsContainer categoria='casas' />

      </div>
    </>
  )
}
export default ComprarCasas
