
export async function getAllCategories() {
    const res =await fetch("https://ecommerce.routemisr.com/api/v1/categories?limit=10")
    const payload=await res.json()
     return payload
}
