import React from 'react'
import Button from './Button'

export default function About() {
    return (
        <section className='relative w-full bg-new-light-500'>
            <div className="w-full relative flex gap-3 max-md:flex-col-reverse max-md:gap-10">
                <div className="relative w-full">
                    <h2 className='text-[40px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        Your Trusted Guide to <strong className='text-new-green-500'>Smart Investing.</strong>
                    </h2>
                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1' }}>
                        At <strong>StockTech Investments</strong>, we&apos;re more than just a stock market service — we&apos;re your partners in long-term financial growth.
                    </p>
                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1' }}>
                        The company is led by <strong>Mr. Vinay Agrawal</strong>, who has over 10 years of experience in the stock market.
                    </p>
                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1' }}>
                        We help you open a demat account with Motilal Oswal and invest in mutual funds. Whether you&apos;re just starting out or already investing, we&apos;re here to help you invest responsibly.
                    </p>
                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1' }}>
                        We don&apos;t just offer a platform to invest — we help you understand your choices in <strong>shares and mutual funds</strong>, and the risks that come with them.
                    </p>
                </div>
                <div className="relative lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/bg/img.webp" alt="Vinay Agrawal, StockTech Investments" className='' />
                </div>
            </div>
        </section>
    )
}
