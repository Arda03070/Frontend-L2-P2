# Portfolio — Frontend L2

**Keuze: opdracht 2a, een portfolio.**

Deze keuze ligt vast. De wireframes staan in `wireframes/index.html` en laten de indeling zien voordat de Bootstrap-opmaak is toegepast. Dezelfde bestanden staan in `public/wireframes`, zodat ze tijdens de dev-server ook op http://localhost:5173/wireframes/ staan.

## Starten

```bash
npm install
npm run dev
```

Open daarna http://localhost:5173/

## Pagina's

- `/` — hallo, vaardigheden en recente opdrachten
- `/projecten` — opdrachten, met per project de eigen bijdrage
- `/projecten/:id` — detail van één opdracht
- `/opleiding` — Software Developer, mbo niveau 4
- `/ervaring` — nog geen stage of baan, praktijk via school
- `/contact` — telefoon, e-mail en een formulier dat lokaal controleert

## Bootstrap en SASS

Bootstrap wordt geladen via `src/scss/custom.scss`. De kleuren en lettertypen staan daar vóór de Bootstrap-import, zodat de standaardwaarden worden overschreven.
