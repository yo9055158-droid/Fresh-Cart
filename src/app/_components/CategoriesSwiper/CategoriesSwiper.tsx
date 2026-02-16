"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Category } from '@/types/product.type';
export default function CategoriesSwiper({categories}:{categories:Category[]}) {
  return (
    <>
     <div className="container w-[80%] mx-auto">
      <h2 className='text-xl md:text-2xl font-bold my-5  text-emerald-500'>Shop Populer Categories</h2>
      <Swiper
      spaceBetween={0}
      slidesPerView={6}
      modules={[Autoplay]}
      autoplay={{
        delay:1000
      }}
       breakpoints= {{
        640: {
          slidesPerView: 2,
        },
         768: {
          slidesPerView: 4,
        },
         1024: {
          slidesPerView: 6,
        }
      }}
     
    >
     {categories?.map((categ:Category)=>{
       return <SwiperSlide  key={categ._id}>
        <img className='w-full h-30 object-center' src={categ.image} alt={categ.name}/>
        <p>{categ.name}</p>
       </SwiperSlide> 
        
     })}
      
      
    </Swiper>
    </div>
    </>
  )
}
