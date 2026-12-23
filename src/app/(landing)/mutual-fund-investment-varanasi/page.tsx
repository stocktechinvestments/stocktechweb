import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import MutualFundLeadForm from '@/components/MutualFundLeadForm'
import { BUSINESS, MF_WARNING } from '@/lib/business'

// Landing page for mutual fund ads. It must stay about mutual funds only:
// no demat, broking or training offers, no fund names and no return figures.
export const metadata: Metadata = {
    title: 'Mutual Fund Investment in Varanasi | StockTech Investments',
    description: 'Start a SIP or a one-time mutual fund investment with an AMFI-registered Mutual Fund Distributor (ARN-310674) in Sigra, Varanasi.',
}

const TEL = 'tel:+919651727272'
const WHATSAPP = `https://wa.me/919651727272?text=${encodeURIComponent('Hello, I want to know about mutual fund investment.')}`

const STEPS = [
    { title: 'Talk to us', text: 'Tell us your goal, how long you can stay invested, and how much rise and fall you are comfortable with.' },
    { title: 'Complete your KYC', text: 'You need your PAN, an address proof such as Aadhaar, and a bank account. We help you with the process.' },
    { title: 'Start investing', text: 'Begin a monthly SIP or a one-time investment. We stay available for your questions and paperwork.' },
]

const FUNDS = [
    { title: 'Equity funds', text: 'Invest mostly in shares. For long-term goals, with high risk.' },
    { title: 'Debt funds', text: 'Invest in bonds and similar instruments. They carry interest rate and credit risk.' },
    { title: 'Hybrid funds', text: 'Hold both shares and debt. The risk depends on the mix.' },
    { title: 'ELSS funds', text: 'Equity funds with a 3-year lock-in. May qualify for a tax deduction under the old tax regime.' },
]

const QUESTIONS = [
    { q: 'What does it cost?', a: 'Every fund has an expense ratio, which is deducted from the fund itself. We offer regular plans, so this includes the commission we receive from the fund house. Some funds also charge an exit load if you withdraw early. The scheme documents show the exact figures.' },
    { q: 'Can I lose money?', a: 'Yes. The value of a mutual fund goes up and down with the market, and returns are not guaranteed. Choose a fund that matches your risk level, and read the scheme documents first.' },
    { q: 'How much do I need to start?', a: 'The minimum depends on the scheme. You can choose a monthly amount that suits your budget, and increase, pause or stop a SIP later.' },
    { q: 'How do I check your registration?', a: 'Search for ARN 310674 on the website of AMFI, the Association of Mutual Funds in India.' },
]

const h2 = 'text-[28px] md:text-[36px] font-bold text-new-blue-300 leading-tight'
const wrap = 'w-full max-w-6xl mx-auto'

