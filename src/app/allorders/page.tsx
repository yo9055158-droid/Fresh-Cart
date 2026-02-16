"use client"
import React, { useEffect, useState } from "react"
import Image from "next/image"
import { toast } from "sonner"
import axios from "axios"
import { ApiResponse, Order } from "@/types/Orders.type"

export default function Orders() {
  const [loading, setLoading] = useState(true)
  const [orders, setOrders] = useState<Order[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalResults, setTotalResults] = useState(0)

  async function getOrders(page: number = 1) {
    setLoading(true)
    try {
     
      const response = await axios.get<ApiResponse>(
        `https://ecommerce.routemisr.com/api/v1/orders/`,
        {
          params: {
            page: page,
            limit: 5
          }
        }
      )
      
      console.log("API Response:", response.data)
      
      if (response.data) {
        setOrders(response.data.data)
        setCurrentPage(response.data.metadata.currentPage)
        setTotalPages(response.data.metadata.numberOfPages)
        setTotalResults(response.data.results)
      }
    } catch (error) {
      console.error("Error fetching orders:", error)
      toast.error("Failed to load orders",{
        duration:2000,
       position:"top-center"
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getOrders(currentPage)
  }, [currentPage])


  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1)
    }
  }

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1)
    }
  }

 

  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-EG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="spinner">
        <div className="bounce1"></div>
        <div className="bounce2"></div>
        <div className="bounce3"></div>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <h1 className="text-2xl text-emerald-600 text-center my-10">
        No orders found
      </h1>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-emerald-500 text-center">All Orders</h1>
      
      
      <p className="mb-4 text-emerald-500 font-semibold text-2xl">
        Total Orders: {totalResults}
      </p>

     
      {orders.map((order) => (
        <div key={order._id} className="mb-8 bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
         
          <div className="bg-gray-50 p-4 border-b border-gray-200">
            <div className="flex flex-wrap justify-between items-center">
              <div>
               
                <p className="text-sm text-gray-600">
                  Date: <span className="font-medium">{formatDate(order.createdAt)}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-emerald-600">
                  Total: {order.totalOrderPrice} EGP
                </p>
               
              </div>
            </div>
          </div>

         
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm text-left text-body">
              <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                <tr>
                  <th className="px-16 py-3">
                    <span className="sr-only">Image</span>
                  </th>
                  <th className="px-6 py-3 font-medium">Product</th>
                  <th className="px-6 py-3 font-medium">Price</th>
                  <th className="px-6 py-3 font-medium">Quantity</th>
                  <th className="px-6 py-3 font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.cartItems.map((item) => (
                  <tr
                    key={item._id}
                    className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                  >
                    <td className="p-4">
                      <Image
                        src={item.product.imageCover}
                        alt={item.product.title}
                        width={96}
                        height={96}
                        className="object-cover rounded"
                      />
                    </td>

                    <td className="px-6 py-4 font-semibold text-heading">
                      {item.product.title}
                    </td>

                    <td className="px-6 py-4">
                      {item.price} EGP
                    </td>

                    <td className="px-6 py-4">
                      {item.count}
                    </td>

                    <td className="px-6 py-4 font-semibold">
                      {item.price * item.count} EGP
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

     
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
        
          <button
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg border ${
              currentPage === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Previous
          </button>
  
          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-lg border ${
              currentPage === totalPages
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Next
          </button>
        </div>
      )}

    
      <div className="text-center text-sm text-gray-600 mt-4">
        Page {currentPage} of {totalPages}
      </div>
    </div>
  )
}