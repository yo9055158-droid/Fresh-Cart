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
import { registerSchema, registerSchemaType } from '@/schema/register.schema';
import axios from 'axios';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function Register() {
  const router = useRouter()
  const form = useForm<registerSchemaType>({
    defaultValues: {

      "name": "",
      "email": "",
      "password": "",
      "rePassword": "",
      "phone": ""
    },
    resolver: zodResolver(registerSchema)
  })
  const { handleSubmit } = form

  function handleRegister(values: registerSchemaType) {

    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", values).then(() => {
      toast.success("you registered successfully", {
        duration: 3000,
        position: "top-center"
      })
      router.push("/login")
    }).catch((err) => {
      toast.error(err.response.data.message, {
        duration: 3000,
        position: "top-center"
      })
    })
  }

  return (
    <div className='w-[50%] mx-auto my-7 '>
      <h2 className='text-2xl text-center font-bold'>Register</h2>
      <form onSubmit={handleSubmit(handleRegister)}>
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Name</FieldLabel>
                <Input
                  {...field}

                  // aria-invalid={fieldState.invalid}
                  type='text'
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
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Email</FieldLabel>
                <Input
                  {...field}

                  // aria-invalid={fieldState.invalid}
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

                  // aria-invalid={fieldState.invalid}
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

        <FieldGroup>
          <Controller
            name="rePassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>RePassword</FieldLabel>
                <Input
                  {...field}

                  // aria-invalid={fieldState.invalid}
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

        <FieldGroup>
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Phone</FieldLabel>
                <Input
                  {...field}

                  // aria-invalid={fieldState.invalid}
                  type='numper'
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <Button className='bg-emerald-600 w-full my-5' type='submit'>Register</Button>
      </form>
    </div>
  )
}
