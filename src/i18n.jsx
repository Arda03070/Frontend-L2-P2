import { createContext, useContext, useEffect, useState } from 'react'

export const projectEn = {
  paywise: {
    course: 'Own app',
    summary:
      'Budget app. You enter your hourly wage, hours worked, income and fixed costs, and see what you have left that month.',
    contribution:
      'I built this on my own. The figures stay on your own phone or computer. There is no account and you never enter a bank password.',
    points: [
      'Hourly wage and hours per day. The first 3.5 hours are regular pay, everything above that counts for 130%.',
      'Choose a payday. If it falls on a weekend, payment is the Monday after.',
      'Other income, such as student finance, and fixed costs on their own day of the month.',
      'See what you have left after fixed costs and expenses.',
      'Download a backup and restore it later.',
    ],
  },
  smilepro: {
    course: 'Project L2',
    summary: 'Website for a dental practice. The whole project was made with a team of four.',
    contribution:
      'I built registration, booking an appointment, invoices, feedback, the profile, the calendar link and payment. Login, planning, records and the dashboard were made by teammates.',
    points: [
      'Registration page, including recording GDPR consent.',
      'Page to book an appointment online.',
      'View invoices and start a payment.',
      'Feedback form and a profile page.',
      'Calendar link, so an appointment can be added to a calendar.',
    ],
  },
  jamin: {
    course: 'Backend L2',
    summary: 'Laravel application a manager uses to change a supplier’s details.',
    contribution:
      'I made this on my own: the screens, saving through stored procedures, and the error handling.',
    points: [
      'Screens following the MVC pattern.',
      'Reading and saving data with PDO and stored procedures.',
      'Overview with pagination, at most four suppliers per page.',
      'If the postal code is invalid, the change is cancelled and the site shows the error.',
    ],
  },
  pokemon: {
    course: 'Frontend 1',
    summary: 'React app to look up Pokémon, build teams and save favourites.',
    contribution: 'I made this on my own, from the routes to saving teams and favourites.',
    points: [
      'Overview and a detail page per Pokémon.',
      'Create, open and delete teams.',
      'Favourites for Pokémon and teams.',
      'Navigation with React Router, including dynamic routes.',
    ],
  },
  evenementen: {
    course: 'Project L2, period 1',
    summary: 'Website that shows and manages events, with HTML, CSS, PHP and a database.',
    contribution:
      'My part was adding, viewing and editing events. I do not count the rest of the site, such as tickets and login, as my contribution.',
    points: [
      'Add an event and save it in the database.',
      'View events in an overview.',
      'Edit an event’s details.',
    ],
  },
}

