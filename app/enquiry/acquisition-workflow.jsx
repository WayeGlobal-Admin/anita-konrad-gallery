const workflow = {
  en: {
    eyebrow: 'Acquire', title: 'Live with one.',
    intro: 'Every enquiry is answered personally. Nothing is charged until you have seen the work and decided.',
    steps: [
      ['Enquire', 'Choose a work and tell us where it might hang.'],
      ['View', 'In person or by video. Dimensions and details are confirmed.'],
      ['Collect', 'Insured delivery with the certificate of authenticity.'],
      ['Ripple', 'Your Ripple Record is completed once the contribution is made.'],
    ],
  },
  de: {
    eyebrow: 'Erwerben', title: 'Leben mit Kunst.',
    intro: 'Jede Anfrage wird persönlich beantwortet. Kosten entstehen erst, wenn Sie das Werk gesehen und sich entschieden haben.',
    steps: [
      ['Anfragen', 'Wählen Sie ein Werk und erzählen Sie uns, wo es hängen könnte.'],
      ['Ansehen', 'Vor Ort oder per Video. Dabei bestätigen wir die Maße und Einzelheiten.'],
      ['Erwerben', 'Versicherter Versand mit Echtheitszertifikat.'],
      ['Ripple', 'Ihr Ripple Record wird vervollständigt, sobald der Beitrag geleistet wurde.'],
    ],
  },
};

export default function AcquisitionWorkflow({ lang }) {
  const t = workflow[lang];
  return <section className="shell section acquisition-workflow" aria-labelledby="acquisition-title">
    <p className="eyebrow">{t.eyebrow}</p>
    <h1 id="acquisition-title">{t.title}</h1>
    <p className="acquisition-intro">{t.intro}</p>
    <ol>{t.steps.map(([title, detail]) => <li key={title}><h2>{title}</h2><p>{detail}</p></li>)}</ol>
  </section>;
}
