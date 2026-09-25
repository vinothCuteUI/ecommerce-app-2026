import React from 'react'
import ProductCard from '../../components/product/ProductCard'
import dummyProducts from '../../store/data/product'

const Products = () => {
  return (
    <div className="w-full px-4 py-6">
        <div className=' 
          grid gap-4 
          grid-cols-2
          sm:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-5 '>
          {dummyProducts.map((p) => (
            <ProductCard key={p.id} {...p} onClick={() => console.log(p.id)} />
          ))}
        </div>
    </div>
  )
}

export default Products
