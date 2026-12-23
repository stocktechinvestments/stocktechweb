import type { Metadata } from 'next'
import About from '@/components/About'
import Button from '@/components/Button'
import Contact from '@/components/Contact'
import React from 'react'

export const metadata: Metadata = {
    title: 'About Us | StockTech Investments',
    description: 'StockTech Investments, Varanasi, is led by Vinay Agrawal, with over 10 years of experience in the stock market.',
}

export default function AboutUs() {
    return (
        <>
            <AboutHeader />
            <About />
            <OurMission />
            <OurVision />
            <Contact />
        </>
    )
}

function AboutHeader() {
    return (
        <section className='bg-new-green-300 w-full z-[5]'>
            <div className='w-full relative flex gap-3 z-4 max-md:flex-col max-md:gap-10'>
                <div className='relative w-full pt-3 flex flex-col justify-center'>
                    <h1 className='hero-heading text-[50px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        Supporting Your <span className='text-new-green-500'>Financial</span> Journey with Trust and Expertise
                    </h1>

                    <p className='text-lg font-light text-new-dark-300 mt-5 max-w-lg '>
                        At StockTech Investments, we combine experience, honesty, and clear explanations to help you invest responsibly.
                    </p>

                </div>
                <div className='relative z-[5] lg:w-full max-md:w-full max-md:flex justify-center items-center '>
                    <img src="/assets/bg/about-bg.webp" alt="" width={600} height={368} className=' z-[5] relative' />
                </div>
            </div>
        </section>
    )
}

function OurMission() {
    return (
        <section className='bg-new-light-500 w-full'>
            <div className='w-full h-full relative flex gap-3 max-md:flex-col max-md:gap-10'>
                <div className="relative h-full lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/svg/mission.svg" alt="hero" />
                </div>
                <div className="w-full relative">
                    <h2 className='text-[35px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        <strong className='text-new-green-500'>Our Mission.</strong>
                    </h2>

                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1' }}>
                        Our mission is to help you take control of your financial journey with clarity, confidence, and the right guidance. Whether you&apos;re investing for the first time or planning your next move, we&apos;re here to make the process simpler and smarter for you.
                    </p>
                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1' }}>
                        At StockTech Investments, it&apos;s all about understanding your goals, your concerns, and your vision for the future. We work with you closely, offer support at every step, and explain the risks so that you can make your own decisions.
                    </p>
                </div>
            </div>
        </section>
    )
}
function OurVision() {
    return (
        <section className='relative w-full bg-new-light-500'>
            <div className="w-full relative flex gap-3 max-md:flex-col-reverse max-md:gap-10">
                <div className="relative w-full">
                    <h2 className='text-[40px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        <strong className='text-new-green-500'>Our Vision.</strong>
                    </h2>
                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1' }}>
                        Our vision is to be your go-to partner for building a secure and rewarding financial future. We want to make investing something you feel confident about — not confused by.

                    </p>
                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1' }}>
                        We see a future where you can achieve your financial dreams with less stress and more clarity. Whether it&apos;s saving for your child&apos;s education, buying your dream home, or retiring with peace of mind — we&apos;re here to walk that path with you. With trust, transparency, and personalized care, we aim to give you confidence in every financial step you take.
                    </p>

                </div>
                <div className="relative lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/svg/vision.webp" alt="" width={416} height={350} />
                </div>
            </div>
        </section>
    )
}
