import React from 'react'
import { type Metadata } from 'next'
import Header from '../_components/GetInvoled/Header'
import Register from '../_components/GetInvoled/Register'

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Join the movement — register as a Bhumi volunteer and help build a brighter future for children and youth across India.",
  openGraph: {
    title: "Get Involved | Bhumi NGO",
    description:
      "Join the movement — register as a Bhumi volunteer and help build a brighter future for children and youth across India.",
  },
}

const page = () => {
  return (
    <div>
        <Header/>
        <Register/>
    </div>
  )
}

export default page