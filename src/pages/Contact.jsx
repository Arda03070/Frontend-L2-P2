import { useState } from 'react'
import profile from '../data/profile.js'
import { useLang } from '../i18n.jsx'

function Contact() {
  const { t } = useLang()
  const text = t.contact
  const [validated, setValidated] = useState(false)
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')

  function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      setValidated(true)
      return
    }

    setName(form.elements.naam.value.trim())
    setSent(true)
  }

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="eyebrow">{text.eyebrow}</p>
          <h1>{text.title}</h1>
          <p className="page-lead">{text.lead}</p>
        </div>
      </header>
      <section className="section pt-0">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              <div className="card">
                <div className="card-body">
                  {sent ? (
                    <div className="alert alert-success mb-0" role="status">
                      {text.thanks}, {name}. {text.checked}
                    </div>
                  ) : (
                    <form
                      className={validated ? 'was-validated' : ''}
                      noValidate
                      onSubmit={onSubmit}
                    >
                      <div className="mb-3">
                        <label className="form-label" htmlFor="naam">
                          {text.name}
                        </label>
                        <input
                          className="form-control"
                          id="naam"
                          name="naam"
                          required
                          autoComplete="name"
                        />
                        <div className="invalid-feedback">{text.nameInvalid}</div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label" htmlFor="email">
                          {text.email}
                        </label>
                        <input
                          className="form-control"
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                        />
                        <div className="invalid-feedback">
                          {text.emailInvalid}
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label" htmlFor="onderwerp">
                          {text.subject}
                        </label>
                        <select
                          className="form-select"
                          id="onderwerp"
                          name="onderwerp"
                          defaultValue="stage"
                        >
                          <option value="stage">{text.subjects[0]}</option>
                          <option value="project">{text.subjects[1]}</option>
                          <option value="anders">{text.subjects[2]}</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label" htmlFor="bericht">
                          {text.message}
                        </label>
                        <textarea
                          className="form-control"
                          id="bericht"
                          name="bericht"
                          rows="5"
                          required
                          minLength="10"
                        />
                        <div className="invalid-feedback">
                          {text.messageInvalid}
                        </div>
                      </div>
                      <button className="btn btn-primary" type="submit">
                        {text.send}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card h-100">
                <div className="card-body">
                  <h2 className="h5">{text.reach}</h2>
                  <p className="mb-2">{profile.city}</p>
                  <p className="mb-0">
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
