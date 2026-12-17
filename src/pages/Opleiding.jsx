import profile from '../data/profile.js'
import { useLang } from '../i18n.jsx'

function Opleiding() {
  const { t } = useLang()
  const education = t.education
  const facts = [
    [education.labels[0], profile.education.program],
    [education.labels[1], education.level],
    [education.labels[2], `${profile.education.school}, ${profile.education.institute}`],
    [education.labels[3], education.year],
    [education.labels[4], education.status],
    [education.labels[5], profile.city],
  ]

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="eyebrow">{education.eyebrow}</p>
          <h1>{profile.education.program}</h1>
          <p className="page-lead">{education.lead}</p>
        </div>
      </header>
      <section className="section pt-0">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              <div className="card">
                <div className="card-body">
                  <dl className="row mb-0">
                    {facts.map(([label, value]) => (
                      <div className="contents" key={label}>
                        <dt className="col-sm-4">{label}</dt>
                        <dd className="col-sm-8">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card mb-4">
                <div className="card-body">
                  <h2 className="h5">{education.languagesTitle}</h2>
                  <ul className="list-inline mb-0">
                    {education.languages.map((language) => (
                      <li className="list-inline-item mb-2" key={language}>
                        <span className="badge text-bg-primary">{language}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h2 className="h5">{education.traitsTitle}</h2>
                  <ul className="mb-0">
                    {education.traits.map((trait) => (
                      <li key={trait}>{trait}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Opleiding
