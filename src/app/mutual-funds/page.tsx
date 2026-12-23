import type { Metadata } from 'next'
import Button from '@/components/Button'
import Calculator from '@/components/Calculator'
import Contact from '@/components/Contact'
import React from 'react'

export const metadata: Metadata = {
    title: 'Mutual Funds in Varanasi: SIP and Lump Sum | StockTech Investments',
    description: 'Types of mutual funds, how they work, a SIP calculator, and how to start with an AMFI-registered Mutual Fund Distributor in Varanasi.',
}

export default function page() {
    return (
        <>
            <Hero />
            <AboutMutualFund />
            <Calculator />
            <TypeofMutual />
            <Mutual />
            <HowTo />
            <WhyMutual />
            <WhyUs />
            <Contact />
        </>
    )
}

function Hero() {
    return (
        <section className='bg-new-green-300 w-full z-[5]'>
            <div className='w-full relative flex gap-3 z-4 max-md:flex-col max-md:gap-10'>
                <div className='relative w-full pt-2'>
                    <h1 className='hero-heading text-[64px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        Invest for Your <span className='text-new-green-500'>Goals</span> with Mutual Funds
                    </h1>
                    <p className='text-3xl font-bold text-new-dark-500 mt-3 flex gap-2 items-end txt'
                        style={{ lineHeight: '1' }}>
                        <span className='text-new-green-500'>Through an AMFI-registered Mutual Fund Distributor.</span>
                    </p>

                    <p className='text-lg font-light text-new-dark-300 mt-5 max-w-lg '>
                        At StockTech Investments, we make mutual fund investing easy and understandable. Whether you&apos;re planning for the future, saving for a goal, or just starting out, we&apos;re here to guide you every step of the way.
                    </p>

                </div>
                <div className='relative z-[5] lg:w-full max-md:w-full flex justify-center items-center '>
                    <img src="/assets/mutual/banner-02.svg" alt="hero" className=' z-[5] relative' />
                </div>
            </div>
        </section>
    )
}

function AboutMutualFund() {
    return (
        <section className='relative w-full bg-new-light-500'>
            <div className="w-full relative flex gap-3 max-md:flex-col-reverse max-md:gap-10">
                <div className="relative w-full">
                    <h2 className='text-[40px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        What Are <strong className='text-new-green-500'>Mutual Funds?</strong>
                    </h2>
                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1.1' }}>
                        Mutual funds are professionally managed investment schemes where your money is pooled with money from other investors. This pool of money is then invested in a variety of financial assets like stocks, bonds, or a combination of both. These funds are managed by experienced fund managers who decide where and how to invest the pooled money based on the fund&apos;s goal.

                    </p>
                    <p className='text-xl font-medium text-new-dark-300 mt-5' style={{ lineHeight: '1.1' }}>
                        You don&apos;t need to be an expert to invest in mutual funds. You simply choose a fund that fits your financial goals and risk comfort, and the fund manager does the rest. It&apos;s one of the more accessible ways to begin investing. The value of your investment can go up or down.
                    </p>
                </div>
                <div className="relative lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/mutual/banner.svg" alt="hero" className='' />
                </div>
            </div>
        </section>
    )
}

function TypeofMutual() {
    return (
        <section className='bg-new-light-500 w-full'>
            <div className='w-full h-full relative flex gap-3 max-md:flex-col max-md:gap-10'>
                <div className="relative h-full lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/mutual/type-mutual.svg" alt="hero" />
                </div>
                <div className="w-full relative">
                    <h2 className='text-[35px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        How Do <strong className='text-new-green-500'>Mutual Funds</strong> Work?
                    </h2>

                    <p className='text-xl font-medium text-new-blue-300 mt-5' style={{ lineHeight: '1' }}>
                        Here&apos;s a simple breakdown:
                    </p>

                    <p className='text-lg font-light text-new-dark-300 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            You invest your money in a mutual fund of your choice.
                        </span>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Your money is combined with funds from other investors.
                        </span>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            A professional fund manager invests the pooled money in a diversified portfolio of assets.
                        </span>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            The performance of these assets determines your returns. This can include capital gains, dividends, or interest.
                        </span>
                        <span className='flex gap-3 items-start leading-[1.1]'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            The goal is to grow your wealth over time while managing risks. You can invest through a Systematic Investment Plan (SIP) or by making a one-time lump sum investment.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    )
}

function Mutual() {
    return (
        <section className='relative w-full bg-new-light-500'>
            <div className="w-full relative flex gap-3 max-md:flex-col-reverse max-md:gap-10">
                <div className="relative w-full">
                    <h2 className='text-[40px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        Types of Mutual Funds <strong className='text-new-green-500'>We Offer</strong>
                    </h2>
                    <p className='text-lg font-medium text-new-blue-300 mt-5' style={{ lineHeight: '1' }}>
                        Mutual funds come in different types to suit your needs and financial preferences. At StockTech Investments, we help you choose what&apos;s best for you:
                    </p>

                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Equity Mutual Funds
                        </span>

                    </p>
                    <ul className='mt-3 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Invest mostly in company stocks. Meant for long-term goals, with a high level of risk.
                        </li>
                        <li>
                            Options include Large Cap (well-established companies), Mid Cap (growing companies), and Small Cap (emerging companies).
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Debt Mutual Funds
                        </span>

                    </p>
                    <ul className='mt-3 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Invest in government bonds, corporate debt, and fixed-income products.
                        </li>
                        <li>
                            Generally less risky than equity funds, but returns are not fixed or guaranteed.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Hybrid Mutual Funds
                        </span>

                    </p>
                    <ul className='mt-3 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Combine both equity and debt investments.
                        </li>
                        <li>
                            A mix of growth and stability, with risk that depends on the scheme.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Liquid Mutual Funds
                        </span>
                    </p>
                    <ul className='mt-3 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Invest in short-term money market instruments.
                        </li>
                        <li>
                            Often used for short-term needs, emergency funds, or idle cash.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Tax Saving Funds (ELSS)
                        </span>

                    </p>
                    <ul className=' mt-3 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            May qualify for a tax deduction under the old tax regime, within legal limits.
                        </li>
                        <li>
                            Invest in equities with a lock-in period of 3 years.
                        </li>
                    </ul>

                </div>
                <div className="relative lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/mutual/typ.webp" alt="" width={514} height={559} className='' />
                </div>
            </div>
        </section>
    )
}

