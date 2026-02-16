"use client";
import React, { useContext, useState } from 'react'
import { Controller, useForm } from 'react-hook-form';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams, useRouter } from 'next/navigation';
import { CheckoutSchema, CheckoutSchemaType } from '@/schema/Chekout.schema';
import { CheckoutPayment } from '@/checkoutActions/checkout.action';
import { CartContext } from '@/context/CartContext';


export default function Checkout() {
   const { NumperOfItems, setNumperOfItems } = useContext(CartContext)!
  const {id}:{id:string}=useParams()
  const[type,setType]=useState('')
  const router = useRouter()
  const form = useForm<CheckoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: ""
    },
    resolver: zodResolver(CheckoutSchema)
  })
  const { handleSubmit } = form

  async function handleCheckout(values:CheckoutSchemaType) {
   const res = await CheckoutPayment(id,values,type)
 if(res.status=="success"&&type=="visa"){
    router.push(res.session.url)
 }
 if(res.status=="success"&&type=="cash"){
    router.push("/allorders")
 }
  }

  return (
    <div className='w-[50%] mx-auto my-7 '>
      <h2 className='text-2xl text-center font-bold'>Chekout</h2>
      <form className='flex flex-col gap-2.5 ' onSubmit={handleSubmit(handleCheckout)}>


        <FieldGroup>
          <Controller
            name="details"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Details</FieldLabel>
                <Input
                  {...field}

                  aria-invalid={fieldState.invalid}
                  type='text'
                  autoComplete="on"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <FieldGroup>
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Phone</FieldLabel>
                <Input
                  {...field}

                  aria-invalid={fieldState.invalid}
                  type='tel'
                  autoComplete="on"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <FieldGroup>
          <Controller
            name="city"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>City</FieldLabel>
                <Input
                  {...field}

                  aria-invalid={fieldState.invalid}
                  type='text'
                  autoComplete="on"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

       <div className='flex gap-4'>
         <Button onClick={()=>{setType("cash"),setNumperOfItems(0)}} className='bg-emerald-600 w-1/2 mt-5' type='submit'>Pay now Cash</Button>
        <Button onClick={()=>setType("visa")} className='bg-emerald-600 w-1/2 my-5' type='submit'>Pay now Visa</Button>
       </div>
      </form>
    </div>
  )
}
