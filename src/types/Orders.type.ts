export interface Product {
  _id: string
  title: string
  imageCover: string
  price: number
  category?: {
    name: string
  }
  brand?: {
    name: string
  }
}

export interface Order {
  _id: string
  user: {
    _id: string
    name: string
    email: string
  }
  cartItems: {
    _id: string
    product: Product
    price: number
    count: number
  }[]
  totalOrderPrice: number
  paymentMethodType: string
  isPaid: boolean
  isDelivered: boolean
  createdAt: string
  updatedAt: string
}

export interface ApiResponse {
  results: number
  metadata: {
    currentPage: number
    numberOfPages: number
    limit: number
  }
  data: Order[]
}