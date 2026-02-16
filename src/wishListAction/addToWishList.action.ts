"use server"
import { getMyToken } from "@/utilities/getMyToken";

export async function AddToWishList(id:string){
  try{
      const token = await getMyToken()

    if(!token) throw new Error ("you should logged in first")

      const res =  await fetch("https://ecommerce.routemisr.com/api/v1/wishlist",{
            method:"POST",
            headers:{
                token:token,
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                productId:id
            })
        })

        const payload=await res.json()
        return payload
  }catch(error){
    return error
  }
}