import React from 'react'
import { type Metadata } from 'next'
import Header from '../_components/Blogs/Header'
import BlogList from '../_components/Blogs/BlogList'

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read stories of impact, volunteer experiences, and updates from Bhumi NGO — voices for change sharing stories that inspire action.",
  openGraph: {
    title: "Blog | Bhumi NGO",
    description:
      "Read stories of impact, volunteer experiences, and updates from Bhumi NGO — voices for change sharing stories that inspire action.",
  },
}

const page = () => {
  return (
    <div>
        <Header/>
        <BlogList/>
        
    </div>
  )
}

export default page