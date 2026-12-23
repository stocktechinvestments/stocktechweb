import type { Metadata } from 'next'

import Advice from '@/components/Advice'
import Blogs from '@/components/Blogs'
import Calculator from '@/components/Calculator'
import Contact from '@/components/Contact'
import Experience from '@/components/Experience'
import FAQ from '@/components/FAQ'
import Hero from '@/components/Hero'
import MutualFund from '@/components/MutualFund'
import PopForm from '@/components/PopForm'
import Services from '@/components/Services'
import ServicesTwo from '@/components/ServicesTwo'
import Sponsor from '@/components/Sponsor'
import Testimonials from '@/components/Testimonials'
import React from 'react'

export const metadata: Metadata = {
    title: 'Demat Account and Mutual Funds in Varanasi | StockTech Investments',
    description: 'Open a demat account with Motilal Oswal or invest in mutual funds with StockTech Investments, Sigra, Varanasi. AMFI-registered Mutual Fund Distributor (ARN-310674).',
}

export default function page() {
  return (
    <>
      <Hero />
      <Sponsor/>
      {/* <About /> */}
      <MutualFund/>
      <Services/>
      <Experience/>
      <ServicesTwo/>
      <Advice/>
      <Calculator/>
      <Blogs/>
      <Testimonials/>
      <FAQ/>
      <Contact/>
      <PopForm/>
    </>
  )
}
