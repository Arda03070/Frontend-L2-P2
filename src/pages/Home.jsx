import { Link } from 'react-router-dom'
import projects from '../data/projects.js'
import { useLang } from '../i18n.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import CodeWindow from '../components/CodeWindow.jsx'
import LogoSlider from '../components/LogoSlider.jsx'

const showcase = `public function update(
    WijzigLeverancierRequest $request,
    int $leverancier
): RedirectResponse {
    $this->leveranciers->wijzig(
        $leverancier,
        $request->validated()
    );
}`

function Home() {
  const { t } = useLang()

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row align-items-center g-4 g-xl-5">
            <div className="col-lg-6">
              <p className="eyebrow">{t.home.eyebrow}</p>
              <h1 className="wordmark">
                Arda
                <span>Cahit</span>
                Ozkaya
              </h1>
              <p className="lead">{t.home.lead}</p>
              <p className="hero-about">{t.home.about}</p>
              <div className="d-flex flex-wrap gap-2">
                <Link className="btn btn-light btn-lg" to="/projecten">
                  {t.home.projects}
                </Link>
                <Link className="btn btn-outline-light btn-lg" to="/contact">
                  {t.home.contact}
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-stage">
                <div className="buddy">
                  <img
                    src="/arda-poppetje.jpg"
                    alt={t.home.alt}
                  />
                </div>
                <CodeWindow live file="LeverancierController.php" source={showcase} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <LogoSlider />

      <section className="section">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <h2 className="section-title mb-0">{t.home.working}</h2>
            <Link className="link-primary" to="/projecten">
              {t.home.all}
            </Link>
          </div>
          <div className="row g-4">
            {projects.slice(0, 4).map((project) => (
              <div className="col-md-6 col-xl-4" key={project.id}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
