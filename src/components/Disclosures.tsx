import Link from 'next/link'
import React from 'react'
import { AP_TEXT, BROKER, BUSINESS, MF_WARNING, SECURITIES_WARNING } from '@/lib/business'

/** Registration details and risk warnings, shown at the foot of every page. */
export default function Disclosures() {
    return (
        <div className='w-full bg-new-light-500 px-[3%] py-10 text-base text-new-dark-500 flex flex-col gap-4'>
            <div className='flex flex-col gap-1'>
                <p className='text-lg font-bold text-new-blue-300'>{BUSINESS.name} ({BUSINESS.owner})</p>
                <p className='font-bold'>AMFI-registered Mutual Fund Distributor | {BUSINESS.arn}</p>
                <p className='font-bold'>Authorised Person of {BROKER.name} | {AP_TEXT}</p>
                <p>{BUSINESS.address} | {BUSINESS.phone}</p>
            </div>
            <p className='font-bold'>{MF_WARNING}</p>
            <p className='font-bold'>{SECURITIES_WARNING}</p>
            <p>
                Demat and trading accounts are opened with {BROKER.name}. SEBI Registration No.: {BROKER.sebi} (stock broker), {BROKER.depository} (CDSL and NSDL). Registered office: {BROKER.address}.
            </p>
            <p>
                {BUSINESS.name} distributes mutual funds and is not a SEBI-registered investment adviser, research analyst or portfolio manager. Mutual funds are offered as regular plans, on which we receive commission from the fund houses. Returns are not guaranteed, and past performance does not show future results.{' '}
                <Link href='/terms' className='underline text-new-blue-300'>Terms, charges and complaints</Link>
            </p>
        </div>
    )
}
