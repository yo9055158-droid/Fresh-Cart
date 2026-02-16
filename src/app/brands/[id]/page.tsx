"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { toast } from "sonner"


interface Brand {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}

interface ApiResponse {
  data: Brand
}

export default function BrandDetails() {
  const router = useRouter()
  const params = useParams()
  const brandId = params.id 

  const [loading, setLoading] = useState(true)
  const [brand, setBrand] = useState<Brand | null>(null)


  async function getBrandDetails(id: string) {
    setLoading(true)
    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/brands/${id}`
      )
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Brand not found')
        }
        throw new Error('Failed to fetch brand details')
      }
      
      const data: ApiResponse = await response.json()
      console.log("Brand Details:", data)
      
      setBrand(data.data)
    } catch (error) {
      console.error("Error fetching brand details:", error)
      toast.error(error instanceof Error ? error.message : "Failed to load brand details")
      
      setTimeout(() => {
        router.push('/brands')
      }, 2000)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (brandId) {
      getBrandDetails(brandId as string)
    }
  }, [brandId])

 
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }


  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="spinner">
          <div className="bounce1"></div>
          <div className="bounce2"></div>
          <div className="bounce3"></div>
        </div>
      </div>
    )
  }


  if (!brand) {
    return (
          <h2 className="text-2xl font-semibold text-emerald-600 text-center my-5">Brand Not Found</h2>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
   
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
  
          <div className="h-48 bg-linear-to-r from-emerald-500 to-green-600 relative">
            <div className="absolute inset-0 bg-black opacity-10"></div>
          </div>

          <div className="relative px-6 pb-8">   
            <div className="flex justify-center">
              <div className="relative -mt-24 mb-4">
                <div className="relative w-48 h-48 rounded-2xl bg-white shadow-xl p-4 border-4 border-white">
                  <Image
                    src={brand?.image}
                    alt={brand?.name}
                    fill
                    className="object-contain p-2"
                    priority
                  />
                </div>
              </div>
            </div>

            
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {brand?.name}
              </h1>
              
              <p className="text-gray-500 mb-6">
                @{brand?.slug}
              </p>

            
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <div className="bg-gray-50 rounded-xl p-4 text-left">
                  <p className="text-sm text-gray-500 mb-1">Brand ID</p>
                  <p className="font-mono text-gray-700 break-all">{brand._id}</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 text-left">
                  <p className="text-sm text-gray-500 mb-1">Added Date</p>
                  <p className="text-gray-700">{formatDate(brand.createdAt)}</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 text-left">
                  <p className="text-sm text-gray-500 mb-1">Last Updated</p>
                  <p className="text-gray-700">{formatDate(brand.updatedAt)}</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 text-left">
                  <p className="text-sm text-gray-500 mb-1">Products Count</p>
                  <p className="text-gray-700">
                    <span className="text-emerald-600 font-semibold">Coming soon</span>
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

       
      </div>
    </div>
  )
}