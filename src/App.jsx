import React, { useState } from "react";

const fullPrompts = [
  {
    step: "Vaihe 1",
    title: "Poimi ydinteksti",
    hint: "Korvaa linkki omalla sivullasi.",
    prompt: `Lue tämä verkkosivu: [PASTA LINKKI]

Tee siitä ensin jäsennelty markdown-versio niin, että erotat toisistaan:

1. sivun pääotsikon
2. ingressin tai tärkeimmän arvolupauksen
3. varsinaiset sisältötekstit
4. toimintakehotteet (CTA:t)
5. navigaation ja footerin erilliseen osioon
6. uutiset, tapahtumat, some-upotukset ja muut tukisisällöt erikseen

Tärkeää:
- Älä arvioi vielä sisältöä.
- Älä paranna tekstiä vielä.
- Älä kirjoita sivua uudelleen.
- Säilytä alkuperäinen merkitys.
- Merkitse selvästi, mikä on varsinaista arvioitavaa ydintekstiä ja mikä on sivun rakenteellista tai toissijaista sisältöä.

Lopuksi lisää kohta:
"Arviointiin suositeltava tekstiosuus"

Nosta siihen ne tekstikohdat, jotka kannattaa seuraavassa vaiheessa arvioida.`,
  },
  {
    step: "Vaihe 2",
    title: "Arvioi teksti",
    hint: "Liitä tähän vaiheessa 1 erotellut ydintekstit.",
    prompt: `Arvioi seuraava verkkosivun tekstisisältö.

Käytä tätä 7 kohdan viitekehystä:
1. Käyttäjän tarve
2. Motivaation osuvuus
3. Arvolupauksen selkeys
4. Kitka
5. Luottamus / epävarmuuden vähentäminen
6. Silmäiltävyys ja selkeä kieli
7. Toimintakehotteen selkeys

Ohjeet:
- Anna jokaisesta kohdasta arvosana 1–5.
- Perustele jokainen arvosana lyhyesti.
- Nosta esiin täsmälliset tekstikohdat, jotka vaikuttavat arvioon.
- Erota selvästi:
  - mikä toimii hyvin
  - mikä heikentää tekstin vaikuttavuutta
- Lopuksi kerro:
  1. kolme tärkeintä ongelmaa
  2. mitä kannattaa muuttaa ensin
  3. millainen parempi versio tämän sivun tekstistä pitäisi olla

Tärkeää:
- Älä kirjoita tekstiä vielä uusiksi.
- Älä arvioi visuaalista ilmettä, teknistä toteutusta tai uutissisältöjä.
- Keskity vain annettuun ydintekstiin.

Arvioitava teksti:

[LIITÄ TÄHÄN VAIHEESSA 1 EROTELLUT YDINTEKSTIT]`,
  },
  {
    step: "Vaihe 3",
    title: "Kirjoita uusi versio",
    hint: "Liitä alkuperäinen ydinteksti ja arvio.",
    prompt: `Kirjoita seuraavasta verkkosivun tekstistä parempi versio annetun arvion perusteella.

Tavoitteet:
- tee tekstistä käyttäjälähtöisempi
- selkeytä arvolupausta
- vähennä abstraktia organisaatiokieltä
- tee palveluista helpommin ymmärrettäviä
- vahvista luottamusta
- paranna silmäiltävyyttä
- säilytä alkuperäinen asiasisältö

Tärkeää:
- Älä keksi uusia palveluja, tuloksia, lukuja tai lupauksia.
- Älä muuta organisaation roolia tai tehtävää.
- Älä tee tekstistä ylimarkkinoivaa.
- Kirjoita suomeksi, selkeästi ja uskottavasti.
- Tee tekstistä etusivulle sopiva.

Rakenna vastaus näin:
1. uusi ehdotus etusivun pääviestiksi
2. uusi versio ingressistä
3. parannetut CTA-tekstit
4. uudet palvelukuvaukset
5. lyhyt lista tärkeimmistä parannuksista

Alkuperäinen teksti:
[LIITÄ ALKUPERÄINEN YDINTEKSTI]

Arvio:
[LIITÄ VAIHEESSA 2 SAATU ARVIO]`,
  },
  {
    step: "Vaihe 4",
    title: "Tarkista lopputulos",
    hint: "Liitä alkuperäinen teksti, arvio ja uusi versio.",
    prompt: `Vertaa alkuperäistä verkkosivun tekstiä ja siitä tehtyä uutta versiota.

Arvioi:
1. onko uusi versio aidosti selkeämpi
2. palveleeko se paremmin ensikävijää
3. onko arvolupaus nyt ymmärrettävämpi
4. ovatko CTA:t parempia
5. onko jotain tärkeää merkitystä kadonnut
6. onko uusi teksti liian geneerinen, liian myyvä tai liian pitkä

Anna lopuksi:
- lyhyt kokonaisarvio
- 3 asiaa, jotka paranivat
- 3 asiaa, joita pitäisi vielä hioa
- lopullinen parannettu versio

Alkuperäinen teksti:
[LIITÄ ALKUPERÄINEN]

Arvio:
[LIITÄ ARVIO]

Uusi versio:
[LIITÄ UUSI VERSIO]`,
  },
];

