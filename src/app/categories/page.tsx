"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { toast } from "sonner"
import { getAllCategories } from "@/CategoryActions/getAllCategories.action"


interface Category {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}


interface ApiResponse {
  results: number
  metadata: {
    currentPage: number
    numberOfPages: number
    limit: number
    nextPage?: number
  }
  data: Category[]
}

export default function Categories() {
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState<Category[]>([])

  const [totalResults, setTotalResults] = useState(0)

 
  async function getCategories(page: number = 1) {
    setLoading(true)
    try {
     
      const data: ApiResponse = await getAllCategories()
      
      if (data) {
        setCategories(data.data)
       
        setTotalResults(data.results)
      }
    } catch (error) {
      console.error("Error fetching categories:", error)
      toast.error("Failed to load categories",{
        duration:2000,
        position:"top-center"
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getCategories()
  }, [])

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

  return (
    <div className="container mx-auto px-4 py-8">
    
      <h1 className="text-4xl font-bold mb-4 text-center text-emerald-600">
        Shop by Category
      </h1>
      
  
      <div className="mb-8 text-center">
        <p className="text-gray-600 text-lg">
          Explore <span className="font-semibold text-emerald-600">{totalResults}</span> categories
        </p>
        
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {categories.map((category) => (
          <Link 
            href={`/categories/${category._id}`} 
            key={category._id}
            className="block group"
          >
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 h-full">
             
              <div className="relative h-48 w-full bg-gray-50 p-6 flex items-center justify-center">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={150}
                  height={150}
                  className="object-contain max-h-36 w-auto transition-transform duration-300 group-hover:scale-110"
                  
                />
              </div>
              
              
              <div className="p-4 text-center border-t border-gray-100">
                <h3 className="font-bold text-lg text-gray-800 mb-1 group-hover:text-emerald-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-400">
                  {category.slug}
                </p>
                <p className="text-xs text-emerald-600 mt-2 font-medium">
                  Click for details →
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}