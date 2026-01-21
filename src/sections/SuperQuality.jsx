import { shoe8 } from "../assets/images"
import Button from "../components/Button"
const SuperQuality = () => {
  return (
    <section id="superquality" className="max-container max-sm:mt-12 flex items-center justify-between gap-10 max-sm:flex-col sm:flex-col lg:flex-row">
      {/* left */}
      <div className="flex flex-col justify-start gap-6 max-w-lg">
        <h1 className="text-4xl font-palanquin font-bold ">We Provide You  <span className="text-coral-red">Super<br /> Quality</span> Shoes</h1>
        <p className="text-gray-500 font-palanquin text-3xl leading-8">Ensuring premium comfort and style, our meticulously crafted footwear is designed to elevate your experience, providing you with unmatched quality, innovation, and a touch of elegance.</p>
        <p className="text-gray-500 text-[23px]">Our dedication to detail and excellence ensures your satisfaction</p>
        <Button 
        btnType="button"
        lable="View details"
        className="bg-coral-red py-3 cursor-pointer mt-8 w-full max-w-[200px] text-xl font-semibold"
        />
      </div>


      {/* right */}

      <div>
        <img src={shoe8} alt="bigshoe" width={550} height={550} />
      </div>
    </section>
  )
}

export default SuperQuality