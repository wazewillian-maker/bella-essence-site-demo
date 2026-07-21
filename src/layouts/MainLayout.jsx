import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'

function MainLayout({ children }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-cream text-charcoal">
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default MainLayout
