"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { toast } from "sonner"
import { getSpecificCategories } from "@/CategoryActions/GetSpecificCategory.action"


interface Category {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}

interface ApiResponse {
  data: Category
}

export default function CategoryDetails() {
  const router = useRouter()
  const params = useParams()
  const categoryId = params.id

  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState<Category | null>(null)


  async function getCategoryDetails(id: string) {
    setLoading(true)
    try {
      const data: ApiResponse = await getSpecificCategories(id)
      console.log("Category Details:", data)
      
      setCategory(data.data)
    } catch (error) {
      console.error("Error fetching category details:", error)
      toast.error(error instanceof Error ? error.message : "Failed to load category details",{
        duration:2000,
        position:"top-center"
      })
      
      setTimeout(() => {
        router.push('/categories')
      }, 2000)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (categoryId) {
      getCategoryDetails(categoryId as string)
    }
  }, [categoryId])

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

  if (!category) {
    return (
     
          <h2 className="text-2xl font-semibold text-emerald-500 my-5 text-center">Category Not Found</h2>
          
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
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-contain p-2"
                    priority
                  />
                </div>
              </div>
            </div>

          
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {category.name}
              </h1>
              
              <p className="text-gray-500 mb-6">
                @{category.slug}
              </p>

             
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <div className="bg-gray-50 rounded-xl p-4 text-left">
                  <p className="text-sm text-gray-500 mb-1">Category ID</p>
                  <p className="font-mono text-gray-700 break-all">{category._id}</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 text-left">
                  <p className="text-sm text-gray-500 mb-1">Added Date</p>
                  <p className="text-gray-700">{formatDate(category.createdAt)}</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 text-left md:col-span-2">
                  <p className="text-sm text-gray-500 mb-1">Description</p>
                  <p className="text-gray-700">
                    Explore all products in the {category.name} category. Find the best deals and latest arrivals.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 justify-center mt-8">
                
                <button
                  onClick={() => router.push('/categories')}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  All Categories
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}