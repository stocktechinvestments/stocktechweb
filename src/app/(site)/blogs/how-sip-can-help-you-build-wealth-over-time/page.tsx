import type { Metadata } from 'next'
import Button from '@/components/Button'
import Contact from '@/components/Contact'
import React from 'react'

export const metadata: Metadata = {
    title: 'How SIPs Work | StockTech Investments',
    description: 'What a SIP is, how compounding and rupee cost averaging work, and the risks to know before you start.',
}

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
                        How <strong className='text-new-green-500'>SIPs</strong> Can Help You Build <strong className='text-new-green-500'>Wealth</strong> Over Time.
                    </h1>

                    <div className='w-full'>
                        <img src="/assets/blogs/16.webp" alt="" className='md:h-[450px] h-[350px] block mx-auto' />
                    </div>

                    <div className='w-full relative flex flex-col gap-5'>
                        <p className='font-medium text-new-dark-500 md:text-xl text-base leading-[1.2]'>
                            When it comes to building long-term wealth, most people either delay investing or wait for the “right time.” One simple way to invest regularly is a <strong className='text-new-green-500'>Systematic Investment Plan</strong>, also known as <strong className='text-new-green-500'>SIP</strong>. Let&apos;s understand how SIPs work and how they can help you reach your financial goals over time.
                        </p>

                        <h2 className='font-bold md:text-2xl text-lg text-new-blue-300'>What Is a SIP and Why Is It So Popular?</h2>
                        <p className='font-medium text-new-dark-500 md:text-xl text-base leading-[1.2]'>
                            A Systematic Investment Plan (SIP) is a way to invest a fixed amount of money in a <strong className='text-new-green-500'>Mutual Funds</strong> scheme at regular intervals—usually monthly. SIPs make investing easy for everyone, especially for beginners who may not have a large lump sum to invest. With as little as <strong className='text-new-green-500'>₹2,000 per month,</strong> you can start your investment journey.
                            <br />
                            <br />
                            What makes SIPs popular is their simplicity and flexibility. You can choose how much to invest, when to invest, and for how long. There&apos;s no need to worry about timing the market or trying to guess when it&apos;s going up or down. SIPs work on the principle of regular investing, so you do not have to decide when to invest each time.
                        </p>
                        <h2 className='font-bold md:text-2xl text-lg text-new-blue-300'>The Power of Compounding - How Small Steps Become Big Over Time</h2>
                        <p className='font-medium text-new-dark-500 md:text-xl text-base leading-[1.2]'>
                            One of the biggest benefits of SIPs is the <strong className='text-new-green-500'>power of compounding.</strong> This means you earn returns not just on your investment, but also on the returns your investment generates over time. Losses can compound too, so the value can go down as well as up.
                            <br />
                            <br />
                            For example, ₹2,000 a month for 15 years is a total investment of ₹3.6 lakh. At an assumed return of 12% a year it would become about ₹10 lakh, and at 6% about ₹5.8 lakh. These figures only show how compounding works. Actual returns change every year, can be negative, and are not guaranteed.
                            <br /><br />
                            The key here is <strong className='text-new-green-500'>consistency and patience.</strong> Starting early gives your money more time in the market. You don&apos;t need to invest a big amount—you just need to stay regular with your SIPs.
                        </p>
                        <h2 className='font-bold md:text-2xl text-lg text-new-blue-300'>What Is Rupee Cost Averaging?</h2>
                        <p className='font-medium text-new-dark-500 md:text-xl text-base leading-[1.2]'>
                            One of the biggest worries for investors is: “What if the market crashes after I invest?” When you invest through SIPs, you buy more units when the market is low and fewer units when the market is high. This is known as <strong className='text-new-green-500'> rupee cost averaging.</strong>
                            <br />
                            <br />
                            This spreads your buying price over time, so you do not depend on a single day&apos;s price. It is a <strong className='text-new-green-500'>disciplined</strong> way to invest, but it does not guarantee a profit or protect you from a loss in a falling market.
                        </p>
                        <h2 className='font-bold md:text-2xl text-lg text-new-blue-300'>SIPs Help You Build Financial Habits and Reach Life Goals</h2>
                        <p className='font-medium text-new-dark-500 md:text-xl text-base leading-[1.2]'>
                            SIPs are not just about returns—they help build <strong className='text-new-green-500'>strong financial habits.</strong> Since the money is automatically debited from your bank account every month, it becomes like a monthly saving commitment. Over time, this turns into a powerful habit that supports your financial goals.
                            <br />
                            <br />
                            Whether you want to buy a house, save for your child&apos;s education, plan a vacation, or build a retirement fund—you can plan a SIP around the goal. You can also start multiple SIPs for different goals, and most platforms let you track them easily. This makes <strong className='text-new-green-500'>goal-based investing</strong> simple and effective.
                        </p>
                        <h2 className='font-bold md:text-2xl text-lg text-new-blue-300'>SIPs Are Flexible and Accessible for Everyone</h2>
                        <p className='font-medium text-new-dark-500 md:text-xl text-base leading-[1.2]'>
                            SIPs are very flexible. You can increase your SIP amount whenever your income grows. You can pause or stop the SIP if needed. You can also choose between different mutual fund types—like equity, debt, or hybrid funds—based on your risk level.
                            <br />
                            <br />
                            At StockTech Investments, led by <strong className='text-new-green-500'>Vinay Agrawal,</strong> we help you understand your options and complete the KYC and online process to start a SIP.
                        </p>
                        <h2 className='font-bold md:text-2xl text-lg text-new-blue-300'>Final Thoughts - Start Small, Think Big</h2>
                        <p className='font-medium text-new-dark-500 md:text-xl text-base leading-[1.2]'>
                            You don&apos;t need to be an expert or have a big amount to start investing. All you need is a small amount, a long-term mindset, and the willingness to stay consistent.
                            <br />
                            <br />
                            Before you start, read the scheme documents, check the riskometer, and choose an amount you can continue comfortably.
                            <br />
                            <br />
                            <strong className='text-new-green-500 text-xl'>Ready to start investing?</strong> <br />
                            Talk to us at StockTech Investments and we&apos;ll explain how to begin.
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