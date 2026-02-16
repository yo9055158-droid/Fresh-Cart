
"use client"
import { AddToWishList } from '@/wishListAction/addToWishList.action'
import { toast } from 'sonner'
import { useState } from 'react'

export default function WishListBtn({ id }: { id: string }) {
    const [isInWishlist, setIsInWishlist] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    async function addProductToWishList(id: string) {
        if (isLoading) return
        
        setIsLoading(true)
        const res = await AddToWishList(id)
        setIsLoading(false)

        if (res.status == "success") {
            setIsInWishlist(!isInWishlist)
            toast.success(res.message, {
                duration: 2000,
                position: 'top-center'
            })
        } else {
            toast.error(res.message, {
                duration: 2000,
                position: 'top-center'
            })
        }
    }

    return (
        <button
            onClick={() => addProductToWishList(id)}
            disabled={isLoading}
            className={`
                absolute top-4 right-4 z-10 p-2 rounded-full 
                transition-all duration-300 ease-in-out
                ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'}
                ${isInWishlist 
                    ? 'text-red-500' 
                    : 'text-gray-400 hover:text-red-400'
                }
            `}
        >
            <i className={`
                fa-solid fa-heart text-xl transition-all duration-300
                ${isInWishlist ? 'opacity-100' : 'opacity-70'}
            `}></i>
        </button>
    )
}