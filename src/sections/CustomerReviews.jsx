import { ReviewCard } from "../components";
import { reviews } from "../constants";
const CustomerReviews = () => {
  return (
    <section className="max-container">
      <h1 className="text-[45px] font-bold text-center">
        What Our <span className="text-coral-red">Customers</span> Say?
      </h1>
      <p className="text-gray-500 text-center info-text max-w-lg mt-4 m-auto">Hear genuine stories from our satisfied customers about their exceptional experiences with us.</p>
      <div className="mt-24 flex flex-col items-center gap-14 max-xl:flex-row xl:flex-row justify-evenly flex-1">
        {reviews.map((review) => (
          <ReviewCard key={review.id} {...review} />
        ))}
      </div>
    </section>
  )
}

export default CustomerReviews