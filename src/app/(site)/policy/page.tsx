import type { Metadata } from 'next'
import React from 'react'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
    title: 'Privacy Policy | StockTech Investments',
    description: 'What personal information StockTech Investments collects on this website, how it is used, and how to have it corrected or deleted.',
}

const heading = 'text-2xl font-bold text-new-blue-300 mt-8'
const text = 'text-lg text-new-dark-500 mt-3'
const link = 'underline text-new-blue-300'

export default function PrivacyPolicy() {
    return (
        <section className='bg-new-light-500 w-full'>
            <div className='w-full max-w-4xl'>
                <h1 className='text-[35px] font-bold text-new-green-500'>Privacy Policy</h1>
                <p className={text}>
                    We respect your privacy and are committed to protecting your personal information.
                </p>

                <h2 className={heading}>What we collect</h2>
                <p className={text}>
                    When you send a form on this website, we receive the details you enter: your name, phone number, email address, message, occupation and the services you are interested in, depending on the form.
                </p>

                <h2 className={heading}>How we use it</h2>
                <p className={text}>
                    We use these details to contact you about your enquiry and the services you asked for. We do not sell or rent them.
                </p>

                <h2 className={heading}>Who receives it</h2>
                <p className={text}>
                    Form messages reach us through an email service provider. If you ask us to open an account or start an investment, the details needed for it are given to the broker or fund house concerned.
                </p>

                <h2 className={heading}>Cookies, analytics and advertising</h2>
                <p className={text}>
                    This website uses Google Analytics and Google Ads. They use cookies to show us how visitors use the website and whether our advertisements work. You can block or delete cookies in your browser, and change your advertising choices in{' '}
                    <a href='https://myadcenter.google.com' target='_blank' rel='noopener noreferrer' className={link}>Google&apos;s My Ad Center</a>. Pages with maps or videos also load content from Google Maps and YouTube.
                </p>

                <h2 className={heading}>Your choices</h2>
                <p className={text}>
                    You can ask us to show, correct or delete your details, or to stop contacting you, at any time.
                </p>

                <h2 className={heading}>Contact</h2>
                <p className={text}>
                    {BUSINESS.name}<br />
                    {BUSINESS.address}<br />
                    Email: <a href={`mailto:${BUSINESS.email}`} className={link}>{BUSINESS.email}</a><br />
                    Phone: <a href='tel:+919651727272' className={link}>{BUSINESS.phone}</a>
                </p>
            </div>
        </section>
    )
}
