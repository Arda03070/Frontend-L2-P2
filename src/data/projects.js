const projects = [
  {
    id: 'paywise',
    title: 'Paywise',
    course: 'Eigen app',
    team: false,
    href: 'https://arda03070.github.io/App-voor-betaal-regeling/',
    summary:
      'Kasboek-app. Je zet je uurloon, gewerkte uren, inkomen en vaste lasten erin en ziet wat je die maand overhoudt.',
    contribution:
      'Dit heb ik alleen gemaakt. De cijfers blijven op je eigen telefoon of computer. Er is geen account en je vult nergens een bankwachtwoord in.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    points: [
      'Uurloon en uren per dag. De eerste 3,5 uur zijn normaal loon, alles daarboven telt voor 130%.',
      'Een uitbetaaldag kiezen. Valt die in het weekend, dan is de uitbetaling de maandag erna.',
      'Ander inkomen, zoals studiefinanciering, en vaste lasten op een eigen dag van de maand.',
      'Zien wat je overhoudt nadat vaste lasten en uitgaven eraf zijn.',
      'Een backup downloaden en later terugzetten.',
    ],
    code: {
      file: 'app.js',
      source: `function shiftPay(hours, rules) {
  const wage = Number(rules.wage) || 0
  const cap = Number(rules.dayHours) || 3.5
  const factor = (rules.overtimePercent || 130) / 100
  const worked = Math.max(0, Number(hours) || 0)
  const normal = Math.min(worked, cap)
  const extra = Math.max(0, worked - cap)
  const normalCents = Math.round(normal * wage * 100)
  const extraCents = Math.round(extra * wage * factor * 100)
  return { normal, extra, totalCents: normalCents + extraCents }
}`,
    },
  },
  {
    id: 'smilepro',
    title: 'SmilePro',
    course: 'Project L2',
    team: true,
    summary:
      'Website voor een tandartspraktijk. Het hele project is met een team van vier gemaakt.',
    contribution:
      'Ik heb de registratie, het maken van een afspraak, de facturen, feedback, het profiel, de agenda-koppeling en de betaling gebouwd. Inloggen, de planning, dossiers en het dashboard zijn door teamgenoten gemaakt.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    points: [
      'Registratiepagina, inclusief het vastleggen van AVG-toestemming.',
      'Pagina om online een afspraak te maken.',
      'Facturen bekijken en een betaling starten.',
      'Feedbackformulier en een profielpagina.',
      'Agenda-koppeling, zodat een afspraak in de agenda gezet kan worden.',
    ],
    code: {
      file: 'js/pages/patient.js',
      source: `function ics(a) {
  const t = user(a.tandartsId)
  return [
    'BEGIN:VCALENDAR',
    'BEGIN:VEVENT',
    \`SUMMARY:\${a.soort} bij \${naam(t)}\`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\\r\\n')
}`,
    },
  },
  {
    id: 'jamin',
    title: 'Jamin Manager',
    course: 'Backend L2',
    team: false,
    summary:
      'Laravel-applicatie waarmee een manager de gegevens van een leverancier wijzigt.',
    contribution:
      'Dit heb ik alleen gemaakt: de schermen, het opslaan via stored procedures en de foutafhandeling.',
    stack: ['Laravel', 'PHP', 'MySQL'],
    points: [
      'Schermen volgens het MVC-patroon.',
      'Gegevens lezen en opslaan met PDO en stored procedures.',
      'Overzicht met paginering, maximaal vier leveranciers per pagina.',
      'Bij een ongeldige postcode wordt de wijziging afgebroken en toont de site de storing.',
    ],
    code: {
      file: 'LeverancierController.php',
      source: `public function update(
    WijzigLeverancierRequest $request,
    int $leverancier
): RedirectResponse {
    $this->zoek($leverancier);

    try {
        $this->leveranciers->wijzig(
            $leverancier,
            $request->validated()
        );
        $gelukt = true;
    } catch (PDOException $exception) {
        report($exception);
        $gelukt = false;
    }

    return redirect()
        ->route('leveranciers.melding', $leverancier)
        ->with('gelukt', $gelukt);
}`,
    },
  },
  {
    id: 'pokemon',
    title: 'Pokémon Team Manager',
    course: 'Frontend 1',
    team: false,
    summary:
      'React-applicatie om Pokémon op te zoeken, teams samen te stellen en favorieten te bewaren.',
    contribution:
      'Dit heb ik alleen gemaakt, van de routes tot het bewaren van teams en favorieten.',
    stack: ['React', 'Vite', 'JavaScript'],
    points: [
      'Overzicht en een detailpagina per Pokémon.',
      'Teams aanmaken, openen en verwijderen.',
      'Favorieten voor Pokémon en teams.',
      'Navigatie met React Router, inclusief dynamische routes.',
    ],
    code: {
      file: 'src/App.jsx',
      source: `<Route path="/pokemon/:name" element={<PokemonDetail />} />
<Route path="/team" element={<Teams />} />
<Route path="/team/:id" element={<TeamDetail />} />
<Route path="/favorieten" element={<Favorites />} />`,
    },
  },
  {
    id: 'evenementen',
    title: 'Evenementenbeheer',
    course: 'Project L2, periode 1',
    team: true,
    summary:
      'Website waarop evenementen getoond en beheerd worden, met HTML, CSS, PHP en een database.',
    contribution:
      'Mijn deel was evenementen toevoegen, bekijken en wijzigen. De rest van de site, zoals tickets en inloggen, reken ik niet tot mijn bijdrage.',
    stack: ['HTML', 'CSS', 'PHP', 'MySQL'],
    points: [
      'Een evenement toevoegen en opslaan in de database.',
      'Evenementen bekijken in een overzicht.',
      'Gegevens van een evenement wijzigen.',
    ],
    code: {
      file: 'EvenementController.php',
      source: `public function opslaan(Request $request): void
{
    $waarden = [
        'naam' => $request->post('naam'),
        'datum' => $request->post('datum'),
        'locatie' => $request->post('locatie'),
    ];

    $fouten = self::controleerInvoer($waarden);
}`,
    },
  },
]

export function getProject(id) {
  return projects.find((project) => project.id === id)
}

export default projects
