"use client"
import React, { useEffect, useState } from "react"
import Image from "next/image"
import { toast } from "sonner"
import { getAllBrands } from "@/BrandsActions/getAllBrands.action"
import Link from "next/link"


interface Brand {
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
  data: Brand[]
}

export default function Brands() {
  const [loading, setLoading] = useState(true)
  const [brands, setBrands] = useState<Brand[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)


  async function getBrands() {
    setLoading(true)
    try {
     
      const data: ApiResponse = await getAllBrands()
      
      console.log("Brands API Response:", data)
      
      if (data) {
        setBrands(data.data)
        setTotalResults(data.results)
      }
    } catch (error) {
      console.error("Error fetching brands:", error)
      toast.error("Failed to load brands")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getBrands()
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
       Brands
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {brands.map((brand) => (
          <Link href={`/brands/${brand._id}`} >
          <div
            key={brand._id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
          >
           
            <div className="relative h-48 w-full bg-gray-50 p-6 flex items-center justify-center">
              <Image
                src={brand.image}
                alt={brand.name}
                width={150}
                height={150}
                className="object-contain max-h-36 w-auto"
                priority={currentPage === 1 && brands.indexOf(brand) < 4}
              />
            </div>
            
           
            <div className="p-4 text-center border-t border-gray-100">
              <h3 className="font-bold text-lg text-gray-800 mb-1">
                {brand.name}
              </h3>
              <p className="text-xs text-gray-400">
                ID: {brand._id.slice(-6)}
              </p>
              
            
              <button 
                className="mt-3 text-sm text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
                onClick={() => toast.info(`Showing products from ${brand.name} - Coming soon!`)}
              >
                View Products →
              </button>
            </div>
          </div>
          </Link>
        ))}
      </div>

    
    </div>
  )
}