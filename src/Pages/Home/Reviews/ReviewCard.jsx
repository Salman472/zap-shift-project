
import reviewQuote from '../../../assets/reviewQuote.png'
const ReviewCard = ({review}) => {
    const {delivery_email,userName,user_photoURL,review:testimonial}=review
    return (
        <div>
             <div className='bg-white shadow-sm border border-gray-300  rounded-3xl p-8'>
                <img src={reviewQuote} alt="" />
                <p className='border-b border-dashed pb-4'>
                   {testimonial}
                </p>
                <div className='mt-6 flex items-center gap-5'>
                    <div>
                        <img src={user_photoURL} className='rounded-full bg-black h-10 w-10' alt="" />
                    </div>
                    <div>
                        <h1 className='font-extrabold text-xl text-secondary'>{userName}</h1>
                        <p>{delivery_email}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewCard;