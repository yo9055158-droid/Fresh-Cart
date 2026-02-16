"use client";
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from 'next/image'
import img1 from '../../../../public/images/slider-image-3.jpeg'
import img2 from '../../../../public/images/slider-image-1.jpeg'
import img3 from '../../../../public/images/slider-image-2.jpeg'
import img4 from '../../../../public/images/slider-2.jpeg'
import { Autoplay } from 'swiper/modules';
export default function MainSlider() {
  return (
    <>
      <div className="container mx-auto w-[80%] flex my-5">
        <div className="w-3/4 ">
      
         <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay={{
        delay:1000
      }}
      // onSlideChange={() => console.log('slide change')}
      // onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide><Image priority className='w-full h-100 object-center' src={img1} alt=''/></SwiperSlide>
      <SwiperSlide><Image priority className='w-full h-100 object-center' src={img4} alt=''/></SwiperSlide>
      
    </Swiper>
        </div>
        <div className="w-1/4 flex flex-col">
        <Image priority className='w-full object-center h-50' src={img2} alt=''/>
        <Image priority className='w-full object-center h-50' src={img3} alt=''/>
        </div>
      </div>
    </>
  )
}
