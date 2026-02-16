"use client"
import { addToCart } from '@/CartActions/addToCart.action'
import { Button } from '@/components/ui/button'
import { CartContext } from '@/context/CartContext'
import React, { useContext } from 'react'
import { toast } from 'sonner'

export default function AddBtn({id}:{id:string}) {
   const{NumperOfItems,setNumperOfItems} = useContext(CartContext)!
   async function addProductToCart(id:string) {
        const res = await addToCart(id)
    
     
            if(res.status=="success"){
            toast.success(res.message,{
                duration:2000,
                position:'top-center'
            })
            setNumperOfItems(NumperOfItems+1)
        }else{
           toast.error(res.message,{
                duration:2000,
                position:'top-center'
            }) 
        }
        
        
    }
  return (
    <>
        <Button onClick={()=>addProductToCart(id)} className='bg-emerald-600 w-full'>Add To Cart</Button>
    </>
  )
}
