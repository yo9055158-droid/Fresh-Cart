export interface Cart {
  status: string
  numOfCartItems: number
  data: Data
}

export interface Data {
  _id: string
  cartOwner: string
  products: ProductCardType[]
  totalCartPrice: number
}

export interface ProductCardType {
  count: number
  _id: string
  product: Product2
  price: number
}

export interface Product2 {
  _id: string
  title: string
  price: number
  imageCover: string
  ratingsAverage: number
}
