import type { Metadata } from 'next'
import React from 'react'
import { AP_TEXT, BROKER, BUSINESS, MF_WARNING, SECURITIES_WARNING } from '@/lib/business'

export const metadata: Metadata = {
    title: 'Terms, Charges and Disclaimer | StockTech Investments',
    description: 'Terms of use, demat account charges, risk disclaimer and complaint process of StockTech Investments, Varanasi.',
}

const heading = 'text-2xl font-bold text-new-blue-300 mt-8'
const text = 'text-lg text-new-dark-500 mt-3'
const list = 'text-lg text-new-dark-500 mt-3 list-disc pl-6 flex flex-col gap-2'
const link = 'underline text-new-blue-300'

export default function Terms() {
    return (
        <section className='bg-new-light-500 w-full'>
            <div className='w-full max-w-4xl'>
                <h1 className='text-[35px] font-bold text-new-green-500'>Terms, Charges and Disclaimer</h1>

                <h2 className={heading}>Who we are</h2>
                <p className={text}>
                    {BUSINESS.name} is run by {BUSINESS.owner}, an AMFI-registered Mutual Fund Distributor ({BUSINESS.arn}), at {BUSINESS.address}.
                </p>
                <p className={text}>
                    {BUSINESS.owner} is also an Authorised Person of {BROKER.name} (SEBI Registration No. {BROKER.sebi}). Authorised Person registration numbers: {AP_TEXT}.
                </p>
                <p className={text}>
                    Demat and trading accounts are opened with {BROKER.name}. The account is held with them and follows their terms.
                </p>

                <h2 className={heading}>Demat account charges</h2>
                <ul className={list}>
                    <li>Yearly maintenance (AMC), first year: free.</li>
                    <li>Yearly maintenance (AMC), from the second year: ₹299 or more a year, depending on the AMC plan you choose.</li>
                    <li>Brokerage: 0.2% for equity delivery and 0.02% for equity intraday.</li>
                    <li>Brokerage for futures, options, currency and commodity: as per the tariff sheet.</li>
                    <li>Taxes, statutory and other charges are extra, as per the tariff sheet of {BROKER.name}. Please read it before you open the account.</li>
                </ul>

                <h2 className={heading}>Mutual funds</h2>
                <p className={text}>
                    We offer regular plans of mutual funds. We receive commission on them from the fund houses, and it is included in the expense ratio of the scheme. You can ask us for the commission details of any scheme before you invest.
                </p>

                <h2 className={heading}>Stock market training</h2>
                <p className={text}>
                    The training sessions are free for clients who open a demat account through us. They are for education only. Nothing taught in them is a recommendation to buy or sell any security.
                </p>

                <h2 className={heading}>Risk disclaimer</h2>
                <ul className={list}>
                    <li>{MF_WARNING}</li>
                    <li>{SECURITIES_WARNING}</li>
                    <li>Trading in futures and options carries a high risk. You can lose more than you expect in a short time.</li>
                    <li>We do not promise or guarantee any return. Past performance does not show future results.</li>
                    <li>Calculators and examples on this website are illustrations. They are not a forecast.</li>
                    <li>We are not a SEBI-registered investment adviser, research analyst or portfolio manager.</li>
                </ul>

                <h2 className={heading}>Use of this website</h2>
                <p className={text}>
                    The content is general information and may change without notice. Links to other websites, including account opening pages, are run by those companies under their own terms.
                </p>

                <h2 className={heading}>Complaints</h2>
                <p className={text}>
                    Please contact us first at {BUSINESS.phone} or <a href={`mailto:${BUSINESS.email}`} className={link}>{BUSINESS.email}</a>. For your demat or trading account you can also contact{' '}
                    <a href='https://www.motilaloswal.com' target='_blank' rel='noopener noreferrer' className={link}>{BROKER.name}</a>. If it is not resolved, you can complain to SEBI on{' '}
                    <a href='https://scores.sebi.gov.in' target='_blank' rel='noopener noreferrer' className={link}>SCORES</a>.
                </p>
            </div>
        </section>
    )
}
