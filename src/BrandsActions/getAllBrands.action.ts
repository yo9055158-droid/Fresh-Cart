
export async function getAllBrands() {
    const res =await fetch("https://ecommerce.routemisr.com/api/v1/brands?limit=10")
    const payload=await res.json()
     return payload
 
}
