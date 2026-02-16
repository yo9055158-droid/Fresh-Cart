import React from 'react'
import CategoriesSwiper from '../CategoriesSwiper/CategoriesSwiper'

export default async function CategoriesSlider() {

    const res =await fetch("https://ecommerce.routemisr.com/api/v1/categories")
    const {data}=await res.json()

  return (
    <>
     <CategoriesSwiper categories={data}/>
    </>
  )
}
