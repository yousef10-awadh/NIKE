import { star } from "../assets/icons";

const PopularProductCard = ({imgURL,name,price}) => {
  return (
    <div className="flex flex-col gap-3">
      <img src={imgURL} alt="product" className="w-[282px] h-[282px]" />
      <div className="flex gap-1 items-center justify-start">
        <img src={star} alt="star" width={24} height={24}/>
        <p className="text-gray-500">(4.5)</p>
      </div>
      <h2 className="text-3xl font-palanquin font-bold sm:text-2xl">{name}</h2>
      <p className="text-coral-red font-semibold text-2xl">{price}</p>
    </div>
  )
}

export default PopularProductCard