"use client"

import React, { useContext, useEffect, useState } from "react"
import Image from "next/image"
import { toast } from "sonner"
import { GetUserWish } from "@/wishListAction/getUserWish.action"
import { RemoveWishItem } from "@/wishListAction/removeWishItem.action"
import { addToCart } from "@/CartActions/addToCart.action"
import { CartContext } from "@/context/CartContext"
import { WishType } from "@/types/Wish.type"

export default function WishList() {
  const {NumperOfItems,setNumperOfItems} = useContext(CartContext)!
  const [loading, setLoading] = useState(true)
  const [disableFlag, setDisableFlag] = useState(false)
  const [products, setProducts] = useState<WishType[]>([])


  async function getUserWishProducts() {
    setLoading(true)

    const res = await GetUserWish()
console.log(res.data );

    if (res.status === "success") {
      const wishProducts = res.data

      setProducts(wishProducts)
     
    }

    setLoading(false)
  }

  async function removeProductFromWishList(id: string) {
 const res = await RemoveWishItem(id)
    if(res.status=="success"){
      toast.success("product is removed successfully",{
        position:"top-center",
        duration:2000
      })
      setProducts(res.data.products)
      setDisableFlag(false)
      getUserWishProducts()
    }else{
      toast.error("product can't be removed now",{
        position:"top-center",
        duration:2000
      })
      setDisableFlag(false)
    }

  }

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

  useEffect(() => {
    getUserWishProducts()
  }, [])


  return (
    <>
    {loading? <div className="spinner">
        <div className="bounce1"></div>
        <div className="bounce2"></div>
        <div className="bounce3"></div>
      </div>:products.length>0?  <div className="w-3/4 mx-auto my-5">
      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
        <table className="w-full text-sm text-left text-body">
          <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
            <tr>
              <th className="px-16 py-3">
                <span className="sr-only">Image</span>
              </th>
              <th className="px-6 py-3 font-medium">Product</th>
              <th className="px-6 py-3 font-medium">Price</th>
              <th className="px-6 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod:WishType) => (
              <tr
                key={prod._id}
                className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
              >
                <td className="p-4">
                  <Image
                    src={prod.imageCover}
                    alt={prod.title}
                    width={96}
                    height={96}
                  />
                </td>

                <td className="px-6 py-4 font-semibold text-heading">
                  {prod.title}
                </td>

                <td className="px-6 py-4 font-semibold text-heading">
                  {prod.price} EGP
                </td>

                <td className="px-6 py-4 ">
                    <div className="flex gap-3">
                       <button disabled={disableFlag} onClick={()=>removeProductFromWishList(prod._id)} className="disabled:text-slate-800 font-medium text-red-600 hover:underline cursor-pointer">Remove</button>
                       <button disabled={disableFlag} onClick={()=>{
                        addProductToCart(prod._id)}} className="disabled:text-slate-800 font-medium text-emerald-600 hover:underline cursor-pointer">Add to card</button>
                        
                    </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>:<h1 className="text-2xl text-emerald-600 text-center">
        No products in your wishlist
      </h1>}
    </>
  )
}
