import PopularProductCard from "../components/PopularProductCard"
import { products } from "../constants"

const PopularProducts = () => {
  return (
    <section id="product" className="max-container max-sm:mt-12">
      <div className="flex flex-col justify-start gap-5">
        <h1 className="text-4xl font-palanquin font-bold ">Our <span className="text-coral-red">Popular</span> Products</h1>
        <p className="text-gray-500 lg:text-2xl sm:text-xl ">Experience top-notch quality and style with our sought-after selections. Discover a world of comfort, design, and value</p>
        <div className="mt-16 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-6 gap-14  ">
          {products.map((product) => (
            <PopularProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PopularProducts