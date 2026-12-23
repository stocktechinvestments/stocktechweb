import Link from 'next/link'

// Kept free of the site menu and footer: Next.js includes this page in the code
// of every page, and the ad landing page must stay about mutual funds only.
export default function NotFound() {
  return (
    <section className='bg-new-green-300 w-full min-h-screen flex flex-col items-center justify-center gap-6 text-center'>
      <img src="/assets/bg/not-found.svg" alt="Page not found" />
      <Link href='/' className='rounded-lg px-5 py-3 bg-new-blue-500 text-white font-bold text-lg'>Go to the home page</Link>
    </section>
  )
}
