import { star } from "../assets/icons";


const ReviewCard = ({imgURL, customerName, rating, feedback }) => {
  return (
    <div className="flex flex-col items-center gap-4 p-6  max-w-md text-center">
      <div>
        <img src={imgURL} alt="review" className="w-[120px] h-[120px] rounded-full object-cover" />
      </div>
      <p className="text-gray-500 text-xl">
        {feedback}     
      </p>
      <div className="flex items-center justify-center gap-2">
        <img src={star} alt="star" width={24} height={24} />
        <span className="text-gray-600 font-bold text-xl">({rating})</span>
      </div>
      <h1 className="text-3xl font-palanquin font-bold">{customerName}</h1>
    </div>
  )
}

export default ReviewCard