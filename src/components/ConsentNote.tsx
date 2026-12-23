import Link from 'next/link'
import React from 'react'

export default function ConsentNote() {
    return (
        <p className='text-sm text-new-dark-500'>
            By sending this form you agree that StockTech Investments may contact you about your enquiry by phone, WhatsApp or email. See our{' '}
            <Link href='/policy' className='underline text-new-blue-300'>Privacy Policy</Link>.
        </p>
    )
}