const copy = {
  nl: {
    switchLabel: 'ENG',
    switchTo: 'Schakel naar Engels',
    nav: {
      home: 'Home',
      projects: 'Projecten',
      education: 'Opleiding',
      experience: 'Ervaring',
      contact: 'Contact',
      menu: 'Menu',
    },
    home: {
      eyebrow: 'Portfolio',
      lead: 'Student software developer.',
      about: 'Ik vind coderen leuk. Ik doe het met plezier en ik ben gemotiveerd.',
      projects: 'Projecten',
      contact: 'Contact',
      working: 'Waar ik aan werk',
      all: 'Alles',
      alt: 'Getekend poppetje van Arda achter een laptop',
    },
    logos: 'HTML, CSS, JavaScript, PHP, Python, GitHub, LinkedIn, WAMP, SQL, VS Code en Azure',
    card: { team: 'In een team', solo: 'Zelf gemaakt', open: 'Open' },
    projectsPage: { eyebrow: 'Projecten', title: 'Waar ik aan werk' },
    detail: {
      contribution: 'Mijn bijdrage',
      openApp: 'Open de app',
      all: 'Alle projecten',
      missing: 'Project niet gevonden',
      missingText: 'Dit adres hoort niet bij een project in het portfolio.',
      back: 'Terug naar projecten',
    },
    education: {
      eyebrow: 'Opleiding',
      lead: 'Ik volg deze opleiding nu. Hieronder staan de school, het niveau en de talen die ik spreek.',
      labels: ['Opleiding', 'Niveau', 'School', 'Jaar', 'Status', 'Plaats'],
      level: 'MBO niveau 4',
      year: 'Leerjaar 2',
      status: 'Nu bezig',
      languagesTitle: 'Talen',
      languages: ['Nederlands', 'Engels', 'Turks'],
      traitsTitle: 'Hoe ik werk',
      traits: ['Leergierig', 'Betrouwbaar', 'Behulpzaam', 'Zelfstandig', 'Teamspeler'],
    },
    experience: {
      eyebrow: 'Ervaring',
      title: 'Nog geen stage',
      lead: 'Dit is waar ik aan werk.',
      projects: 'Projecten',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Stuur een bericht',
      lead: 'Voor een stage of sollicitatie kun je me mailen. Het formulier controleert alleen of de velden ingevuld zijn. Het verstuurt niets.',
      name: 'Naam',
      nameInvalid: 'Vul je naam in.',
      email: 'E-mailadres',
      emailInvalid: 'Vul een geldig e-mailadres in.',
      subject: 'Onderwerp',
      subjects: ['Stage', 'Vraag over een project', 'Iets anders'],
      message: 'Bericht',
      messageInvalid: 'Schrijf minstens 10 tekens.',
      send: 'Verstuur',
      thanks: 'Bedankt',
      checked: 'Het bericht is alleen op dit scherm gecontroleerd en niet verzonden.',
      reach: 'Bereikbaar',
    },
    missing: {
      title: 'Pagina niet gevonden',
      text: 'Deze route bestaat niet in het portfolio.',
    },
    footer: 'Frontend L2 · opdracht 2a, portfolio',
  },
  en: {
    switchLabel: 'NL',
    switchTo: 'Switch to Dutch',
    nav: {
      home: 'Home',
      projects: 'Projects',
      education: 'Education',
      experience: 'Experience',
      contact: 'Contact',
      menu: 'Menu',
    },
    home: {
      eyebrow: 'Portfolio',
      lead: 'Student software developer.',
      about: 'I like coding. I do it with pleasure and I am motivated.',
      projects: 'Projects',
      contact: 'Contact',
      working: 'What I am working on',
      all: 'All',
      alt: 'Drawn character of Arda at a laptop',
    },
    logos: 'HTML, CSS, JavaScript, PHP, Python, GitHub, LinkedIn, WAMP, SQL, VS Code and Azure',
    card: { team: 'In a team', solo: 'Made by me', open: 'Open' },
    projectsPage: { eyebrow: 'Projects', title: 'What I am working on' },
    detail: {
      contribution: 'My contribution',
      openApp: 'Open the app',
      all: 'All projects',
      missing: 'Project not found',
      missingText: 'This address is not a project in the portfolio.',
      back: 'Back to projects',
    },
    education: {
      eyebrow: 'Education',
      lead: 'I am taking this programme now. Below are the school, the level and the languages I speak.',
      labels: ['Programme', 'Level', 'School', 'Year', 'Status', 'City'],
      level: 'MBO level 4',
      year: 'Year 2',
      status: 'In progress',
      languagesTitle: 'Languages',
      languages: ['Dutch', 'English', 'Turkish'],
      traitsTitle: 'How I work',
      traits: ['Eager to learn', 'Reliable', 'Helpful', 'Independent', 'Team player'],
    },
    experience: {
      eyebrow: 'Experience',
      title: 'No internship yet',
      lead: 'This is what I am working on.',
      projects: 'Projects',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Send a message',
      lead: 'For an internship or application you can email me. The form only checks that the fields are filled in. It does not send anything.',
      name: 'Name',
      nameInvalid: 'Enter your name.',
      email: 'Email address',
      emailInvalid: 'Enter a valid email address.',
      subject: 'Subject',
      subjects: ['Internship', 'Question about a project', 'Something else'],
      message: 'Message',
      messageInvalid: 'Write at least 10 characters.',
      send: 'Send',
      thanks: 'Thank you',
      checked: 'The message was only checked on this screen and was not sent.',
      reach: 'Reachable',
    },
    missing: {
      title: 'Page not found',
      text: 'This route is not part of the portfolio.',
    },
    footer: 'Frontend L2 · assignment 2a, portfolio',
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') === 'en' ? 'en' : 'nl'
    } catch {
      return 'nl'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'nl'
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* de keuze blijft gelden voor dit bezoek */
    }
  }, [lang])

  function toggle() {
    setLang((current) => (current === 'nl' ? 'en' : 'nl'))
  }

  return (
    <LanguageContext.Provider value={{ lang, toggle, t: copy[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}

export function localizeProject(project, lang) {
  if (lang !== 'en' || !projectEn[project.id]) return project
  return { ...project, ...projectEn[project.id] }
}