const task2Prompts = [
  {
    step: "Prompti 1",
    title: "Ammattimainen matkailukuva verkkosivulle",
    hint: "Korvaa hakasulkeissa olevat kohdat omilla tiedoillasi.",
    prompt: `Ammattimaisella matkailukuvaustyylinä toteutettu kuva verkkosivulle, 
joka esittelee [AKTIVITEETTI TAI PALVELU, ESIM. "opastettua luontovaellusta 
suomalaisessa koivumetsässä"].

Kuvassa [HENKILÖT, ESIM. "kaksi noin 40-vuotiasta aikuista, rento vaatetus, 
aito ilo — ei poserata"].
Ympäristö: [ESIM. "vehreä suomalainen maaseutu, myöhäinen kesä"].
Tunnelma: [ESIM. "seikkailullinen mutta rento, saavutettava, aito"].
Formaatti: vaakasuuntainen, korkea resoluutio, sopii verkkosivun sisältöosioon.
Tyyli: aito matkailudokumentaarinen valokuvaus, luonnonmukaiset värit.`,
  },
  {
    step: "Prompti 2",
    title: "Tunnelmallinen matkailukuva ilman ihmisiä",
    hint: "Korvaa hakasulkeissa olevat kohdat omilla tiedoillasi.",
    prompt: `Tunnelmallinen matkailukuva, joka herättää [TUNNE, ESIM. "rauhallisen  
arjesta irrottautumisen tunteen"] [YRITYSTYYPPI]-verkkosivulle.

Ei ihmisiä — keskittyy pelkästään [ESIM. "sumuiseen aamurantaan 
suomalaisella maaseudulla, puinen laituri, tyyni vesi, koivuja taustalla"].
Tunnelma: [ESIM. "seesteinen, hiljainen luksus, koskematon luonto"].
Valaistus: [ESIM. "pehmeä aamusumu, viileät sinivihreät sävyt"].
Formaatti: leveä maisema, korkea resoluutio, sopii koko leveyden 
bannerikuvaksi.
Tyyli: taiteellinen matkailuvalokuvaus, minimalistinen, henkeäsalpaava.`,
  },
  {
    step: "Prompti 3",
    title: "Mood-driven travel photography image",
    hint: "Fill in the bracketed placeholders before using the prompt.",
    prompt: `A mood-driven travel photography image evoking [TUNNE, ESIM. "peaceful 
escape from everyday life"] for a [YRITYSTYYPPI] website.

No people — focus purely on [ESIM. "a misty morning lake view in Finnish 
countryside, a wooden dock, calm water, birch trees in background"].
Mood: [ESIM. "serene, quiet luxury, untouched nature"].
Lighting: [ESIM. "soft morning mist, cool blue and green tones"].
Format: wide landscape, high resolution, suitable for full-width website banner.
Style: fine art travel photography, minimal, breathtaking.`,
  },
];

