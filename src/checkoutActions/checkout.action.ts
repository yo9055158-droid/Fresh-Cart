"use server"
import { CheckoutSchemaType } from '@/schema/Chekout.schema';
import { getMyToken } from '@/utilities/getMyToken'

export async function CheckoutPayment(cardID: string, formValues: CheckoutSchemaType ,type:string) {
    const url =process.env.NEXT_URL
    const token =await getMyToken();
    if (!token) throw new Error("you should login first")

   if(type=="visa"){
     const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cardID}?url=${url}`, {
        method: "POST",
        headers: {
            token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            shippingAddress: formValues
        })
    })

    const payload = await res.json()
    return payload
   }

   if(type=="cash"){
     const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cardID}`, {
        method: "POST",
        headers: {
            token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            shippingAddress: formValues
        })
    })
    
    const payload = await res.json()
    return payload
   }

}
