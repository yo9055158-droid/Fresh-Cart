"use server"

export async function getRelatedProducts(catedId:string){
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${catedId}`)
    const payload=await res.json()
    return payload
}