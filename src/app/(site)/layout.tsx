import Footer from '@/components/Footer'
import Header from '@/components/Header'
import TopBar from '@/components/TopBar'
import Whatsapp from '@/components/Whatsapp'

/** Top bar, menu and footer of the normal website pages. Ad landing pages are in (landing). */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <TopBar />
            <Header />
            {children}
            <Whatsapp />
            <Footer />
        </>
    )
}
