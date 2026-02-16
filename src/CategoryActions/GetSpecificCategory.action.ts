
export async function getSpecificCategories(id:string) {
    const res =await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
     if (!res) throw new Error('Failed to fetch category details')
const payload=await res.json()
     return payload
}