export default function MutualFundLanding() {
    return (
        <main className='bg-new-light-500'>
            <header className='bg-white px-[3%] py-3'>
                <div className={`${wrap} flex items-center justify-between gap-4`}>
                    <img src='/assets/logo/logo-01.png' alt='StockTech Investments' className='h-12 md:h-14 w-auto' />
                    <a href={TEL} className='rounded-lg px-4 py-3 bg-new-blue-500 text-white font-bold whitespace-nowrap'>Call<span className='max-md:hidden'> {BUSINESS.phone}</span></a>
                </div>
            </header>

            <section className='bg-new-green-300' style={{ padding: '40px 3%' }}>
                <div className={`${wrap} grid lg:grid-cols-[1.15fr_1fr] gap-8 items-center`}>
                    <div>
                        <p className='font-bold text-new-blue-500 text-lg'>{BUSINESS.owner} | AMFI-registered Mutual Fund Distributor | <span className='whitespace-nowrap'>{BUSINESS.arn}</span></p>
                        <h1 className='mt-3 text-[38px] md:text-[54px] font-bold text-new-blue-300 leading-[1.1]'>Mutual fund investment in Varanasi</h1>
                        <p className='mt-4 text-xl text-new-blue-500'>
                            Start a monthly SIP or a one-time investment, with a local person to explain the funds, the risks and the paperwork.
                        </p>
                        <div className='mt-6 flex flex-wrap gap-3'>
                            <a href={WHATSAPP} target='_blank' rel='noopener noreferrer' className='rounded-lg px-5 py-3 border-2 border-new-blue-500 text-new-blue-500 font-bold text-lg'>Ask on WhatsApp</a>
                        </div>
                        <p className='mt-6 text-base font-bold text-new-blue-500'>{MF_WARNING}</p>
                    </div>
                    <MutualFundLeadForm />
                </div>
            </section>

            <section style={{ padding: '56px 3%' }}>
                <div className={wrap}>
                    <h2 className={h2}>How it works</h2>
                    <ol className='mt-6 grid md:grid-cols-3 gap-8'>
                        {STEPS.map((step, i) => (
                            <li key={step.title}>
                                <h3 className='text-xl font-bold text-new-blue-500'>{i + 1}. {step.title}</h3>
                                <p className='mt-2 text-lg text-new-dark-500'>{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className='bg-new-green-300' style={{ padding: '56px 3%' }}>
                <div className={`${wrap} grid md:grid-cols-[320px_1fr] gap-10 items-center`}>
                    <img src='/assets/bg/img.webp' alt='Vinay Agrawal' width={480} height={404} className='w-full max-w-[320px] mx-auto' />
                    <div>
                        <h2 className={h2}>Meet Vinay Agrawal</h2>
                        <p className='mt-4 text-lg text-new-blue-500'>
                            Vinay Agrawal leads StockTech Investments and has over 10 years of experience in the stock market. He is an AMFI-registered Mutual Fund Distributor, {BUSINESS.arn}.
                        </p>
                        <p className='mt-4 text-lg text-new-blue-500'>
                            Visit us at {BUSINESS.address}, or call <a href={TEL} className='font-bold underline'>{BUSINESS.phone}</a>.
                        </p>
                    </div>
                </div>
            </section>

            <section style={{ padding: '56px 3%' }}>
                <div className={wrap}>
                    <h2 className={h2}>Types of mutual funds</h2>
                    <dl className='mt-6 grid sm:grid-cols-2 gap-x-10 gap-y-6'>
                        {FUNDS.map((fund) => (
                            <div key={fund.title}>
                                <dt className='text-xl font-bold text-new-blue-500'>{fund.title}</dt>
                                <dd className='mt-1 text-lg text-new-dark-500'>{fund.text}</dd>
                            </div>
                        ))}
                    </dl>
                    <h2 className={`${h2} mt-14`}>Costs, risks and common questions</h2>
                    <dl className='mt-6 grid md:grid-cols-2 gap-x-10 gap-y-8'>
                        {QUESTIONS.map(({ q, a }) => (
                            <div key={q}>
                                <dt className='text-xl font-bold text-new-blue-500'>{q}</dt>
                                <dd className='mt-1 text-lg text-new-dark-500'>{a}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <footer className='bg-new-blue-500 text-white px-[3%] py-10'>
                <div className={`${wrap} flex flex-col gap-3 text-base`}>
                    <p className='text-lg font-bold'>{BUSINESS.name} ({BUSINESS.owner})</p>
                    <p className='font-bold'>AMFI-registered Mutual Fund Distributor | {BUSINESS.arn}</p>
                    <p>{BUSINESS.address} | {BUSINESS.phone} | {BUSINESS.email}</p>
                    <p className='font-bold'>{MF_WARNING}</p>
                    <p>
                        We distribute mutual funds and are not a SEBI-registered investment adviser. Mutual funds are offered as regular plans, on which we receive commission from the fund houses. Returns are not guaranteed, and past performance does not show future results.
                    </p>
                    <p className='flex gap-5'>
                        <Link href='/policy' className='underline'>Privacy Policy</Link>
                        <Link href='/terms' className='underline'>Terms and Complaints</Link>
                    </p>
                </div>
            </footer>
        </main>
    )
}
