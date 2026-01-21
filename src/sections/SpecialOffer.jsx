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
        <h1 className="text-4xl font-palanquin font-bold ">
          <span className="text-coral-red">Special</span> Special Offer</h1>
        <p className="text-gray-500 font-palanquin text-3xl leading-8">
          Embark on a shopping journey that redefines your experience with unbeatable deals. From premier selections to incredible savings, we offer unparalleled value that sets us apart.

        </p>
        <p className="text-gray-500 text-[23px]">
            Navigate a realm of possibilities designed to fulfill your unique desires, surpassing the loftiest expectations. Your journey with us is nothing short of exceptional.
        </p>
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
        className="bg-transparent border-2 border-grey-700 text-gray-600 py-3 cursor-pointer mt-8 w-full max-w-[200px] text-xl font-semibold hover:text-white transition-all hover:border-transparent"
        />
        </div>
        
      </div>

    </section>
  )
}

export default SpecialOffer