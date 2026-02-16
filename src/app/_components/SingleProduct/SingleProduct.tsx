import React from 'react'
import Image from 'next/image'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from 'next/link'
import { Product } from '@/types/product.type'
import AddBtn from '../addButton/addButton'
import WishListBtn from '../addButton/WishListButton'
export default function SingleProduct({product}:{product:Product}) {
  return (
    <>
       <div className='w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5' key={product.id}>
  <div className='p-2'>
    <Card className='p-2 relative'>
      <Link href={`products/${product.id}`}>
        <CardHeader>
          <CardTitle>
            <Image 
              src={product.imageCover} 
              width={500} 
              height={500} 
              alt="product-image" 
            />
          </CardTitle>
          <CardDescription className='text-emerald-600 font-semibold'>
            {product.category.name}
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <p className='font-bold text-lg line-clamp-1'>
            {product.title}
          </p>
        </CardContent>
        
        <CardFooter>
          <div className='flex justify-between w-full'>
            <span>{product.price} EGP</span>
            <span>
              <i className="fa-solid fa-star text-yellow-400"></i>
              {product.ratingsAverage}
            </span>
          </div>
        </CardFooter>
      </Link>
      
      <AddBtn id={product.id} />
      <WishListBtn id={product.id} />
    </Card>
  </div>
</div>
    </>
  )
}
