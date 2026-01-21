import Button from "../components/Button"
const Subscribe = () => {
  return (
    <section className="max-container">
      <div className=" flex flex-col xl:flex-row xl:justify-between  ">
        <h1 className="text-4xl font-bold leading-normal">Sign Up for <span className="text-coral-red">Updates</span> & <br /> Newsletter</h1>
        <div className="flex border-2 border-gray-500 rounded-full mt-8 xl:h-20 xl:w-[580px] justify-between items-center py-2 px-1">
          <input type="email" placeholder="Enter your email address" className="input" />
          <Button
          btnType='submit'
          lable='Sign Up'
          className='bg-coral-red py-3 cursor-pointer mr-3 w-full max-w-[150px] text-xl font-semibold'
          />
        </div>
      </div>
    </section>
  )
}

export default Subscribe