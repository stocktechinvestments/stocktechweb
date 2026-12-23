import React from 'react'
import Button from './Button'

export default function Sponsor() {
    return (
        <section className='bg-new-light-500 w-full'>
            <div className='w-full h-full relative flex gap-3 max-md:flex-col max-md:gap-10'>
                <div className="relative h-full lg:w-full max-md:w-full max-md:flex justify-center items-center">
                    <img src="/assets/svg/about-02.svg" alt="hero" className='md:h-[550px]' />
                </div>
                <div className="w-full relative">
                    <h2 className='text-[35px] font-bold text-new-blue-300' style={{ lineHeight: '1.1' }}>
                        Open a <strong className='text-new-green-500'>DEMAT</strong> Account with <strong className='text-new-green-500'>Motilal Oswal.</strong>
                    </h2>


                    <p className='text-lg font-light text-new-dark-300 mt-5 flex flex-col gap-2'>
                        <span className='flex gap-3 items-center'>
                            <img src="/assets/svg/check.svg" alt="" className='inline' />
                            Quick & Easy Account Opening
                        </span>
                        <span className='flex gap-3 items-center'>
                            <img src="/assets/svg/check.svg" alt="" className='inline' />
                            First Year Maintenance Free
                        </span>
                        <span className='flex gap-3 items-center'>
                            <img src="/assets/svg/check.svg" alt="" className='inline' />
                            Help from Our Varanasi Office
                        </span>
                    </p>
                    <p className='text-2xl font-semibold text-new-blue-500 mt-10'>
                        Account Charges
                    </p>
                    <span className='pl-5 mt-2 block text-new-green-500'>
                        <strong className='text-new-blue-300'>Yearly maintenance (AMC), first year :  </strong>Free
                    </span>
                    <span className='pl-5 block text-new-green-500'>
                        <strong className='text-new-blue-300'>Yearly maintenance (AMC), from the second year :  </strong>₹299 or more a year, depending on the plan you choose
                    </span>
                    <span className='pl-5 block text-new-green-500'>
                        <strong className='text-new-blue-300'>Brokerage, equity delivery :  </strong>0.2%
                    </span>
                    <span className='pl-5 block text-new-green-500'>
                        <strong className='text-new-blue-300'>Brokerage, equity intraday :  </strong>0.02%
                    </span>
                    <span className='pl-5 block text-new-green-500'>
                        <strong className='text-new-blue-300'>Brokerage, futures and options :  </strong>As per the tariff sheet
                    </span>
                    <span className='pl-5 block text-new-green-500'>
                        <strong className='text-new-blue-300'>Taxes, statutory and other charges :  </strong>Extra, as per the tariff sheet of Motilal Oswal
                    </span>
                    <p className='text-xl font-semibold text-new-blue-500 mt-5 max-w-[540px]'>
                        Investments in securities market are subject to market risks. Read all the related documents carefully before investing.
                    </p>

                </div>
            </div>
        </section>
    )
}
