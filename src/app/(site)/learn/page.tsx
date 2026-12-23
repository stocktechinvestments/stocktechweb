import type { Metadata } from 'next'
import Button from '@/components/Button'
import Contact from '@/components/Contact'
import React from 'react'

export const metadata: Metadata = {
    title: 'Stock Market Training in Varanasi | StockTech Investments',
    description: 'Stock market training in Varanasi on technical analysis, options and long-term investing. Free for clients who open a demat account through us.',
}

export default function page() {
    return (
        <>
            <Hero />
            <Learn />
            <Contact/>
        </>
    )
}

function Hero() {
    return (
        <section className='bg-new-green-300 w-full z-[5]'>
            <div className='w-full relative flex gap-3 z-4 max-md:flex-col max-md:gap-10'>
                <div className='relative w-full pt-2'>
                    <h1 className='hero-heading text-[54px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        Understand the Stock Market with <span className='text-new-green-500'>Guided Learning</span>
                    </h1>
                    <p className='text-xl font-bold text-new-dark-500 mt-3 flex gap-2 items-end txt'
                        style={{ lineHeight: '1.2' }}>
                        <span className='text-new-green-500'>New to the Stock Market? Start with the Basics.</span>
                    </p>

                    <p className='text-lg font-light text-new-dark-300 mt-5 max-w-lg '>
                        Learn about technical analysis, options and long-term investing. Sessions are free for clients who open a demat account through us.
                    </p>


                </div>
                <div className='relative z-[5] lg:w-full max-md:w-full flex justify-center items-center '>
                    <img src="/assets/svg/blog.svg" alt="hero" className=' z-[5] relative' />
                </div>
            </div>
        </section>
    )
}

function Learn() {
    return (
        <section className="relative w-full bg-new-light-500">
            <div className="w-full relative flex gap-3 max-md:flex-col-reverse max-md:gap-10">

                <div className="relative w-full">
                    <h2 className="text-[35px] font-bold text-new-blue-300" style={{ lineHeight: '1.1' }}>
                        Learn How the <strong className="text-new-green-500">Stock Market Works</strong>
                    </h2>
                    <p className="text-xl font-medium text-new-dark-300 mt-5">
                        From technical analysis to swing trading, our sessions explain the ideas and the risks. They are for education only and are not a recommendation to buy or sell any security.
                    </p>
                    <p className="text-xl font-semibold text-new-dark-500 mt-5">
                        Free for clients who open a demat account through us:
                    </p>

                    <p className='text-lg font-light text-new-dark-300 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            <strong className='text-new-green-500 font-semibold'>Technical Analysis :</strong>
                            Understand market trends and price movements.
                        </span>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            <strong className='text-new-green-500 font-semibold'>Option Chain Analysis :</strong>
                            Learn to read and interpret option data.
                        </span>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            <strong className='text-new-green-500 font-semibold'>Option Trading Strategies:</strong>
                            Learn how common strategies work, and how they can lose money. Options carry a high risk.
                        </span>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            <strong className='text-new-green-500 font-semibold'>Long-Term Portfolio Building:</strong>
                            Learn how to spread investments over time.
                        </span>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            <strong className='text-new-green-500 font-semibold'>Swing Trading Strategies:</strong>
                            Understand how short- to medium-term trades are planned.
                        </span>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            <strong className='text-new-green-500 font-semibold'>Candlestick Patterns:</strong>
                            Learn to read price charts.
                        </span>
                    </p>


                </div>

                <div className="relative lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/mutual/learn.svg" alt="hero" />
                </div>
            </div>
        </section>
    )
}