const task3Prompts = [
  {
    step: "Prompti 1",
    title: "Deep research tekoälyhausta ja näkyvyydestä",
    hint: "Korvaa hakasulkeissa olevat kohdat yrityksesi tiedoilla.",
    prompt: `Tee kattava tutkimus siitä, miten tekoälypohjaiset hakupalvelut ja 
assistentit (kuten ChatGPT, Google AI Overview, Perplexity, Claude) 
valitsevat lähteitä ja suosittelevat yrityksiä hakutuloksissaan.

Tutki erityisesti matkailualan näkökulmasta ja suhteessa tähän yritykseen:

Yrityksen tiedot:
- Yrityksen nimi ja URL: [YRITYKSEN NIMI JA VERKKOSIVUN URL]
- Toimiala ja tarjooma: [ESIM. "maatilamatkailu, Etelä-Pohjanmaa"]
- Kohderyhmä: [ESIM. "lapsiperheet ja pariskunnat, kotimaiset matkailijat"]
- Tärkeimmät hakusanat joilla halutaan löytyä: [ESIM. "maaseutumatkailu 
  Etelä-Pohjanmaa, perheloma luonnossa, maatilavierailu Suomi"]

Tutki seuraavat osa-alueet:

1. MITEN TEKOÄLYHAKU VALITSEE LÄHTEET
   - Mitkä tekijät vaikuttavat siihen että yritys päätyy 
     tekoälyhaun suosituksiin?
   - Miten perinteinen SEO eroaa tekoälyhaulle optimoinnista (GEO, 
     generative engine optimization)?
   - Mitä sisältöformaatteja ja rakenteita tekoälyhaku suosii?

2. AUKTORITEETTI JA LUOTTAVUUS
   - Miten yrityksen auktoriteetti rakentuu tekoälyhaun silmissä?
   - Mikä rooli arvosteluilla, maininnoilla ja backlinkeillä on?
   - Mitkä ulkopuoliset lähteet (hakemistot, matkailusivustot, 
     some) ovat tärkeimmät matkailualalla?

3. SISÄLTÖSTRATEGIA
   - Millainen sisältö auttaa matkailuyritystä nousemaan 
     tekoälyhakujen suosituksiin?
   - Miten usein kysyttyihin kysymyksiin vastaaminen (FAQ) 
     vaikuttaa näkyvyyteen?
   - Mikä on paikallisen SEOn merkitys tekoälyhaussa?

4. KILPAILIJA-ANALYYSI
   - Miten vastaavat matkailuyritykset näkyvät tällä hetkellä 
     tekoälyhauissa?
   - Mitä he tekevät paremmin kuin [YRITYKSEN NIMI]?
   - Mitkä ovat helpoimmat nopeat voitot joilla päästä ohi 
     kilpailijoista?

5. KONKREETTISET TOIMENPITEET
   - Lista prioriteettijärjestyksessä: mitä pitää tehdä ensin?
   - Mitkä muutokset verkkosivuille tuovat nopeimman hyödyn?
   - Mitä sisältöä kannattaa luoda seuraavaksi?

Muotoile vastaus näin:
1. YHTEENVETO — tärkeimmät löydökset lyhyesti
2. NYKYTILA-ANALYYSI — miten [YRITYKSEN NIMI] näkyy nyt
3. TÄRKEIMMÄT KEHITYSKOHTEET — priorisoitu lista
4. TOIMENPIDESUUNNITELMA — konkreettiset seuraavat askeleet
5. LÄHTEET — mistä lisätietoa`,
  },
];

