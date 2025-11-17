import React, { use } from 'react';
import reviewImg from '../../../assets/customer-top.png'
import ReviewCard from './ReviewCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
const Reviews = ({reviewsPromise}) => {
    const reviews=use(reviewsPromise)
    console.log(reviews);
    return (
        <div className='my-24'>
           <div className='text-center mb-24 space-y-2'>
            <div className='flex justify-center'>
                <img src={reviewImg} alt="" />
            </div>
            <h1 className='text-4xl font-extrabold'>What our customers are sayings</h1>
            <p className='w-3xl mx-auto'>
                Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!
            </p>
           </div>
          <Swiper
          effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        coverflowEffect={{
          rotate: 30,
          stretch: '50%',
          depth: 200,
          modifier: 1,
          scale:0.75,
          slideShadows: true,
        }}
        loop={true}
        
          autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
      
        pagination={true}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper"
         
          >
             {
            reviews.map(review=><SwiperSlide key={review.id}><ReviewCard  review={review}/></SwiperSlide>)
           }
          </Swiper>
        </div>
    );
};

export default Reviews;