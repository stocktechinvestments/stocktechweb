'use client'
import React, { useState } from 'react'
import axios from 'axios'
import { sendGAEvent } from '@next/third-parties/google'
import ConsentNote from './ConsentNote'
import { getFormErrorMessage } from '@/lib/formError'

const PLANS = ['Monthly SIP', 'One-time investment', 'Not sure yet']
const field = 'w-full bg-white border border-new-green-500 rounded-lg px-4 py-3 text-lg text-new-blue-500'

export default function MutualFundLeadForm() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const data = Object.fromEntries(new FormData(e.currentTarget))
        setStatus('sending')
        setError('')
        try {
            await axios.post('/api/mutual-fund-lead', data)
            sendGAEvent('event', 'generate_lead', { form_name: 'mutual_fund_ad' })
            setStatus('sent')
        } catch (err) {
            setError(getFormErrorMessage(err))
            setStatus('idle')
        }
    }

    if (status === 'sent') {
        return (
            <div role='status' className='bg-white rounded-2xl p-6 shadow-lg'>
                <h2 className='text-2xl font-bold text-new-green-500'>Thank you</h2>
                <p className='mt-2 text-lg text-new-dark-500'>We have received your details and will call you soon.</p>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className='bg-white rounded-2xl p-6 shadow-lg flex flex-col gap-4'>
            <h2 className='text-2xl font-bold text-new-blue-300'>Request a call back</h2>
            <div>
                <label htmlFor='mf-name' className='block font-semibold text-new-blue-500 mb-1'>Name</label>
                <input id='mf-name' name='name' type='text' autoComplete='name' maxLength={100} required className={field} />
            </div>
            <div>
                <label htmlFor='mf-phone' className='block font-semibold text-new-blue-500 mb-1'>Mobile number</label>
                <input id='mf-phone' name='phone' type='tel' inputMode='tel' autoComplete='tel' required className={field} />
            </div>
            <div>
                <label htmlFor='mf-plan' className='block font-semibold text-new-blue-500 mb-1'>How do you want to invest?</label>
                <select id='mf-plan' name='plan' className={field}>
                    {PLANS.map((plan) => <option key={plan}>{plan}</option>)}
                </select>
            </div>
            {error && <p role='alert' className='font-semibold text-red-700'>{error}</p>}
            <button
                type='submit'
                disabled={status === 'sending'}
                className='rounded-lg px-5 py-4 bg-new-blue-500 text-white text-xl font-bold cursor-pointer hover:bg-new-blue-300 disabled:opacity-60'
            >
                {status === 'sending' ? 'Sending...' : 'Call me back'}
            </button>
            <ConsentNote />
        </form>
    )
}