const taskTabs = [
  {
    id: "task1",
    label: "Tehtävä 1",
    title: "Paranna verkkosivun tekstiä vaihe vaiheelta",
    intro:
      "Käy promptit läpi järjestyksessä ja korvaa hakasulkeissa olevat kohdat omalla sisällölläsi. Tämä tehtävä sisältää nykyisen täyden työskentelymallin.",
  },
  {
    id: "task2",
    label: "Tehtävä 2",
    title: "Tehtävä 2",
    intro: "Tässä on kolme valmista promptipohjaa kuvanluontiin. Voit käyttää niitä sellaisenaan tai muokata vapaasti.",
  },
  {
    id: "task3",
    label: "Tehtävä 3",
    title: "Tehtävä 3",
    intro: "Tämän tehtävän sisältö lisätään myöhemmin. Rakenne on jo varattu valmiiksi.",
  },
];

const feedbackDurationMs = 2400;

function App() {
  const [activeTask, setActiveTask] = useState("task1");
  const [feedbackByStep, setFeedbackByStep] = useState({});

  const activeTaskMeta = taskTabs.find((task) => task.id === activeTask) || taskTabs[0];
  const visiblePrompts =
    activeTask === "task1"
      ? fullPrompts
      : activeTask === "task2"
        ? task2Prompts
        : activeTask === "task3"
          ? task3Prompts
          : [];

  const handleCopy = async (promptStep, promptText) => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("Clipboard API not available");
      }

      await navigator.clipboard.writeText(promptText);
      setFeedbackByStep((current) => ({
        ...current,
        [promptStep]: { type: "success", message: "Prompti kopioitu." },
      }));
    } catch (error) {
      setFeedbackByStep((current) => ({
        ...current,
        [promptStep]: {
          type: "error",
          message: "Kopiointi ei onnistunut. Kopioi prompti manuaalisesti.",
        },
      }));
    } finally {
      window.setTimeout(() => {
        setFeedbackByStep((current) => {
          if (!current[promptStep]) {
            return current;
          }

          const next = { ...current };
          delete next[promptStep];
          return next;
        });
      }, feedbackDurationMs);
    }
  };

  const renderPlaceholder = (taskLabel) => (
    <article className="prompt-card placeholder-card">
      <div className="card-top">
        <span className="step-label">{taskLabel}</span>
        <h2>Sisältö tulossa</h2>
        <p className="hint">Tähän tehtävään lisätään promptit myöhemmin.</p>
      </div>
      <div className="prompt-block placeholder-block">
        Varaus paikalleen. Kun tehtävän sisältö valmistuu, se voidaan lisätä tähän näkymään.
      </div>
    </article>
  );

  return (
    <div className="page-shell">
      <main className="page">
        <header className="hero">
          <span className="badge">Workshop-promptit</span>
          <h1>{activeTaskMeta.title}</h1>
          <p className="intro">{activeTaskMeta.intro}</p>
        </header>

        <section className="mode-switch" aria-label="Tehtävät">
          {taskTabs.map((task) => (
            <button
              key={task.id}
              type="button"
              className={activeTask === task.id ? "toggle-button active" : "toggle-button"}
              onClick={() => setActiveTask(task.id)}
              aria-pressed={activeTask === task.id}
            >
              {task.label}
            </button>
          ))}
        </section>

        <section className="cards" aria-live="polite">
          {visiblePrompts.map((item) => {
                const feedback = feedbackByStep[item.step];

                return (
                  <article className="prompt-card" key={`${activeTask}-${item.step}`}>
                    <div className="card-top">
                      <span className="step-label">{item.step}</span>
                      <h2>{item.title}</h2>
                      <p className="hint">{item.hint}</p>
                    </div>

                    <pre className="prompt-block">{item.prompt}</pre>

                    <div className="card-actions">
                      <button
                        type="button"
                        className="copy-button"
                        onClick={() => handleCopy(`${activeTask}-${item.step}`, item.prompt)}
                      >
                        Kopioi prompti
                      </button>
                      {feedback ? (
                        <p
                          className={
                            feedback.type === "success" ? "feedback success" : "feedback error"
                          }
                          role="status"
                        >
                          {feedback.message}
                        </p>
                      ) : null}
                    </div>
                  </article>
                );
              })}
        </section>

        <footer className="footer-note">
          Pidä sivu auki työskentelyn ajan ja etene prompti kerrallaan.
        </footer>
      </main>
    </div>
  );
}

export default App;

