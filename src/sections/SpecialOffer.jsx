import { arrowRight } from "../assets/icons";
import { offer } from "../assets/images";
import { Button } from "../components";

const SpecialOffer = () => {
  return (
    <section className="max-container max-xl:flex-col-reverse flex items-center justify-between gap-10">
      {/* left */}
      <div className="flex-1">
        <img src={offer}
          alt='Shoe Promotion'
          width={773}
          height={687}
          className='object-contain w-full' />
      </div>
      

      {/* right */}

      <div className="flex flex-1 flex-col">
        <h1 className="text-4xl font-palanquin font-bold ">We Provide You  <span className="text-coral-red">Super<br /> Quality</span> Shoes</h1>
        <p className="text-gray-500 font-palanquin text-3xl leading-8">Ensuring premium comfort and style, our meticulously crafted footwear is designed to elevate your experience, providing you with unmatched quality, innovation, and a touch of elegance.</p>
        <p className="text-gray-500 text-[23px]">Our dedication to detail and excellence ensures your satisfaction</p>
        <div className="flex gap-6">
          <Button 
        btnType="button"
        lable="Shop Now"
        icon={arrowRight}
        className="bg-coral-red py-3 cursor-pointer mt-8 w-full max-w-[200px] text-xl font-semibold"
        />
          <Button 
        btnType="button"
        lable="Learn More"
        className="bg-transparent border-2 border-grey-700 text-gray-700 py-3 cursor-pointer mt-8 w-full max-w-[200px] text-xl font-semibold hover:text-white transition-all hover:border-transparent"
        />
        </div>
        
      </div>

    </section>
  )
}

export default SpecialOffer