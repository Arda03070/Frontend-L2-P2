import { Navigate, Route, Routes } from 'react-router-dom'
import { useLang } from './i18n.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Projecten from './pages/Projecten.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Opleiding from './pages/Opleiding.jsx'
import Ervaring from './pages/Ervaring.jsx'
import Contact from './pages/Contact.jsx'

function App() {
  const { t } = useLang()

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projecten" element={<Projecten />} />
          <Route path="/projecten/:id" element={<ProjectDetail />} />
          <Route path="/opleiding" element={<Opleiding />} />
          <Route path="/ervaring" element={<Ervaring />} />
          <Route path="/over-mij" element={<Navigate to="/opleiding" replace />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <section className="section">
                <div className="container">
                  <h1>{t.missing.title}</h1>
                  <p>{t.missing.text}</p>
                </div>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
