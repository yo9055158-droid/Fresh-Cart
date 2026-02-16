"use client";
import React from 'react'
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
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { loginSchema, loginSchemaType } from '@/schema/login.schema';
import { signIn } from 'next-auth/react';

export default function Login() {
  const router = useRouter()
  const form = useForm<loginSchemaType>({
    defaultValues: {

      "email": "",
      "password": ""
    },
    resolver: zodResolver(loginSchema)
  })
  const { handleSubmit } = form

  async function handleLogin(values: loginSchemaType) {
    
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/"
    })
  
    if (res?.ok) {
      toast.success("you logged successfully", {
        duration: 3000,
        position: "top-center"
      })
      window.location.href="/"
    } else {
      toast.error(res?.error, {
        duration: 3000,
        position: "top-center"
      })
    }
  }

  return (
    <div className='w-[50%] mx-auto my-7 '>
      <h2 className='text-2xl text-center font-bold'>Login</h2>
      <form className='flex flex-col gap-4' onSubmit={handleSubmit(handleLogin)}>

        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Email</FieldLabel>
                <Input
                  {...field}

                  aria-invalid={fieldState.invalid}
                  type='email'
                  autoComplete="off"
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
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Password</FieldLabel>
                <Input
                  {...field}

                  aria-invalid={fieldState.invalid}
                  type='password'
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>



        <Button className='bg-emerald-600 w-full my-5' type='submit'>Login</Button>
      </form>
    </div>
  )
}
