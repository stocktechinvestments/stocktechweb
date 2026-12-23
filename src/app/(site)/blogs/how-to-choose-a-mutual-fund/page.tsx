import type { Metadata } from 'next'
import Button from '@/components/Button'
import Contact from '@/components/Contact'
import React from 'react'

export const metadata: Metadata = {
    title: 'How to Choose a Mutual Fund | StockTech Investments',
    description: 'The main types of mutual funds, and the questions to ask about goals, risk, time and cost before you invest.',
}

const heading = 'font-bold md:text-2xl text-lg text-new-blue-300'
const text = 'font-medium text-new-dark-500 md:text-xl text-base leading-[1.2]'
const list = '-mt-3 pl-5 list-disc flex flex-col gap-1'

export default function page() {
    return (
        <>
            <Blog />
            <Contact />
        </>
    )
}

function Blog() {
    return (
        <section className='bg-new-light-500 w-full relative'>
            <div className='bg-new-light-500 max-w-[768px] w-full mx-auto mt-5 '>
                <div className='relative w-full flex flex-col gap-8'>
                    <h1 className='hero-heading md:text-[36px] text-[24px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        How to Choose a <strong className='text-new-green-500'>Mutual Fund.</strong>
                    </h1>

                    <div className='w-full'>
                        <img src="/assets/blogs/17.webp" alt="" className='md:h-[450px] h-[350px] block mx-auto' />
                    </div>

                    <div className='w-full relative flex flex-col gap-5'>
                        <p className={text}>
                            With so many mutual funds to choose from, it is easy to feel overwhelmed. This guide explains the main types of funds and the questions to ask before you invest.
                        </p>

                        <h2 className={heading}>What Is a Mutual Fund?</h2>
                        <p className={text}>
                            A mutual fund collects money from many investors and invests it in shares, bonds or other assets. A professional fund manager runs it. The value of your units goes up and down with the market.
                        </p>

                        <h2 className={heading}>Four Questions to Ask First</h2>
                        <ul className={list}>
                            <li><strong className='text-new-green-500'>What is the goal?</strong> Education, a house, retirement or a short-term need.</li>
                            <li><strong className='text-new-green-500'>When will you need the money?</strong> The shorter the time, the less risk you can usually afford.</li>
                            <li><strong className='text-new-green-500'>How much of a fall can you accept?</strong> Equity funds can lose value for months or years.</li>
                            <li><strong className='text-new-green-500'>What does it cost?</strong> Check the expense ratio and the exit load.</li>
                        </ul>

                        <h2 className={heading}>The Main Types of Funds</h2>
                        <ul className={list}>
                            <li><strong className='text-new-green-500'>Equity funds</strong> invest mostly in shares. They are meant for long periods and carry a high risk.</li>
                            <li><strong className='text-new-green-500'>Debt funds</strong> invest in bonds and similar instruments. They usually move less than equity funds, but they carry interest rate and credit risk. They are not the same as a fixed deposit.</li>
                            <li><strong className='text-new-green-500'>Hybrid funds</strong> hold both shares and debt. The risk depends on the mix.</li>
                            <li><strong className='text-new-green-500'>Liquid funds</strong> invest in very short-term instruments and are often used for money needed soon.</li>
                            <li><strong className='text-new-green-500'>ELSS funds</strong> are equity funds with a 3-year lock-in. They may qualify for a tax deduction under the old tax regime.</li>
                        </ul>

                        <h2 className={heading}>Check the Scheme Documents</h2>
                        <ul className={list}>
                            <li><strong className='text-new-green-500'>Riskometer:</strong> shows the risk level of the scheme.</li>
                            <li><strong className='text-new-green-500'>Scheme Information Document:</strong> explains where the money is invested and the charges.</li>
                            <li><strong className='text-new-green-500'>Benchmark:</strong> lets you compare the scheme with the market. Past performance does not show future results.</li>
                        </ul>

                        <h2 className={heading}>Regular Plans and Direct Plans</h2>
                        <p className={text}>
                            In a direct plan you invest with the fund house yourself. In a regular plan you invest through a distributor, who receives a commission that is included in the expense ratio. StockTech Investments is an AMFI-registered Mutual Fund Distributor (ARN-310674) and offers regular plans.
                        </p>

                        <h2 className={heading}>Want to Talk It Through?</h2>
                        <p className={text}>
                            Speak to Vinay Agrawal at StockTech Investments about the types of funds, KYC and how to start.
                        </p>

                        <p className='text-base text-new-dark-500'>This article is general information, not investment advice. Mutual Fund investments are subject to market risks, read all scheme related documents carefully.</p>

                        <div className='relative w-full'>
                            <Button name='Invest Now' path='https://ekyc.motilaloswal.com/partner/mfd/?kzZWSRubKJveEvdPSlKyT2Wu8sMrWJCBeLW7vgOPP/MvViI3pMgXNVgrTzdoiAUzHqcBed8t26M0AqMGjlvii2wJXcWPs8yoJfBfUh2TkjqOpZtOzECLZ2CUZtTUFvfy2V4XVZkvYv6GYTRi7lsbl3tokOjoSBcMRC/BFw6mmpc=' calssName='ml-auto block w-[fit-content] border border-new-green-500 max-[396px]:px-4 max-[396px]:py-2 py-4 px-6 rounded-md font-semibold bg-new-green-500 text-2xl text-new-light-500 hover:bg-new-blue-300 hover:border-new-blue-300' />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