function HowTo() {
    return (
        <section className='bg-new-light-500 w-full'>
            <div className='w-full h-full relative flex gap-3 max-md:flex-col max-md:gap-10'>
                <div className="relative h-full lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/mutual/why.svg" alt="hero" />
                </div>
                <div className="w-full relative">
                    <h2 className='text-[35px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        How to Start <strong className='text-new-green-500'>Investing</strong> in Mutual Funds with Us.
                    </h2>

                    <p className='text-xl font-medium text-new-blue-300 mt-5' style={{ lineHeight: '1' }}>
                        Getting started with StockTech Investments is quick, smooth, and fully personalized. Here&apos;s how we help:
                    </p>

                    <p className='text-lg font-light text-new-dark-300 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Understand Your Financial Goals: Whether you&apos;re saving for retirement, education, a house, or simply growing your wealth, we help define your goals clearly.
                        </span>

                    </p>
                    <p className='text-lg font-light text-new-dark-300 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Assess Your Risk Profile: Everyone has a different comfort level with risk. We assess your profile to find funds that match your comfort with risk.
                        </span>
                    </p>
                    <p className='text-lg font-light text-new-dark-300 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Choose the Right Fund: Based on your goal and risk level, we help you select funds that match your needs, and explain the risk of each one.
                        </span>
                    </p>
                    <p className='text-lg font-light text-new-dark-300 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Pick an Investment Style: You can go with a SIP for regular, small investments or choose a one-time lump sum option. We help you decide what&apos;s best.
                        </span>
                    </p>
                    <p className='text-lg font-light text-new-dark-300 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Track and Adjust: Investing is a journey. We help you monitor performance regularly and suggest changes as life or markets evolve.
                        </span>
                    </p>
                    <p className='text-lg font-light text-new-dark-300 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Paperwork Made Easy: We take care of all the documentation and KYC requirements, ensuring a hassle-free onboarding process.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    )
}

function WhyMutual() {
    return (
        <section className='bg-new-light-500 w-full'>
            <div className='w-full h-full relative flex gap-3 max-md:flex-col max-md:gap-10'>

                <div className="w-full relative">
                    <h2 className='text-[35px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        Why Should You <strong className='text-new-green-500'>Invest</strong> in Mutual Funds ?
                    </h2>

                    <p className='text-xl font-medium text-new-blue-300 mt-5' style={{ lineHeight: '1' }}>
                        Mutual funds are a convenient way to invest for the long term. Here&apos;s why:
                    </p>

                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Diversification
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Your money is invested across many assets, which helps spread the risk.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Professional Management
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Professional fund managers choose and manage the investments.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Flexibility
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Choose funds that suit your goals, time frame, and comfort.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Tax Benefits
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            ELSS funds may qualify for a tax deduction under the old tax regime.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Start Small
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            You can begin with a small monthly SIP that suits your budget.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Liquidity
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Most mutual funds allow easy withdrawal whenever you need the money.
                        </li>
                    </ul>
                </div>

                <div className="relative h-full lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/mutual/new.webp" alt="" />
                </div>
            </div>
        </section>
    )
}

function WhyUs() {
    return (
        <section className='bg-new-light-500 w-full'>
            <div className='w-full h-full relative flex gap-3 max-md:flex-col max-md:gap-10'>

                <div className="relative h-full lg:w-full max-md:w-full flex justify-center items-center">
                    <img src="/assets/mutual/why-us.svg" alt="hero" />
                </div>

                <div className="w-full relative">
                    <h2 className='text-[35px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        Why Choose  <strong className='text-new-green-500'>StockTech Investments ?</strong>
                    </h2>

                    <p className='text-xl font-medium text-new-blue-300 mt-5' style={{ lineHeight: '1' }}>
                        When it comes to mutual funds, we don&apos;t believe in a one-size-fits-all approach. Here&apos;s what makes us different:
                    </p>

                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Personal Attention
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            We take time to understand your goals and risk level.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Experience That Matters
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Our founder, Mr. Vinay Agrawal, has over 10 years of stock market experience.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Registered Distributor
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            AMFI-registered Mutual Fund Distributor (ARN-310674). Demat accounts are opened with Motilal Oswal.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Transparent Process
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            Regular plans of mutual funds, on which we receive commission from the fund houses. No jargon.
                        </li>
                    </ul>
                    <p className='text-base font-bold text-new-dark-500 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-start leading-none'>
                            <img src="/assets/svg/check.svg" alt="" className='inline h-[20px]' />
                            Ongoing Support
                        </span>

                    </p>
                    <ul className='mt-1 list-disc leading-[1.1] block pl-5 font-light text-new-dark-300'>
                        <li>
                            We don&apos;t stop at investment. We track, report, and update you regularly.
                        </li>
                    </ul>
                </div>


            </div>
        </section>
    )
}
