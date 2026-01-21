

const ServiceCard = ({ imgURL, label, subtext }) => {
  return (
    <div className="flex-1 sm:w-[350px] sm:min-w-[350px] w-full rounded-[20px] shadow-3xl px-10 py-16">
      <div className="bg-coral-red rounded-full w-11 h-11 flex items-center justify-center">
        <img src={imgURL} alt="icon" width={24} height={24} />
      </div>
      <h1 className="text-2xl font-bold my-4">{label}</h1>
      <p className="text-gray-500 break-words text-xl">{subtext}</p>
    </div>
  )
}

export default ServiceCard