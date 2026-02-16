import SingleProduct from '@/app/_components/SingleProduct/SingleProduct';
import { getProductDetails } from '@/api/productDetails.api';
import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card"
import AddBtn from '@/app/_components/addButton/addButton';
import WishListBtn from '@/app/_components/addButton/WishListButton';
import { getRelatedProducts } from '@/ProductCategoryAction/relatedProducts.action';
import { Product } from '@/types/product.type';
import Image from 'next/image';

export default async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {

  const { id } = await params

  const data = await getProductDetails(id);
  if(!data)return <h1>No product details here</h1>
  const res = await getRelatedProducts(data.category._id);

  return (
    <>

      <Card className='container w-[80%] flex flex-row items-center mx-auto my-5 relative' key={data.id}>

        <div className='w-1/4'>
          <CardTitle><Image width={150} height={150} src={data.imageCover} alt={data.title} /></CardTitle>
        </div>
        <div className='w-3/4'>

          <CardContent>
            <h2 className='font-bold text-2xl p-2'>{data.title}</h2>
            <p className='text-gray-400 font-semibold'>{data.description}</p>
            <CardDescription className='text-emerald-600 font-semibold p-2'>{data.category.name}</CardDescription>
          </CardContent>
          <CardFooter>
            <div className='flex justify-between w-full '>
              <span>{data.price}EGP</span>
              <span><i className="fa-solid fa-star text-yellow-400"></i>{data.ratingsAverage}</span>
            </div>
          </CardFooter>
         <div className='flex flex-col gap-3'>
           <AddBtn id={data.id} />
          <WishListBtn id={data.id} />
         </div>
        </div>

      </Card>

<div className='container w-[80%] mx-auto mt-6'>
  <h2 className='my-5 font-semibold text-2xl text-emerald-500'>Related Products</h2>
  <div className='flex flex-wrap'>
    {res.data?.map((prod:Product)=>{
  return <SingleProduct product={prod} key={prod.id}/>
})}
  </div>
</div>

    </>
  )
}
