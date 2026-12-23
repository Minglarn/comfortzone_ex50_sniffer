// ComfortZone EX50 Multi-Variant Card v2026.12.23.03
const CZ_TREND_SPECS = {
  franluft:       { winMin: 30, deadband: 0.2, unit: "°C" },
  innetemperatur: { winMin: 30, deadband: 0.2, unit: "°C" },
  avluft:         { winMin: 15, deadband: 0.3, unit: "°C" },
  forangare:      { winMin: 15, deadband: 0.3, unit: "°C" },
  utetemperatur:  { winMin: 60, deadband: 0.2, unit: "°C" },
  varmvatten:     { winMin: 15, deadband: 0.3, unit: "°C" },
  framledning:    { winMin: 15, deadband: 0.3, unit: "°C" },
  retur:          { winMin: 15, deadband: 0.3, unit: "°C" }
};
const CZ_ICONS = {
  sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  auto: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
  defrost: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/></svg>',
  heating: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 20c0-3 2-4 2-7s-2-4-2-7M12 20c0-3 2-4 2-7s-2-4-2-7M17 20c0-3 2-4 2-7s-2-4-2-7"/></svg>',
  dhw: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3s6 7.2 6 11.5a6 6 0 1 1-12 0C6 10.2 12 3 12 3z"/></svg>',
  aux: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
  both: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19c0-2.5 1.5-3.5 1.5-6S7 9.5 7 7"/><path d="M15.5 6s4.5 5.2 4.5 8.5a4.5 4.5 0 1 1-9 0C11 11.2 15.5 6 15.5 6z"/></svg>',
  idle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/></svg>',
  air: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>',
  heat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M7 20c0-3 2-4 2-7s-2-4-2-7M12 20c0-3 2-4 2-7s-2-4-2-7M17 20c0-3 2-4 2-7s-2-4-2-7"/></svg>',
  water: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="M12 3s6 7.2 6 11.5a6 6 0 1 1-12 0C6 10.2 12 3 12 3z"/></svg>',
  ref: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-4M12 12l-4-2M12 12v5"/></svg>',
  energy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
  shield: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  sliders: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>'
};

const CZ_TOOLTIPS = {
  mode: {
    title: "DRIFTLÄGE",
    desc: "Visar vad värmepumpen prioriterar just nu baserat på driftläge, växelventil, extra varmvatten, elpatron och avfrostning.",
    good: "Normalt: Växlar automatiskt mellan GOLVVÄRME, VARMVATTEN, AVFROSTNING och VILOLÄGE.",
    bad: "Observandum: Långvarig ELPATRON-drift tyder på hög belastning eller kompressorstopp."
  },
  alarm: {
    title: "LARMINDIKERING",
    desc: "Övervakar både pannans digitala larmingångar och Driftlarm (separerat från Filterlarm).",
    good: "Bra: OK (grön statuslinje på skåpet).",
    bad: "Dåligt: AKTIVT (röd blinkande LED-list) — kontrollera felkod i pannans display och larmloggen."
  },
  alarm_mask: {
    title: "LARMBITMASK & LARMFLAGGOR",
    desc: "Rå bitmask från pannans statusregister tillsammans med tolkade flaggor för allmänt larm, driftlarm och filterlarm.",
    good: "Normalt: Samtliga aktiva larmflaggor visar OK.",
    bad: "Observandum: Om en ny bit tänds samtidigt som DRIFT visar LARM bör felkod och larmlogg kontrolleras."
  },
  filter: {
    title: "FILTERBYTE & FILTERSTATUS",
    desc: "Visar antal dagar kvar till filterbyte samt om pannan har aktivt filterlarm.",
    good: "Bra: Över 14 dagar kvar (OK).",
    bad: "Dåligt: 0 dagar eller aktivt filterlarm (BYT NU) — rengör eller byt luftfiltret."
  },
  extract: {
    title: "FRÅNLUFT (IN FRÅN HUSET)",
    desc: "Den varma inomhusluften som sugs ut från badrum, kök och våtrum in i värmepumpen.",
    good: "Bra: 20–24 °C. Ju varmare inneluft, desto mer energi kan värmepumpen återvinna.",
    bad: "Dåligt: Under 18 °C ger lägre tillgänglig värmeenergi för kompressorn."
  },
  indoor: {
    title: "INNETEMPERATUR",
    desc: "Uppmätt referenstemperatur från pannans innegivare.",
    good: "Bra: Ligger stabilt nära ditt inställda rumsvärde (oftast 20–23 °C).",
    bad: "Avvikelse: Om temperaturen sjunker trots drift kan värmekurvan behöva justeras."
  },
  room_target: {
    title: "INNETEMPERATUR BÖRVÄRDE",
    desc: "Önskad rumstemperatur inställd i pannans reglering.",
    good: "Bra: Innetemperaturen bör ligga inom cirka ±0,5 °C från börvärdet.",
    bad: "Avvikelse: Större avvikelse under lång tid tyder på att värmekurvan behöver justeras."
  },
  exhaust: {
    title: "AVLUFT (UT PÅ TAKET)",
    desc: "Temperaturen på luften som blåses ut ur huset efter att värmen har kramats ur i förångaren.",
    good: "Bra vid drift: -15 till +2 °C (visar att värmepumpen utvinner ordentligt med energi).",
    bad: "Dåligt: Ligger den nära frånluftstemperaturen när kompressorn går sker ingen nedkylning."
  },
  evap: {
    title: "FÖRÅNGARTEMPERATUR",
    desc: "Temperaturen i kylbatteriet där frånluften kyls ner. Styr även avfrostningsbehovet.",
    good: "Bra vid drift: Cirka 1–4 °C kallare än avluften (ofta -18 till +2 °C beroende på Hz).",
    bad: "Observandum: Mycket låg temperatur vid hög fläkt kan tyda på igensatt luftfilter eller is."
  },
  fan: {
    title: "FRÅNLUFTSFLÄKT",
    desc: "Ventilationsfläktens hastighet som styr luftflödet genom huset och förångaren.",
    good: "Bra: Ligger normalt stabilt runt 40–60 % anpassat efter husets storlek.",
    bad: "Dåligt: 0 % innebär att husets ventilation står stilla; kontrollera fläkt eller filter."
  },
  outdoor: {
    title: "UTETEMPERATUR",
    desc: "Utomhustemperaturen som styr pannans värmekurva och beräknat börvärde till värmebärarkretsen.",
    good: "Normalt: Vid sjunkande utetemperatur höjer pannan automatiskt börvärdet på värmebärare fram.",
    bad: "Observandum: Om värdet fastnar eller visar orimliga grader kan utegivaren vara skadad."
  },
  supply: {
    title: "VÄRMEBÄRARE FRAM",
    desc: "Temperaturen på vattnet som skickas ut till golvvärmeslingor eller varmvattentank (värmebärare framledning).",
    good: "Bra: Följer BÖRVÄRDE inom cirka ±1,5 °C vid golvvärmedrift (typiskt 24–35 °C för golvvärme).",
    bad: "Observandum: Över 42–45 °C i golvvärmeläge är ovanligt högt för golvslingor."
  },
  target: {
    title: "VÄRMEBÄRARE FRAM BÖRVÄRDE",
    desc: "Den måltemperatur som pannans värmekurva siktar på ut till golvvärmen.",
    good: "Bra: Ändras mjukt utifrån utetemperaturen och husets värmebehov.",
    bad: "Tips: Är det generellt för varmt eller kallt inne justerar du värmekurvan."
  },
  return_temp: {
    title: "VÄRMEBÄRARE RETUR",
    desc: "Vattnet som kommer tillbaka till värmepumpen. Under varmvattenladdning mäter den returen från tanken.",
    good: "Bra (golvvärme): Cirka 1–5 °C lägre än framledningen. Vid varmvatten stiger den mot 45–52 °C.",
    bad: "Observandum: Är skillnaden mot framledning över 8 °C i golvläge är flödet i slingorna lågt."
  },
  dt: {
    title: "VÄRME DELTA-T (FRAM − RETUR)",
    desc: "Temperaturfallet över golvvärmeslingorna — visar hur mycket värme som avges till huset.",
    good: "Bra (golvvärme): 1,0–5,0 °C beroende på kompressorvarvtal och cirkulationspump.",
    bad: "Dåligt: 0 °C under aktiv värmedrift betyder ingen värmeavgivning; >7 °C tyder på strypt flöde."
  },
  hw: {
    title: "VARMVATTENTANK",
    desc: "Temperaturen i den inbyggda varmvattenberedaren.",
    good: "Bra: 48–58 °C (ger gott om duschvatten och motverkar bakterietillväxt).",
    bad: "Dåligt: Ligger den kvar under 42 °C länge utan att laddning startar bör driften kontrolleras."
  },
  hw_target: {
    title: "VARMVATTEN BÖRVÄRDE",
    desc: "Den måltemperatur för varmvattentanken som pannan arbetar mot just nu.",
    good: "Bra: Normalt runt 50–60 °C (högre vid extra varmvatten).",
    bad: "Observandum: Om tanken aldrig når börvärdet kan prioriteringen eller elpatronen behöva kontrolleras."
  },
  hw_priority: {
    title: "VARMVATTENPRIORITET & VÄXELVENTIL",
    desc: "Visar vald prioritet för varmvatten (Låg / Normal / Hög) samt om 3-vägs växelventilen står mot varmvatten.",
    good: "Normalt: Normal prioritet ger bra balans mellan duschvatten och golvvärme.",
    bad: "Tips: Vid mycket varmvattenbehov kan Hög prioritet väljas i pannan."
  },
  hot_gas: {
    title: "HETGAS (TE4) & VÄRMEVÄXLARE UT (TE5)",
    desc: "Hetgastemperaturen efter kompressorn (TE4) och utgående temperatur från värmeväxlaren (TE5).",
    good: "Bra vid drift: Hetgas typiskt 40–85 °C beroende på driftläge och varvtal.",
    bad: "Observandum: Mycket hög hetgas (>100 °C) kan tyda på för låg avkylning eller köldmediebrist."
  },
  energy: {
    title: "ACKUMULERAD ENERGI & DRIFTTID",
    desc: "Pannans inbyggda totalräknare för energi (kompressor, varmvatten, elpatron) och drifttimmar.",
    good: "Normalt: Ökar jämnt över tid och kan följas i Home Assistants energipanel.",
    bad: "Observandum: Om värdena saknas efter omstart kan du trycka på uppdateringsknappen i PANEL."
  },
  aux: {
    title: "TILLSKOTTSEL (ELPATRON)",
    desc: "Direktverkande elvärmare (COP 1.0) som stöttar kompressorn när det är riktigt kallt ute.",
    good: "Bra: 0 W under mildare väder (över cirka -2 till +2 °C ute klarar kompressorn normalt allt).",
    bad: "Dyrt: Om elpatronen går ofta vid plusgrader ute kan luftfilter eller kompressordrift spöka."
  },
  comp: {
    title: "INVERTERKOMPRESSOR (HZ)",
    desc: "Kompressorns aktuella varvtal (rotationshastighet). EX50 varvtalsstyr mellan ca 20 och 90 Hz.",
    good: "Bra: Jämn körning på låga/medelhöga varv (20–50 Hz) ger högst COP och minst slitage.",
    bad: "Observandum: Täta start/stopp eller ständigt maxvarv (85–90 Hz) vid milt väder bör ses över."
  },
  heat: {
    title: "VÄRMEEFFEKT UT (TERMISK)",
    desc: "Levererad värmeeffekt från kompressorn samt total värmeeffekt inklusive elpatron.",
    good: "Bra: 1 500–5 000 W beroende på varvtal (Hz) och utetemperatur.",
    bad: "Dåligt: 0 W trots att kompressorn ser ut att varva tyder på driftavbrott."
  },
  cop: {
    title: "SYSTEM-COP",
    desc: "Verkningsgrad: Levererad värme delat med elförbrukning. Använder extern elmätare om den finns, annars EX50:s inbyggda ineffekt/COP.",
    good: "Bra: 3,2–4,5 vid golvvärme (låg framledning) och 2,0–2,8 vid varmvattenladdning (>50 °C).",
    bad: "Dåligt: Under 1,8 vid vanlig golvvärme tyder på elpatrondrift eller nedsatt effekt."
  },
  meter: {
    title: "ELEFFEKT (ELMÄTARE / EX50)",
    desc: "Fysiskt uppmätt elförbrukning från extern elmätare (t.ex. Glow) om tillgänglig, annars EX50:s rapporterade kompressorineffekt.",
    good: "Normalt: ~110–135 W i vila, 450–900 W vid golvvärme, 900–1 500 W vid varmvatten (utan elpatron).",
    bad: "Hög last: Över 2 500 W innebär att elpatronen är tillslagen."
  },
  defrost: {
    title: "AVFROSTNING",
    desc: "När förångaren går under fryspunkten bildas frost som pannan smälter bort med jämna mellanrum.",
    good: "Normalt: Korta avfrostningar då och då under vinterdrift, följt av återstart.",
    bad: "Dåligt: Om pannan fastnar i avfrostning eller avfrostar onormalt tätt, kolla luftfiltret."
  },
  air_dt: {
    title: "VÄRMEÅTERVINNING (FRÅNLUFT − AVLUFT)",
    desc: "Hur många grader pannan sänker den utgående ventilationsluften för att värma huset.",
    good: "Bra vid kompressordrift: 15–35 °C temperatursänkning.",
    bad: "Lågt: Under 5 °C när kompressorn går innebär svag energiutvinning ur frånluften."
  },
  curve: {
    title: "VÄRMEKURVA",
    desc: "Bestämmer hur mycket framledningstemperaturen höjs när utetemperaturen sjunker. Klicka på KURVA för att öppna styrning (eller använd stegaren i PANEL).",
    good: "Normalt (golvvärme): Cirka 2,0–3,5 beroende på husets isolering och golvkonstruktion.",
    bad: "Tips: Justera i små steg (±0,1–0,2) och vänta minst ett dygn. Kräver 'Tillåt styrning (EX50)' PÅ."
  },
  fw: {
    title: "FIRMWARE & PROTOKOLL",
    desc: "Visar EX50-panelens mjukvaru- och hårdvaruversion, RS-485-protokoll-ID samt versioner för ESPHome och detta kort.",
    good: "Normalt: EX50 FW, protokoll-ID och ESPHome-version läses ut automatiskt.",
    bad: "Observandum: Visas '--' har ingen komplett identifieringsram hunnit läsas av ännu."
  },
  led_level: {
    title: "PANEL LED-LJUSSTYRKA",
    desc: "Visar inställd ljusstyrkenivå (1–6) för den vertikala LED-listen på ComfortZone EX50-fronten.",
    good: "Normalt: 1–6 beroende på önskad ljusstyrka i rummet.",
    bad: "Tips: Påverkar bara den fysiska pannans LED-list, inte kortets statusvisning."
  },
  cooling: {
    title: "KYLLÄGE",
    desc: "Indikerar om EX50 har aktiverat kylläge (endast aktuellt för system utrustade med aktiv/passiv kyla).",
    good: "Normalt: AV under uppvärmningssäsong.",
    bad: "Observandum: Kontrollera inställningen om den visar PÅ vintertid."
  },
  refrigerant: {
    title: "KYLKRETS (TRYCK & KONDENSERING)",
    desc: "Visar mättnadstemperatur på högtryckssidan, kondenserings- och förångningstryck samt tryckförhållande för köldmediekretsen.",
    good: "Bra vid golvvärme: Kondensering 28–38 °C, högtryck 18–23 bar, lågtryck 6–9 bar, tryckkvot ca 2,0–3,5.",
    bad: "Observandum: Onormalt högt kondenseringstryck eller mycket låg tryckkvot tyder på flödes- eller köldmedieproblem."
  },
  exp_valve: {
    title: "EXPANSIONSVENTIL & ÖVERHETTNING",
    desc: "Jämför uppmätt överhettning (tempdiff) mot regulatorns beräknade börvärde i Kelvin.",
    good: "Bra: Uppmätt värde följer börvärdet nära (avvikelse inom cirka ±2 K vid stabil drift).",
    bad: "Observandum: Stor och ihållande avvikelse tyder på reglerproblem, köldmediebrist eller igensatt filter."
  },
  comp_status: {
    title: "KOMPRESSORSTATUS & BÖRFREKVENS",
    desc: "Läses direkt från EX50:s tillståndsmaskin (Viloläge, Avfrostning, I drift, Nedvarvning) tillsammans med önskad börfrekvens.",
    good: "Normalt: I drift nära börfrekvensen utan onödiga start och stopp.",
    bad: "Observandum: Om status är Nedvarvning eller Avfrostning ofta under mild väderlek bör driften ses över."
  },
  fan_mode: {
    title: "FLÄKTLÄGE",
    desc: "Användarvalt ventilationsläge i EX50-panelen (Låg, Normal eller Hög).",
    good: "Normalt: Normal läge ger balanserad ventilation och energiåtervinning.",
    bad: "Observandum: Lågt läge minskar luftflödet och värmeåtervinningen under kallare perioder."
  },
  holiday: {
    title: "SEMESTERDAGAR",
    desc: "Antal återstående dagar med aktiverad semesterreduktion i EX50.",
    good: "Normalt: 0 dagar när huset används som vanligt.",
    bad: "Observandum: Om dagar är > 0 sänks värmen automatiskt."
  },
  extra_hw_cfg: {
    title: "VARMVATTEN- & EXTRA VV-INSTÄLLNINGAR",
    desc: "Visar användarvalt varmvattenbörvärde, hysteres samt inställd måltemperatur och tid för Extra varmvatten.",
    good: "Normalt: Börvärde 50–60 °C med hysteres runt 1,5–3,0 °C.",
    bad: "Tips: Extra varmvatten höjer tillfälligt tanktemperaturen vid ökat behov."
  },
  alarm_log: {
    title: "LARMLOGG & FILTERHISTORIK",
    desc: "Ringbuffert med de senaste händelserna ur EX50:s inbyggda larmlogg (filterbyten, larm, kvitteringar och omstarter).",
    good: "Bra: Endast regelbundna filterbyten och planerade omstarter i historiken.",
    bad: "Dåligt: Återkommande driftlarm eller kommunikationsfel bör felsökas."
  },
  clock: {
    title: "EX50 INTERN KLOCKA",
    desc: "Klockslag som rapporteras av värmepumpens egen realtidsklocka via RS-485.",
    good: "Bra: Stämmer överens med aktuell tid inom några minuter.",
    bad: "Observandum: Större tidsavvikelse påverkar schemalagda funktioner och tidsstämplar i larmloggen."
  },
  controls: {
    title: "ESPHOME-STYRNING & SERVICE",
    desc: "Samlade växlar, knappar och styrreglage mot ESPHome-bryggan. Värmekurvan är skrivskyddad tills 'Tillåt styrning (EX50)' aktiveras.",
    good: "Rekommendation: Ha 'Tillåt styrning (EX50)' och 'RS485 Sniffer' avstängda i normal drift.",
    bad: "Varning: Aktivera inte 'Simuleringsläge' under skarp övervakning eftersom det ersätter verkliga mätvärden."
  },
  mode_24h: {
    title: "DRIFTLÄGESFÖRDELNING (SENASTE 24 H)",
    desc: "Beräknas direkt ur Home Assistants historik för Driftläge och Elpatron aktiv (samtidig Golv + VV delas 50/50).",
    good: "Normalt: Mestadels GOLV och VV med korta AVFROST-inslag och låg eller ingen ELPATRON-andel.",
    bad: "Observandum: Hög ELPATRON-andel vid plusgrader eller onormalt mycket AVFROST tyder på behov av filterkontroll."
  },
  cabinet: {
    title: "MINI EX50-SKÅP",
    desc: "Visar aktuell inomhustemperatur på displayen, animerat luftflöde i toppstosarna och den vertikala LED-listen.",
    good: "Normalt: LED-listen lyser alltid grönt i normaldrift (inklusive varmvatten, avfrostning och elpatron).",
    bad: "Larm: LED-listen blinkar rött endast vid aktivt driftlarm eller allmänt larm."
  }
};

class ComfortZoneEx50Card extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._built = false;
    this._config = {};
    this._activeVariant = "cabinet";
    this._themePref = "auto";
    this._alarmExpanded = false;
    this._pollFeedback = "REDO";
    this._pollTimer = null;
    this._trendBuf = {};
    this._trendMap = {};
    this._trendFetched = false;
    this._trendFetching = false;
    this._lastTrendFetchMs = 0;
    this._mode24hSeries = null;
    this._aux24hSeries = null;
    this._mode24hFetching = false;
    this._lastMode24hFetchMs = 0;
    this._isNarrow = false;
    this._userPickedVariant = false;
    this._resizeObserver = null;
  }

  connectedCallback() {
    if (typeof ResizeObserver !== "undefined" && !this._resizeObserver) {
      this._resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const width = entry.contentRect ? entry.contentRect.width : 0;
          const narrow = width > 0 && width <= 620;
          if (narrow !== this._isNarrow) {
            this._isNarrow = narrow;
            if (this._built) this._applyThemeAndVariant();
          }
        }
      });
      this._resizeObserver.observe(this);
    }
  }

  disconnectedCallback() {
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
  }

  _readSavedThemePref() {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const saved = window.localStorage.getItem("cz_ex50_theme_pref");
        if (saved === "auto" || saved === "dark" || saved === "light") return saved;
      }
    } catch (_) {
      // Ignore storage restrictions in sandboxed iframes
    }
    return null;
  }

  _saveThemePref(pref) {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem("cz_ex50_theme_pref", pref);
      }
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  _normalizeVariant(v) {
    if (v === "compact") return "compact";
    if (v === "panel" || v === "hud") return "hud";
    if (v === "cutaway") return "cutaway";
    return "cabinet";
  }

  _effectiveVariant() {
    if (
      this._config.auto_compact &&
      this._isNarrow &&
      !this._userPickedVariant &&
      (this._activeVariant === "cabinet" || this._activeVariant === "cutaway")
    ) {
      return "compact";
    }
    return this._activeVariant;
  }

  setConfig(config) {
    const rawVariant = config.variant || "cabinet";
    this._config = {
      prefix: config.prefix || null,
      title: config.title || "COMFORTZONE EX50",
      theme: config.theme || null,          // null -> auto; or "auto" | "light" | "dark"
      variant: this._normalizeVariant(rawVariant),
      auto_compact: config.auto_compact !== false,
      show_switcher: config.show_switcher !== false,
      show_theme_toggle: config.show_theme_toggle !== false,
      show_alarm_log: config.show_alarm_log !== false,
      show_trends: config.show_trends !== false,
      show_mode_24h: config.show_mode_24h !== false,
      power_entity: config.power_entity || null,
      daily_energy_entity: config.daily_energy_entity || null,
      ...config,
    };
    this._activeVariant = this._config.variant;
    this._userPickedVariant = false;
    const saved = this._readSavedThemePref();
    this._themePref = saved || (
      this._config.theme === "dark" || this._config.theme === "light" || this._config.theme === "auto"
        ? this._config.theme
        : "auto"
    );
    if (this._built) {
      this._applyThemeAndVariant();
      if (this._hass) this._update();
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) {
      this._build();
      this._built = true;
    }
    this._applyThemeAndVariant();
    this._update();
  }

  getCardSize() {
    return this._effectiveVariant() === "compact" ? 6 : 8;
  }

  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto",
    };
  }

  _isDarkMode() {
    if (this._themePref === "dark") return true;
    if (this._themePref === "light") return false;
    if (this._hass && this._hass.themes && typeof this._hass.themes.darkMode === "boolean") {
      return this._hass.themes.darkMode;
    }
    try {
      if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
      }
    } catch (_) {
      // Fallback to light
    }
    return false;
  }

  _resolvePrefix() {
    if (this._config.prefix) return this._config.prefix;
    if (this._hass && this._hass.states) {
      const keys = Object.keys(this._hass.states);
      const markers = [
        "_driftlage",
        "_framledning_borvarde",
        "_varmepumpseffekt",
        "_varmvatten",
      ];
      for (const marker of markers) {
        const match = keys.find((k) => k.startsWith("sensor.") && k.endsWith(marker));
        if (match) {
          return match.slice("sensor.".length, -marker.length);
        }
      }
    }
    return "comfortzone_ex50";
  }

  _eid(domain, suffix) {
    if (this._config.entities && this._config.entities[suffix]) {
      return this._config.entities[suffix];
    }
    return `${domain}.${this._resolvePrefix()}_${suffix}`;
  }

  _resolvePowerEntity() {
    if (this._config.power_entity) return this._config.power_entity;
    if (!this._hass || !this._hass.states) return null;
    const candidates = [
      "sensor.home_assistant_glow_power_consumption",
      "sensor.home_glow_effekt",
    ];
    for (const c of candidates) {
      if (this._hass.states[c]) return c;
    }
    const found = Object.keys(this._hass.states).find(
      (k) => k.startsWith("sensor.") && k.includes("glow") && k.includes("power_consumption")
    );
    return found || null;
  }

  _resolveDailyEnergyEntity() {
    if (this._config.daily_energy_entity) return this._config.daily_energy_entity;
    if (!this._hass || !this._hass.states) return null;
    const candidates = [
      "sensor.home_assistant_glow_daily_energy",
    ];
    for (const c of candidates) {
      if (this._hass.states[c]) return c;
    }
    const found = Object.keys(this._hass.states).find(
      (k) => k.startsWith("sensor.") && k.includes("glow") && k.includes("daily_energy")
    );
    return found || null;
  }

  _rawNum(entityId, fallback = null) {
    if (!entityId || !this._hass || !this._hass.states) return fallback;
    const st = this._hass.states[entityId];
    if (!st || st.state === "unavailable" || st.state === "unknown") return fallback;
    const n = parseFloat(st.state);
    return Number.isNaN(n) ? fallback : n;
  }

  _val(domain, suffix, decimals = null) {
    const id = this._eid(domain, suffix);
    const st = this._hass && this._hass.states && this._hass.states[id];
    if (!st || st.state === "unavailable" || st.state === "unknown") return null;
    if (decimals === null) return st.state;
    const n = parseFloat(st.state);
    return Number.isNaN(n) ? null : n.toFixed(decimals);
  }

  _num(domain, suffix, fallback = 0) {
    const id = this._eid(domain, suffix);
    const st = this._hass && this._hass.states && this._hass.states[id];
    if (!st) return fallback;
    const n = parseFloat(st.state);
    return Number.isNaN(n) ? fallback : n;
  }

  _fmtNum(val) {
    return String(Math.round(val)).replace(/(\d)(?=(\d{3})+\b)/g, "$1 ");
  }

  _fmtW(val) {
    if (val === null || val === undefined || Number.isNaN(val)) return "-- W";
    return `${this._fmtNum(val)} W`;
  }

  _fmtInt(val, unit) {
    if (val === null || val === undefined || Number.isNaN(val)) return `-- ${unit}`;
    return `${this._fmtNum(val)} ${unit}`;
  }

  _openMoreInfo(entityId) {
    if (!entityId) return;
    const ev = new Event("hass-more-info", { bubbles: true, composed: true });
    ev.detail = { entityId };
    this.dispatchEvent(ev);
  }

  _callService(domain, service, entityId, extraData = {}) {
    if (
      this._hass &&
      typeof this._hass.callService === "function" &&
      this._hass.states &&
      this._hass.states[entityId]
    ) {
      this._hass.callService(domain, service, { entity_id: entityId, ...extraData });
      return true;
    }
    this._openMoreInfo(entityId);
    return false;
  }

  _setPollFeedback(msg) {
    this._pollFeedback = msg;
    this._setText("ctrl-poll-status", msg);
    if (this._pollTimer) clearTimeout(this._pollTimer);
    if (typeof setTimeout === "function") {
      this._pollTimer = setTimeout(() => {
        this._pollFeedback = "REDO";
        this._setText("ctrl-poll-status", "REDO");
      }, 4000);
    }
  }

  _translateMode(raw) {
    if (!raw) return "FRÅNKOPPLAD";
    const m = String(raw).toLowerCase();
    if ((m.includes("värme") || m.includes("varme")) && m.includes("varmvatten")) return "GOLV + VV";
    if (m.includes("varmvatten") && m.includes("elpatron")) return "VV (ELPATRON)";
    if (m.includes("elpatron")) return "ELPATRON";
    if (m.includes("varmvatten") || m.includes("water")) return "VARMVATTEN";
    if (m.includes("värme") || m.includes("varme") || m.includes("heat")) return "GOLVVÄRME";
    if (m.includes("avfrost") || m.includes("defrost")) return "AVFROSTNING";
    if (m.includes("standby") || m.includes("vila")) return "VILA";
    return String(raw).toUpperCase();
  }

  _formatCompStatus(raw, compRunning, defrostOn) {
    if (defrostOn) return { full: "AVFROSTNING", short: "AVFROST" };
    const s = raw ? String(raw).toLowerCase() : "";
    if (s.includes("avfrost")) return { full: "AVFROSTNING", short: "AVFROST" };
    if (s.includes("stannar") || s.includes("nedvarv") || s.includes("ramp")) {
      return { full: "NEDVARVNING", short: "NEDVARV" };
    }
    if (s.includes("kör") || s.includes("kor") || s.includes("drift") || s.includes("run")) {
      return { full: "I DRIFT", short: "I DRIFT" };
    }
    if (s.includes("stopp") || s.includes("vila") || s.includes("standby") || s.includes("idle")) {
      return { full: "VILOLÄGE", short: "VILA" };
    }
    return compRunning
      ? { full: "I DRIFT", short: "I DRIFT" }
      : { full: "VILOLÄGE", short: "VILA" };
  }

  _parseAlarmHistory(raw) {
    if (!raw || typeof raw !== "string") return [];
    const items = [];
    const parts = raw.split(";");
    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      const cols = trimmed.split("|");
      if (cols.length < 3) continue;
      const ts = cols[0].trim();
      const ev = parseInt(cols[1].trim(), 10);
      const tpHex = cols[2].trim().toUpperCase();
      const tp = parseInt(tpHex, 16);
      if (!ts || Number.isNaN(ev) || Number.isNaN(tp)) continue;

      let badge = "INFO";
      let badgeCls = "sys";
      let text = "";

      if (tp === 0x00 && ev === 0) {
        badge = "SYSTEM";
        badgeCls = "sys";
        text = "Systemhändelse / omstart";
      } else {
        let tpName = `Kod 0x${tpHex.padStart(2, "0")}`;
        if (tp === 0x12) tpName = "Filterbyte";
        else if (tp === 0x3D) tpName = "Kommunikationsfel";
        else if (tp === 0x00) tpName = "Systemhändelse";

        let evName = `Händelse ${ev}`;
        if (ev === 0) {
          evName = "Info";
          badge = "INFO";
          badgeCls = "sys";
        } else if (ev === 1) {
          evName = "Larm";
          badge = tp === 0x12 ? "FILTER" : "LARM";
          badgeCls = tp === 0x12 ? "warn" : "alarm";
        } else if (ev === 2) {
          evName = "Kvitterat";
          badge = "KVITT";
          badgeCls = "ack";
        } else if (ev === 3) {
          evName = "Återställt";
          badge = "ÅTERST";
          badgeCls = "ok";
        } else if (ev === 6) {
          evName = "Veckotest";
          badge = "VECKO";
          badgeCls = "week";
        } else if (tp === 0x12) {
          badge = "FILTER";
          badgeCls = "warn";
        }
        text = `${tpName} (${evName})`;
      }

      items.push({ ts, badge, badgeCls, text });
    }
    return items;
  }

  _renderAlarmLog(histRaw, latestRaw) {
    const box = this.shadowRoot.getElementById("alarm-log-box");
    if (!box) return;
    box.style.display = this._config.show_alarm_log ? "block" : "none";
    if (!this._config.show_alarm_log) return;

    const listEl = this.shadowRoot.getElementById("alarm-log-list");
    const inlineEl = this.shadowRoot.getElementById("alarm-latest-inline");
    const toggleBtn = this.shadowRoot.getElementById("btn-alarm-toggle");
    if (!listEl) return;

    const entries = this._parseAlarmHistory(histRaw);
    while (listEl.firstChild) {
      listEl.removeChild(listEl.firstChild);
    }

    let latestShort = "Väntar på larmlogg...";
    if (entries.length > 0) {
      latestShort = `${entries[0].ts} · ${entries[0].text}`;
    } else if (latestRaw) {
      latestShort = latestRaw;
    }
    if (inlineEl) {
      inlineEl.textContent = latestShort;
      inlineEl.style.display = this._alarmExpanded ? "none" : "inline";
    }
    this._setText("pn-last-log", latestShort);

    const total = entries.length;
    if (toggleBtn) {
      if (total > 0) {
        toggleBtn.style.display = "inline-flex";
        toggleBtn.textContent = this._alarmExpanded ? "FÄLL IHOP" : `VISA (${total})`;
      } else {
        toggleBtn.style.display = "none";
      }
    }

    listEl.style.display = this._alarmExpanded ? "flex" : "none";
    if (!this._alarmExpanded) return;

    const appendRow = (ts, badge, badgeCls, text, entitySuffix) => {
      const row = document.createElement("div");
      row.className = "alarm-row";
      row.addEventListener("click", (e) => {
        e.stopPropagation();
        this._openMoreInfo(this._eid("sensor", entitySuffix));
      });

      const tsSpan = document.createElement("span");
      tsSpan.className = "alarm-ts";
      tsSpan.textContent = ts;

      const bSpan = document.createElement("span");
      bSpan.className = `alarm-pill ${badgeCls}`;
      bSpan.textContent = badge;

      const txtSpan = document.createElement("span");
      txtSpan.className = "alarm-txt";
      txtSpan.textContent = text;

      row.appendChild(tsSpan);
      row.appendChild(bSpan);
      row.appendChild(txtSpan);
      listEl.appendChild(row);
    };

    if (total > 0) {
      for (const item of entries) {
        appendRow(item.ts, item.badge, item.badgeCls, item.text, "larmlogg_historik");
      }
    } else if (latestRaw) {
      const idx = latestRaw.indexOf(" - ");
      if (idx > 0) {
        appendRow(latestRaw.slice(0, idx), "SENASTE", "sys", latestRaw.slice(idx + 3), "senaste_larmlogg");
      } else {
        appendRow("--", "SENASTE", "sys", latestRaw, "senaste_larmlogg");
      }
    } else {
      const empty = document.createElement("div");
      empty.className = "alarm-empty";
      empty.textContent = "Väntar på larmlogg från EX50...";
      listEl.appendChild(empty);
    }
  }

  _applyThemeAndVariant() {
    const root = this.shadowRoot.querySelector(".cz-card");
    if (!root) return;
    const isDark = this._isDarkMode();
    const effVar = this._effectiveVariant();
    root.classList.toggle("light", !isDark);
    root.classList.toggle("narrow-compact", !!(this._config.auto_compact && this._isNarrow));
    root.setAttribute("data-variant", effVar);

    const sw = this.shadowRoot.querySelector(".switcher");
    if (sw) sw.style.display = this._config.show_switcher ? "inline-flex" : "none";

    const themeBtn = this.shadowRoot.getElementById("btn-theme");
    if (themeBtn) {
      themeBtn.style.display = this._config.show_theme_toggle ? "inline-flex" : "none";
      const iconEl = this.shadowRoot.getElementById("theme-icon");
      if (iconEl) {
        iconEl.innerHTML = this._themePref === "auto"
          ? CZ_ICONS.auto
          : (this._themePref === "dark" ? CZ_ICONS.moon : CZ_ICONS.sun);
      }
      this._setText(
        "theme-label",
        this._themePref === "auto" ? "AUTO" : (this._themePref === "dark" ? "MÖRK" : "LJUS")
      );
    }

    this.shadowRoot.querySelectorAll(".sw-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.var === effVar);
    });

    const footer = this.shadowRoot.getElementById("kpi-footer");
    if (footer) {
      footer.classList.toggle("hidden", effVar !== "cutaway");
    }
  }

  _positionTooltip(e) {
    const tip = this.shadowRoot.getElementById("cz-tooltip");
    const card = this.shadowRoot.querySelector(".cz-card");
    if (!tip || !card || !tip.classList.contains("visible")) return;

    const rect = card.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    const pad = 12;

    let x = e.clientX - rect.left + 14;
    let y = e.clientY - rect.top + 16;

    if (x + tipRect.width > rect.width - pad) {
      x = Math.max(pad, e.clientX - rect.left - tipRect.width - 14);
    }
    if (y + tipRect.height > rect.height - pad) {
      y = Math.max(pad, e.clientY - rect.top - tipRect.height - 14);
    }

    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  }

  _bindTooltips() {
    const tip = this.shadowRoot.getElementById("cz-tooltip");
    if (!tip) return;

    this.shadowRoot.querySelectorAll("[data-tip]").forEach((el) => {
      el.addEventListener("mouseenter", (e) => {
        const key = el.getAttribute("data-tip");
        const info = CZ_TOOLTIPS[key];
        if (!info) return;
        this._setText("tip-title", info.title);
        this._setText("tip-desc", info.desc);
        this._setText("tip-good", info.good);
        this._setText("tip-bad", info.bad);
        const trendEl = this.shadowRoot.getElementById("tip-trend");
        if (trendEl) {
          const entAttr = el.getAttribute("data-ent") || "";
          const suffix = entAttr.startsWith("sensor:") ? entAttr.slice(7) : null;
          const tr = suffix && CZ_TREND_SPECS[suffix] ? this._trendMap[suffix] : null;
          if (this._config.show_trends && tr && tr.ageMin >= 2) {
            const sign = tr.delta > 0 ? "+" : "";
            const label = tr.dir === "up" ? "stigande" : (tr.dir === "down" ? "sjunkande" : "stabil");
            trendEl.textContent = `Trend (${tr.ageMin} min): ${sign}${tr.delta.toFixed(1)} °C (${label})`;
            trendEl.className = `tip-trend ${tr.dir}`;
            trendEl.style.display = "block";
          } else {
            trendEl.style.display = "none";
          }
        }
        tip.classList.add("visible");
        this._positionTooltip(e);
      });

      el.addEventListener("mousemove", (e) => {
        this._positionTooltip(e);
      });

      el.addEventListener("mouseleave", () => {
        tip.classList.remove("visible");
      });
    });
  }

  _parseHaHistorySeries(result) {
    const map = {};
    if (!Array.isArray(result)) return map;
    for (const series of result) {
      if (!Array.isArray(series) || series.length === 0) continue;
      const eid = series[0] && series[0].entity_id;
      if (!eid) continue;
      const pts = [];
      for (const item of series) {
        if (!item) continue;
        const tsRaw = item.last_changed || item.last_updated;
        if (!tsRaw) continue;
        const t = Date.parse(tsRaw);
        if (Number.isNaN(t)) continue;
        pts.push({ t, state: item.state });
      }
      pts.sort((a, b) => a.t - b.t);
      map[eid] = pts;
    }
    return map;
  }

  _fetchTrendHistory() {
    if (!this._config.show_trends || !this._hass || typeof this._hass.callApi !== "function") return;
    if (this._trendFetching || this._trendFetched) return;
    const nowMs = Date.now();
    if (this._lastTrendFetchMs && nowMs - this._lastTrendFetchMs < 60000) return;

    this._trendFetching = true;
    this._lastTrendFetchMs = nowMs;
    const keys = Object.keys(CZ_TREND_SPECS);
    const idToSuffix = {};
    const ids = keys.map((k) => {
      const id = this._eid("sensor", k);
      idToSuffix[id] = k;
      return id;
    });
    const startIso = new Date(nowMs - 65 * 60 * 1000).toISOString();
    const url = `history/period/${startIso}?filter_entity_id=${ids.join(",")}&minimal_response&no_attributes`;

    Promise.resolve(this._hass.callApi("GET", url))
      .then((res) => {
        const parsed = this._parseHaHistorySeries(res);
        for (const eid of Object.keys(parsed)) {
          const suffix = idToSuffix[eid];
          if (!suffix) continue;
          const pts = [];
          for (const p of parsed[eid]) {
            const v = parseFloat(p.state);
            if (!Number.isNaN(v)) pts.push({ t: p.t, v });
          }
          if (pts.length > 0) this._trendBuf[suffix] = pts.slice(-300);
        }
        this._trendFetched = true;
        this._trendFetching = false;
        if (this._built && this._hass) this._update();
      })
      .catch(() => {
        this._trendFetching = false;
      });
  }

  _recordTrendSample(suffix, valNum, nowMs) {
    if (valNum === null || valNum === undefined || Number.isNaN(valNum)) return;
    let buf = this._trendBuf[suffix];
    if (!buf) {
      buf = [];
      this._trendBuf[suffix] = buf;
    }
    const last = buf[buf.length - 1];
    if (!last || Math.abs(valNum - last.v) >= 0.05 || nowMs - last.t >= 15000) {
      buf.push({ t: nowMs, v: valNum });
    }
    const cutoff = nowMs - 70 * 60 * 1000;
    while (buf.length > 1 && buf[0].t < cutoff) buf.shift();
    if (buf.length > 300) buf.splice(0, buf.length - 300);
  }

  _computeTrend(suffix, currentVal, nowMs) {
    const spec = CZ_TREND_SPECS[suffix];
    const buf = this._trendBuf[suffix];
    if (!spec || currentVal === null || currentVal === undefined || Number.isNaN(currentVal) || !buf || buf.length < 2) {
      return { dir: "flat", delta: 0, ageMin: 0 };
    }
    const targetTs = nowMs - spec.winMin * 60 * 1000;
    let ref = null;
    let bestDiff = Infinity;
    for (const p of buf) {
      if (nowMs - p.t < 2 * 60 * 1000) continue;
      const d = Math.abs(p.t - targetTs);
      if (d < bestDiff) {
        bestDiff = d;
        ref = p;
      }
    }
    if (!ref) return { dir: "flat", delta: 0, ageMin: 0 };
    const delta = currentVal - ref.v;
    const ageMin = Math.max(1, Math.round((nowMs - ref.t) / 60000));
    const dir = delta >= spec.deadband ? "up" : (delta <= -spec.deadband ? "down" : "flat");
    return { dir, delta, ageMin };
  }

  _renderTrendSvg(id, trend, isLight, isDarkBg = false) {
    const grp = this.shadowRoot.getElementById(id);
    if (!grp) return;
    const show = this._config.show_trends && trend && trend.dir !== "flat";
    grp.setAttribute("opacity", show ? "1" : "0");
    if (!show) return;
    const isUp = trend.dir === "up";
    const stroke = isUp
      ? (isDarkBg ? "#fed7aa" : (isLight ? "#c2410c" : "#fb923c"))
      : (isDarkBg ? "#bae6fd" : (isLight ? "#0369a1" : "#38bdf8"));
    const fill = isDarkBg
      ? "rgba(15,23,42,0.58)"
      : (isUp ? "rgba(249,115,22,0.16)" : "rgba(2,132,199,0.16)");
    const ring = isUp ? "rgba(249,115,22,0.55)" : "rgba(2,132,199,0.55)";
    const circle = this.shadowRoot.getElementById(`${id}-c`);
    const arrow = this.shadowRoot.getElementById(`${id}-a`);
    if (circle) {
      circle.setAttribute("fill", fill);
      circle.setAttribute("stroke", ring);
    }
    if (arrow) {
      arrow.setAttribute("stroke", stroke);
      arrow.setAttribute("d", isUp
        ? "M 0 3.6 V -3.4 M -3.2 -0.4 L 0 -3.6 L 3.2 -0.4"
        : "M 0 -3.6 V 3.4 M -3.2 0.4 L 0 3.6 L 3.2 0.4");
    }
  }

  _renderTrendPill(id, trend) {
    const el = this.shadowRoot.getElementById(id);
    if (!el) return;
    const show = this._config.show_trends && trend && trend.dir !== "flat";
    if (!show) {
      el.className = "pn-trend";
      el.style.display = "none";
      return;
    }
    const isUp = trend.dir === "up";
    const sign = isUp ? "+" : "";
    const svg = isUp
      ? '<svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10V2M2.5 5.5L6 2l3.5 3.5"/></svg>'
      : '<svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v8M2.5 6.5L6 10l3.5-3.5"/></svg>';
    el.innerHTML = `${svg}<span>${sign}${trend.delta.toFixed(1)}°</span>`;
    el.className = `pn-trend ${trend.dir}`;
    el.style.display = "inline-flex";
  }

  _renderCompactTrend(id, trend) {
    const el = this.shadowRoot.getElementById(id);
    if (!el) return;
    const show = this._config.show_trends && trend && trend.dir !== "flat";
    if (!show) {
      el.className = "cmp-trend flat";
      el.innerHTML = "";
      return;
    }
    const isUp = trend.dir === "up";
    el.className = `cmp-trend ${trend.dir}`;
    el.innerHTML = isUp
      ? '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10V2M2.5 5.5L6 2l3.5 3.5"/></svg>'
      : '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v8M2.5 6.5L6 10l3.5-3.5"/></svg>';
  }

  _fetchMode24h() {
    if (!this._config.show_mode_24h || !this._hass || typeof this._hass.callApi !== "function") return;
    if (this._mode24hFetching) return;
    const nowMs = Date.now();
    if (this._lastMode24hFetchMs && nowMs - this._lastMode24hFetchMs < 300000) return;

    this._mode24hFetching = true;
    this._lastMode24hFetchMs = nowMs;
    const modeId = this._eid("sensor", "driftlage");
    const auxId = this._eid("binary_sensor", "elpatron_aktiv");
    const startIso = new Date(nowMs - 24 * 60 * 60 * 1000).toISOString();
    const url = `history/period/${startIso}?filter_entity_id=${modeId},${auxId}&minimal_response&no_attributes`;

    Promise.resolve(this._hass.callApi("GET", url))
      .then((res) => {
        const parsed = this._parseHaHistorySeries(res);
        this._mode24hSeries = parsed[modeId] || [];
        this._aux24hSeries = parsed[auxId] || [];
        this._mode24hFetching = false;
        if (this._built && this._hass) this._update();
      })
      .catch(() => {
        this._mode24hFetching = false;
      });
  }

  _fmtDur(ms) {
    if (!ms || ms <= 0) return "0m";
    const totalMin = ms / 60000;
    if (totalMin < 1) return "<1m";
    const rounded = Math.round(totalMin);
    const h = Math.floor(rounded / 60);
    const m = rounded % 60;
    if (h === 0) return `${m}m`;
    if (m === 0) return `${h}h`;
    return `${h}h ${m}m`;
  }

  _computeMode24h(nowMs) {
    const modeSeries = this._mode24hSeries;
    const auxSeries = this._aux24hSeries || [];
    if (!Array.isArray(modeSeries) || modeSeries.length === 0) return null;

    const startMs = nowMs - 24 * 60 * 60 * 1000;
    const timeSet = new Set([startMs, nowMs]);
    for (const p of modeSeries) {
      if (p.t > startMs && p.t < nowMs) timeSet.add(p.t);
    }
    for (const p of auxSeries) {
      if (p.t > startMs && p.t < nowMs) timeSet.add(p.t);
    }
    const times = Array.from(timeSet).sort((a, b) => a - b);

    const stateAt = (series, ts) => {
      let val = null;
      for (const p of series) {
        if (p.t <= ts) val = p.state;
        else break;
      }
      return val;
    };

    const totals = { heating: 0, dhw: 0, defrost: 0, aux: 0, idle: 0 };
    for (let i = 0; i < times.length - 1; i++) {
      const t0 = times[i];
      const t1 = times[i + 1];
      const dur = t1 - t0;
      if (dur <= 0) continue;
      const rawMode = stateAt(modeSeries, t0);
      if (!rawMode) continue;
      const low = String(rawMode).toLowerCase();
      if (low === "unknown" || low === "unavailable") continue;
      const rawAux = stateAt(auxSeries, t0);
      const auxOn = rawAux === "on";

      if (low.includes("avfrost") || low.includes("defrost")) {
        totals.defrost += dur;
      } else if (auxOn || low.includes("elpatron")) {
        totals.aux += dur;
      } else if ((low.includes("värme") || low.includes("varme")) && low.includes("varmvatten")) {
        totals.heating += dur * 0.5;
        totals.dhw += dur * 0.5;
      } else if (low.includes("varmvatten") || low.includes("water")) {
        totals.dhw += dur;
      } else if (low.includes("värme") || low.includes("varme") || low.includes("heat")) {
        totals.heating += dur;
      } else {
        totals.idle += dur;
      }
    }

    const totalMs = totals.heating + totals.dhw + totals.defrost + totals.aux + totals.idle;
    if (totalMs <= 0) return null;
    return { totals, totalMs };
  }

  _renderMode24h(modeKey, nowMs) {
    const wrap = this.shadowRoot.getElementById("mode-24h");
    if (!wrap) return;
    wrap.style.display = this._config.show_mode_24h ? "flex" : "none";
    if (!this._config.show_mode_24h) return;

    const computed = this._computeMode24h(nowMs);
    const keys = ["heating", "dhw", "defrost", "aux", "idle"];
    const labels = {
      heating: "GOLV",
      dhw: "VV",
      defrost: "AVFROST",
      aux: "ELPATRON",
      idle: "VILA"
    };

    if (!computed) {
      const liveBucket = modeKey === "both" ? "heating" : (keys.includes(modeKey) ? modeKey : "idle");
      for (const k of keys) {
        const seg = this.shadowRoot.getElementById(`m24-seg-${k}`);
        if (seg) seg.style.width = k === liveBucket ? "100%" : "0%";
        const txt = this.shadowRoot.getElementById(`m24-txt-${k}`);
        if (txt) {
          txt.textContent = k === liveBucket ? `${labels[k]} 100%` : `${labels[k]} 0%`;
          txt.className = `m24-lbl${k === "aux" && k === liveBucket ? " aux-hit" : ""}`;
        }
      }
      this._setText("m24-status", this._mode24hFetching ? "HÄMTAR..." : "LIVE");
      return;
    }

    const { totals, totalMs } = computed;
    for (const k of keys) {
      const ms = totals[k];
      const pctExact = (ms / totalMs) * 100;
      const pctRound = Math.round(pctExact);
      const seg = this.shadowRoot.getElementById(`m24-seg-${k}`);
      if (seg) seg.style.width = `${pctExact.toFixed(2)}%`;
      const txt = this.shadowRoot.getElementById(`m24-txt-${k}`);
      if (txt) {
        txt.textContent = ms > 0
          ? `${labels[k]} ${pctRound}% (${this._fmtDur(ms)})`
          : `${labels[k]} 0%`;
        txt.className = `m24-lbl${k === "aux" && ms > 0 ? " aux-hit" : ""}`;
      }
    }
    this._setText("m24-status", `${this._fmtDur(totalMs)} DATA`);
  }

  _setText(id, txt) {
    const el = this.shadowRoot.getElementById(id);
    if (el && el.textContent !== txt) el.textContent = txt;
  }

  _setPill(id, txt, cls) {
    const el = this.shadowRoot.getElementById(id);
    if (!el) return;
    if (el.textContent !== txt) el.textContent = txt;
    el.className = `pn-pill ${cls}`;
  }

  _setArc(id, ratio) {
    const el = this.shadowRoot.getElementById(id);
    if (!el) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    el.setAttribute("stroke-dasharray", `${(clamped * 226).toFixed(1)} 320`);
  }

  _build() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          container-type: inline-size;
          container-name: czcard;
        }
        *, *::before, *::after {
          box-sizing: border-box;
        }
        .hidden {
          display: none !important;
        }
        .cz-card {
          --bg-main: #0b1120;
          --bg-panel: #111827;
          --bg-box: rgba(15, 23, 42, 0.96);
          --cab-outer-top: #1e293b;
          --cab-outer-bot: #0f172a;
          --cab-inner: #0b1324;
          --cab-stroke: #475569;
          --stroke-chassis: #334155;
          --stroke-grid: rgba(51, 65, 85, 0.24);
          --text-primary: #f1f5f9;
          --text-secondary: #cbd5e1;
          --text-muted: #94a3b8;
          --duct-wall: #334155;
          --duct-core: #1e293b;
          --cop-color: #4ade80;
          --mode-accent: #22c55e;
          --mode-accent-soft: rgba(34, 197, 94, 0.14);
          --mode-accent-border: rgba(34, 197, 94, 0.45);
          --mode-text: #4ade80;
          position: relative;
          display: flex;
          flex-direction: column;
          gap: clamp(10px, 1.3cqw, 14px);
          background: var(--bg-main);
          color: var(--text-primary);
          border-radius: 16px;
          border: 1px solid var(--stroke-chassis);
          padding: clamp(14px, 1.8cqw, 20px);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.36);
          user-select: none;
          overflow-x: clip;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .cz-card.light {
          --bg-main: #f8fafc;
          --bg-panel: #f1f5f9;
          --bg-box: #ffffff;
          --cab-outer-top: #ffffff;
          --cab-outer-bot: #e2e8f0;
          --cab-inner: #f1f5f9;
          --cab-stroke: #94a3b8;
          --stroke-chassis: #cbd5e1;
          --stroke-grid: rgba(148, 163, 184, 0.18);
          --text-primary: #0f172a;
          --text-secondary: #1e293b;
          --text-muted: #475569;
          --duct-wall: #94a3b8;
          --duct-core: #e2e8f0;
          --cop-color: #15803d;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
        }

        /* Mode themes */
        .cz-card[data-mode="defrost"] {
          --mode-accent: #06b6d4;
          --mode-accent-soft: rgba(6, 182, 212, 0.14);
          --mode-accent-border: rgba(6, 182, 212, 0.45);
          --mode-text: #22d3ee;
        }
        .cz-card[data-mode="heating"] {
          --mode-accent: #f97316;
          --mode-accent-soft: rgba(249, 115, 22, 0.14);
          --mode-accent-border: rgba(249, 115, 22, 0.45);
          --mode-text: #fb923c;
        }
        .cz-card[data-mode="dhw"] {
          --mode-accent: #ef4444;
          --mode-accent-soft: rgba(239, 68, 68, 0.14);
          --mode-accent-border: rgba(239, 68, 68, 0.45);
          --mode-text: #f87171;
        }
        .cz-card[data-mode="aux"] {
          --mode-accent: #f59e0b;
          --mode-accent-soft: rgba(245, 158, 11, 0.16);
          --mode-accent-border: rgba(245, 158, 11, 0.52);
          --mode-text: #fbbf24;
        }
        .cz-card[data-mode="both"] {
          --mode-accent: #ea580c;
          --mode-accent-soft: rgba(234, 88, 12, 0.14);
          --mode-accent-border: rgba(234, 88, 12, 0.48);
          --mode-text: #fb923c;
        }
        .cz-card[data-mode="idle"] {
          --mode-accent: #64748b;
          --mode-accent-soft: rgba(148, 163, 184, 0.12);
          --mode-accent-border: rgba(148, 163, 184, 0.35);
          --mode-text: #cbd5e1;
        }
        .cz-card.light[data-mode="defrost"] { --mode-text: #0e7490; }
        .cz-card.light[data-mode="heating"] { --mode-text: #c2410c; }
        .cz-card.light[data-mode="dhw"] { --mode-text: #b91c1c; }
        .cz-card.light[data-mode="aux"] { --mode-text: #b45309; }
        .cz-card.light[data-mode="both"] { --mode-text: #c2410c; }
        .cz-card.light[data-mode="idle"] { --mode-text: #475569; }

        /* Tooltip */
        .cz-tooltip {
          position: absolute;
          z-index: 60;
          width: clamp(340px, 32cqw, 520px);
          max-width: calc(100% - 24px);
          background: rgba(15, 23, 42, 0.97);
          color: #f8fafc;
          border: 1px solid #38bdf8;
          border-radius: 12px;
          padding: clamp(14px, 1.2cqw, 20px) clamp(16px, 1.4cqw, 22px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
          pointer-events: none;
          opacity: 0;
          transform: translateY(4px);
          transition: opacity 0.12s ease, transform 0.12s ease;
          font-size: clamp(13.5px, 1.05cqw, 17px);
          line-height: 1.5;
        }
        .cz-tooltip.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .tip-title {
          font-size: clamp(14.5px, 1.15cqw, 18.5px);
          font-weight: 700;
          color: #38bdf8;
          letter-spacing: 0.7px;
          margin-bottom: 6px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.25);
          padding-bottom: 6px;
        }
        .tip-desc { color: #e2e8f0; margin-bottom: 8px; }
        .tip-good { color: #86efac; margin-bottom: 5px; }
        .tip-bad { color: #fca5a5; }
        .tip-trend {
          margin-top: 8px;
          padding-top: 6px;
          border-top: 1px solid rgba(148, 163, 184, 0.25);
          font-weight: 700;
          color: #cbd5e1;
          display: none;
        }
        .tip-trend.up { color: #fb923c; }
        .tip-trend.down { color: #38bdf8; }

        /* Header */
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-bottom: 11px;
          border-bottom: 1px solid var(--stroke-chassis);
          flex-wrap: wrap;
        }
        .title-wrap {
          display: flex;
          align-items: baseline;
          gap: 10px;
          flex-wrap: wrap;
        }
        .title {
          font-size: clamp(18px, 1.65cqw, 25px);
          font-weight: 700;
          letter-spacing: 1.1px;
        }
        .subtitle {
          font-size: clamp(11.5px, 0.95cqw, 14.5px);
          color: var(--text-muted);
          letter-spacing: 0.7px;
        }
        .hdr-right {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .switcher {
          display: inline-flex;
          background: var(--bg-panel);
          border: 1px solid var(--stroke-chassis);
          border-radius: 8px;
          padding: 2px;
          gap: 2px;
        }
        .sw-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: inherit;
          font-size: clamp(12px, 0.9cqw, 14.5px);
          font-weight: 700;
          padding: clamp(4px, 0.38cqw, 6px) clamp(10px, 0.85cqw, 14px);
          border-radius: 6px;
          cursor: pointer;
          letter-spacing: 0.5px;
          transition: all 0.15s ease;
        }
        .sw-btn.active {
          background: #0284c7;
          color: #ffffff;
        }
        .theme-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--bg-panel);
          border: 1px solid var(--stroke-chassis);
          color: var(--text-primary);
          font-family: inherit;
          font-size: clamp(12px, 0.9cqw, 14.5px);
          font-weight: 700;
          padding: clamp(5px, 0.42cqw, 7px) clamp(10px, 0.85cqw, 14px);
          border-radius: 8px;
          cursor: pointer;
          letter-spacing: 0.4px;
          transition: border-color 0.15s ease;
        }
        .theme-btn:hover { border-color: #0284c7; }
        .theme-icon { display: inline-flex; align-items: center; }
        .badge {
          font-size: clamp(12px, 0.9cqw, 14.5px);
          font-weight: 700;
          padding: clamp(5px, 0.42cqw, 7px) clamp(10px, 0.85cqw, 14px);
          border-radius: 8px;
          letter-spacing: 0.5px;
          border: 1px solid rgba(148, 163, 184, 0.3);
          background: rgba(148, 163, 184, 0.14);
          color: var(--text-muted);
          cursor: pointer;
          white-space: nowrap;
        }
        .badge.ok {
          background: rgba(34, 197, 94, 0.14);
          border-color: rgba(34, 197, 94, 0.35);
          color: #4ade80;
        }
        .cz-card.light .badge.ok { color: #15803d; }
        .badge.warn {
          background: rgba(245, 158, 11, 0.2);
          border-color: rgba(245, 158, 11, 0.5);
          color: #fbbf24;
        }
        .cz-card.light .badge.warn { color: #b45309; }
        .badge.active {
          background: rgba(239, 68, 68, 0.22);
          border-color: #ef4444;
          color: #f87171;
          animation: ledAlarmBlink 0.65s ease-in-out infinite;
        }
        .cz-card.light .badge.active { color: #b91c1c; }

        /* Mode Hero Bar */
        .mode-hero {
          display: flex;
          flex-direction: column;
          gap: 9px;
          padding: 10px 14px;
          border-radius: 12px;
          background: linear-gradient(90deg, var(--mode-accent-soft), var(--bg-panel) 62%);
          border: 1.5px solid var(--mode-accent-border);
          cursor: pointer;
          transition: background 0.25s ease, border-color 0.25s ease;
        }
        .hero-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px 14px;
          width: 100%;
        }
        .mode-24h {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding-top: 8px;
          border-top: 1px solid rgba(148, 163, 184, 0.22);
          width: 100%;
        }
        .m24-bar-row {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
        }
        .m24-title {
          font-size: clamp(11px, 0.84cqw, 13.5px);
          font-weight: 700;
          letter-spacing: 0.45px;
          color: var(--text-muted);
          white-space: nowrap;
          flex: 0 0 auto;
        }
        .m24-bar {
          display: flex;
          flex: 1 1 auto;
          height: 8px;
          border-radius: 9999px;
          overflow: hidden;
          background: var(--duct-core);
          border: 1px solid var(--stroke-chassis);
        }
        .m24-seg {
          height: 100%;
          transition: width 0.35s ease;
        }
        .m24-seg.heating { background: #f97316; }
        .m24-seg.dhw { background: #ef4444; }
        .m24-seg.defrost { background: #06b6d4; }
        .m24-seg.aux { background: #f59e0b; }
        .m24-seg.idle { background: #64748b; }
        .m24-legend {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 4px 12px;
          font-size: clamp(11px, 0.84cqw, 13.5px);
          color: var(--text-secondary);
          font-variant-numeric: tabular-nums;
        }
        .m24-items {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 4px 14px;
        }
        .m24-item {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          white-space: nowrap;
        }
        .m24-dot {
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          flex: 0 0 auto;
        }
        .m24-dot.heating { background: #f97316; }
        .m24-dot.dhw { background: #ef4444; }
        .m24-dot.defrost { background: #06b6d4; }
        .m24-dot.aux { background: #f59e0b; }
        .m24-dot.idle { background: #64748b; }
        .m24-lbl { font-weight: 700; }
        .m24-lbl.aux-hit { color: #fcd34d; }
        .cz-card.light .m24-lbl.aux-hit { color: #b45309; }
        .m24-status {
          font-size: clamp(10.5px, 0.8cqw, 12.5px);
          font-weight: 700;
          color: var(--text-muted);
          letter-spacing: 0.35px;
          white-space: nowrap;
        }
        .pn-trend {
          display: none;
          align-items: center;
          gap: 2px;
          font-size: clamp(11px, 0.82cqw, 13px);
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 6px;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .pn-trend.up {
          background: rgba(249, 115, 22, 0.16);
          color: #fb923c;
          border: 1px solid rgba(249, 115, 22, 0.42);
        }
        .cz-card.light .pn-trend.up { color: #c2410c; }
        .pn-trend.down {
          background: rgba(2, 132, 199, 0.16);
          color: #38bdf8;
          border: 1px solid rgba(2, 132, 199, 0.42);
        }
        .cz-card.light .pn-trend.down { color: #0369a1; }
        .hero-left {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }
        .mode-icon-box {
          width: clamp(40px, 3.1cqw, 50px);
          height: clamp(40px, 3.1cqw, 50px);
          border-radius: 10px;
          background: var(--mode-accent-soft);
          border: 1.5px solid var(--mode-accent-border);
          color: var(--mode-text);
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 auto;
        }
        .hero-meta { min-width: 0; }
        .hero-title-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .hero-title {
          font-size: clamp(14.5px, 1.1cqw, 18px);
          font-weight: 700;
          letter-spacing: 0.7px;
          color: var(--mode-text);
        }
        .hero-sub {
          font-size: clamp(12.5px, 0.95cqw, 15.5px);
          margin-top: 2px;
          color: var(--text-secondary);
        }
        .hero-pills {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
        }
        .sub-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: clamp(5px, 0.42cqw, 7px) clamp(10px, 0.85cqw, 13px);
          border-radius: 8px;
          font-size: clamp(12px, 0.9cqw, 14.5px);
          font-weight: 700;
          letter-spacing: 0.4px;
          border: 1px solid var(--stroke-chassis);
          background: var(--bg-box);
          color: var(--text-muted);
          opacity: 0.48;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .sub-pill.on {
          opacity: 1;
          color: var(--pill-fg);
          background: var(--pill-bg);
          border-color: var(--pill-border);
        }
        .cz-card:not(.light) .sub-pill.floor.on { color: #fb923c; }
        .cz-card:not(.light) .sub-pill.dhw.on { color: #f87171; }
        .cz-card:not(.light) .sub-pill.defrost.on { color: #22d3ee; }
        .sub-pill.aux-hot {
          opacity: 1;
          border-color: #f59e0b;
          background: rgba(245, 158, 11, 0.24);
          color: #92400e;
          animation: auxPulse 1.5s ease-in-out infinite;
        }
        .cz-card:not(.light) .sub-pill.aux-hot { color: #fcd34d; }

        /* Variant Visibility */
        .view-pane { display: none; }
        .cz-card[data-variant="cutaway"] .view-cutaway { display: block; overflow-x: auto; }
        .cz-card[data-variant="cabinet"] .view-cabinet { display: block; overflow-x: auto; }
        .cz-card[data-variant="hud"]     .view-hud     { display: flex; flex-direction: column; gap: 13px; }
        .cz-card[data-variant="compact"] .view-compact { display: flex; flex-direction: column; gap: 10px; }
        .cz-card.narrow-compact .sw-btn[data-var="cutaway"],
        .cz-card.narrow-compact .sw-btn[data-var="cabinet"] {
          display: none;
        }

        /* COMPACT View */
        .cmp-top {
          display: grid;
          grid-template-columns: 108px minmax(0, 1fr);
          gap: 9px;
          align-items: stretch;
        }
        .cmp-cab-box {
          background: var(--bg-panel);
          border: 1px solid var(--stroke-chassis);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0 4px 6px;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.2s ease;
        }
        .cmp-cab-box:hover { border-color: #38bdf8; }
        .cmp-cab-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 54%, var(--mode-accent-soft) 0%, transparent 72%);
          pointer-events: none;
        }
        .cmp-cab-box svg {
          width: 96px;
          height: auto;
          display: block;
          position: relative;
          z-index: 1;
        }
        .cmp-air-flow-grp {
          opacity: 0.9;
          transition: opacity 0.25s ease;
        }
        .cmp-air-flow-grp.paused {
          opacity: 0;
        }
        .cmp-led-alarm {
          stroke: #ef4444 !important;
          animation: ledAlarmBlink 0.65s ease-in-out infinite;
        }
        .cb-el-wire {
          fill: none;
          stroke: var(--cab-stroke);
          stroke-width: 1.6;
          stroke-dasharray: 4 4;
        }
        .cb-el-wire.hot {
          stroke: #f59e0b;
          stroke-width: 2.8;
          stroke-dasharray: 7 6;
          animation: streamGlide 1.2s linear infinite;
        }
        @keyframes cbElPulse {
          0%, 100% { stroke-opacity: 1; }
          50% { stroke-opacity: 0.55; }
        }
        .cb-el-card-hot {
          stroke: #f59e0b !important;
          stroke-width: 2.4 !important;
          animation: cbElPulse 1.5s ease-in-out infinite;
        }
        .cmp-cab-aux {
          position: relative;
          z-index: 2;
          margin-top: 2px;
          font-size: 9px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 9999px;
          background: rgba(245, 158, 11, 0.24);
          border: 1px solid #f59e0b;
          color: #fcd34d;
          display: none;
          animation: auxPulse 1.4s ease-in-out infinite;
          white-space: nowrap;
        }
        .cz-card.light .cmp-cab-aux { color: #92400e; }
        .cmp-cab-aux.show { display: inline-flex; align-items: center; gap: 3px; }
        .cmp-kpi-2x2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 7px;
        }
        .cmp-kpi-tile {
          background: var(--bg-panel);
          border: 1px solid var(--stroke-chassis);
          border-radius: 10px;
          padding: 8px 9px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 2px;
          cursor: pointer;
          min-width: 0;
          transition: border-color 0.15s ease;
        }
        .cmp-kpi-tile:hover { border-color: #38bdf8; }
        .cmp-kpi-tile.aux-hot {
          border-color: #f59e0b;
          background: rgba(245, 158, 11, 0.12);
          animation: auxPulse 1.6s ease-in-out infinite;
        }
        .cmp-kpi-hd {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          font-size: 9px;
          font-weight: 700;
          color: var(--text-muted);
          letter-spacing: 0.35px;
        }
        .cmp-kpi-src {
          font-size: 8.5px;
          font-weight: 700;
          padding: 1px 4px;
          border-radius: 4px;
          background: rgba(148, 163, 184, 0.15);
          color: var(--text-secondary);
          white-space: nowrap;
        }
        .cmp-kpi-src.measured {
          background: rgba(34, 197, 94, 0.18);
          color: #4ade80;
        }
        .cz-card.light .cmp-kpi-src.measured { color: #15803d; }
        .cmp-kpi-src.aux {
          background: rgba(245, 158, 11, 0.24);
          color: #fcd34d;
        }
        .cz-card.light .cmp-kpi-src.aux { color: #92400e; }
        .cmp-kpi-val {
          font-size: clamp(16px, 4.4cqw, 21px);
          font-weight: 700;
          line-height: 1.1;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .cmp-kpi-val.cop { color: var(--cop-color); }
        .cmp-kpi-val.aux { color: #fbbf24; }
        .cz-card.light .cmp-kpi-val.aux { color: #b45309; }
        .cmp-kpi-sub {
          font-size: 9.5px;
          color: var(--text-muted);
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cmp-sensor-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
        .cmp-s-card {
          background: var(--bg-box);
          border: 1.5px solid var(--stroke-chassis);
          border-radius: 11px;
          padding: 8px 10px;
          display: flex;
          flex-direction: column;
          gap: 3px;
          cursor: pointer;
          min-width: 0;
          transition: border-color 0.15s ease;
        }
        .cmp-s-card:hover { filter: brightness(1.06); }
        .cmp-s-card.orange { border-color: #f97316; }
        .cmp-s-card.amber { border-color: #f59e0b; }
        .cmp-s-card.cyan { border-color: #06b6d4; }
        .cmp-s-card.red { border-color: #ef4444; }
        .cmp-s-card.blue { border-color: #3b82f6; }
        .cmp-s-card.slate { border-color: #64748b; }
        .cmp-s-card.aux-hot {
          border-color: #f59e0b;
          box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.45), 0 0 14px rgba(245, 158, 11, 0.2);
        }
        .cmp-s-hd {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
        }
        .cmp-s-lbl {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.35px;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cmp-curve-btn {
          background: rgba(249, 115, 22, 0.15);
          border: 1px solid rgba(249, 115, 22, 0.48);
          color: #fb923c;
          font-family: inherit;
          font-size: 9px;
          font-weight: 700;
          padding: 1px 5px;
          border-radius: 5px;
          cursor: pointer;
          white-space: nowrap;
          flex: 0 0 auto;
        }
        .cz-card.light .cmp-curve-btn { color: #c2410c; }
        .cmp-curve-btn:hover { background: rgba(249, 115, 22, 0.28); }
        .cmp-s-val-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
        }
        .cmp-s-val {
          font-size: clamp(18px, 5cqw, 23px);
          font-weight: 700;
          line-height: 1.1;
          font-variant-numeric: tabular-nums;
          color: var(--text-primary);
          white-space: nowrap;
        }
        .cmp-trend {
          width: 22px;
          height: 22px;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 auto;
        }
        .cmp-trend.up {
          background: rgba(249, 115, 22, 0.18);
          border: 1px solid rgba(249, 115, 22, 0.55);
          color: #fb923c;
        }
        .cz-card.light .cmp-trend.up { color: #c2410c; }
        .cmp-trend.down {
          background: rgba(2, 132, 199, 0.18);
          border: 1px solid rgba(2, 132, 199, 0.55);
          color: #38bdf8;
        }
        .cz-card.light .cmp-trend.down { color: #0369a1; }
        .cmp-trend.flat { display: none; }
        .cmp-s-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          font-size: 9.5px;
          color: var(--text-secondary);
          font-variant-numeric: tabular-nums;
          margin-top: 1px;
        }
        .cmp-s-foot span {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cmp-s-foot strong {
          color: var(--text-primary);
          font-weight: 700;
        }
        .cmp-fan-inline {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          color: #38bdf8;
          font-weight: 700;
          flex: 0 0 auto;
        }
        .cz-card.light .cmp-fan-inline { color: #0369a1; }
        .cmp-fan-rotor {
          display: block;
          flex: 0 0 auto;
          width: 14px;
          height: 14px;
          transform-origin: 50% 50%;
          animation: spin var(--fan-dur, 2.2s) linear infinite;
        }
        .cmp-fan-rotor.paused { animation-play-state: paused; }
        .cmp-aux-badge {
          display: none;
          align-items: center;
          gap: 3px;
          font-size: 8.5px;
          font-weight: 700;
          padding: 1px 5px;
          border-radius: 9999px;
          background: rgba(245, 158, 11, 0.24);
          border: 1px solid #f59e0b;
          color: #fcd34d;
          white-space: nowrap;
        }
        .cz-card.light .cmp-aux-badge { color: #92400e; }
        .cmp-aux-badge.show { display: inline-flex; }

        .view-cutaway svg,
        .view-cabinet svg {
          width: 100%;
          min-width: 660px;
          height: auto;
          display: block;
        }
        .clickable { cursor: pointer; }
        .clickable:hover .hover-target {
          filter: brightness(1.04);
          stroke-width: 2.3px;
        }

        /* Animations */
        @keyframes streamGlide {
          from { stroke-dashoffset: 36; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes dotPulse {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.3); opacity: 1; }
        }
        @keyframes ledBreath {
          from { opacity: 0.72; }
          to { opacity: 1; }
        }
        @keyframes ledAlarmBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.14; }
        }
        @keyframes airMist {
          from { stroke-dashoffset: 80; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes auxPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.35); }
          50% { box-shadow: 0 0 12px 2px rgba(245, 158, 11, 0.42); }
        }
        @keyframes coilGlow {
          from { opacity: 0.45; }
          to { opacity: 0.95; }
        }
        @keyframes auxAmbientPulse {
          from { opacity: 0.72; }
          to { opacity: 1; }
        }

        .pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: var(--mode-accent);
          animation: dotPulse 1.6s ease-in-out infinite;
          flex: 0 0 auto;
        }
        .pulse-dot.paused { animation: none; opacity: 0.5; }
        .led-strip { animation: ledBreath 1.8s ease-in-out infinite alternate; }
        .led-strip.alarm { animation: ledAlarmBlink 0.65s ease-in-out infinite; }
        .aux-coil-halo.active { animation: coilGlow 1.1s ease-in-out infinite alternate; }
        .aux-ambient-pulse { animation: auxAmbientPulse 1.6s ease-in-out infinite alternate; }

        .air-duct-warm { fill: none; stroke: rgba(245, 158, 11, 0.14); stroke-linecap: round; stroke-linejoin: round; }
        .air-duct-cool { fill: none; stroke: rgba(6, 182, 212, 0.14); stroke-linecap: round; stroke-linejoin: round; }
        .air-mist {
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 34 46;
          opacity: 0.34;
          animation: airMist 1.55s linear infinite;
          transition: opacity 0.25s ease;
        }
        .air-mist.paused { animation-play-state: paused; opacity: 0.08; }
        .air-flow-grp { transition: opacity 0.25s ease; }
        .air-flow-grp.paused { opacity: 0.12; }

        .spin-rotor {
          transform-box: fill-box;
          transform-origin: center;
          animation: spin var(--fan-dur, 1.6s) linear infinite;
        }
        .spin-rotor.paused { animation-play-state: paused; }

        .pipe-outer {
          fill: none;
          stroke: var(--duct-wall);
          stroke-linecap: butt;
          stroke-linejoin: round;
        }
        .pipe-inner {
          fill: none;
          stroke: var(--duct-core);
          stroke-linecap: butt;
          stroke-linejoin: round;
        }
        .pipe-stream {
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 14 22;
          animation: streamGlide 1.85s linear infinite;
          transition: opacity 0.25s ease;
        }
        .pipe-stream.paused { animation-play-state: paused; opacity: 0.14; }

        /* SVG labels */
        .lbl-k {
          font-size: 11px;
          fill: var(--text-muted);
          letter-spacing: 0.45px;
          font-weight: 700;
        }
        .lbl-v {
          font-size: 17px;
          fill: var(--text-primary);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }
        .lbl-s {
          font-size: 11.5px;
          fill: var(--text-secondary);
          font-weight: 700;
        }

        /* PANEL (3 levels) */
        .pn-gauge-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
        }
        .pn-gauge-card {
          background: var(--bg-panel);
          border: 1.5px solid var(--stroke-chassis);
          border-radius: 12px;
          padding: 10px 10px 11px;
          text-align: center;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .pn-gauge-card:hover { border-color: #38bdf8; }
        .pn-gauge-card.aux-active {
          border-color: #f59e0b;
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.14), var(--bg-panel) 72%);
          animation: auxPulse 1.6s ease-in-out infinite;
        }
        .pn-gauge-svg {
          width: 100%;
          max-width: 162px;
          margin: 0 auto;
          display: block;
        }
        .pn-gauge-sub {
          font-size: clamp(11.5px, 0.85cqw, 13.5px);
          font-weight: 700;
          letter-spacing: 0.25px;
          color: var(--text-muted);
          font-variant-numeric: tabular-nums;
          margin-top: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pn-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 13px;
        }
        .panel-group {
          background: var(--bg-panel);
          border: 1.5px solid var(--stroke-chassis);
          border-top: 3px solid var(--grp-accent, var(--stroke-chassis));
          border-radius: 12px;
          padding: 13px 15px;
          transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .panel-group.aux-active {
          border-color: #f59e0b;
          border-top-color: #f59e0b;
          background: linear-gradient(180deg, rgba(245, 158, 11, 0.11), var(--bg-panel) 55%);
          animation: auxPulse 1.6s ease-in-out infinite;
        }
        .panel-group.alarm-active {
          border-color: #ef4444;
          border-top-color: #ef4444;
          background: linear-gradient(180deg, rgba(239, 68, 68, 0.1), var(--bg-panel) 55%);
        }
        .panel-hdr {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding-bottom: 8px;
          margin-bottom: 4px;
          border-bottom: 1px solid var(--stroke-chassis);
        }
        .panel-hdr-title {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: clamp(12.5px, 0.95cqw, 15px);
          font-weight: 700;
          letter-spacing: 0.65px;
          color: var(--text-primary);
        }
        .panel-hdr-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--grp-accent, var(--text-muted));
          flex: 0 0 auto;
        }
        .panel-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 5.5px 4px;
          border-bottom: 1px solid var(--stroke-grid);
          border-radius: 5px;
          font-size: clamp(12px, 0.95cqw, 14.5px);
          cursor: pointer;
          transition: background 0.12s ease;
        }
        .panel-row:hover { background: rgba(56, 189, 248, 0.08); }
        .panel-row:last-child { border-bottom: none; padding-bottom: 2px; }
        .pn-k {
          color: var(--text-muted);
          font-size: clamp(11.5px, 0.88cqw, 14px);
          font-weight: 700;
          letter-spacing: 0.3px;
          min-width: 0;
        }
        .pn-v-wrap {
          display: inline-flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 6px;
          text-align: right;
        }
        .pn-v {
          color: var(--text-primary);
          font-size: clamp(13.5px, 1.02cqw, 16px);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .pn-sub {
          color: var(--text-muted);
          font-size: clamp(11.5px, 0.85cqw, 13.5px);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .pn-sub.sec { color: var(--text-secondary); }
        .pn-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: clamp(11px, 0.82cqw, 13px);
          font-weight: 700;
          letter-spacing: 0.35px;
          padding: 2px 8px;
          border-radius: 6px;
          border: 1px solid var(--stroke-chassis);
          background: var(--bg-box);
          color: var(--text-secondary);
          white-space: nowrap;
          font-variant-numeric: tabular-nums;
        }
        .pn-pill.ok { background: rgba(34, 197, 94, 0.14); border-color: rgba(34, 197, 94, 0.4); color: #4ade80; }
        .cz-card.light .pn-pill.ok { color: #15803d; }
        .pn-pill.warn { background: rgba(249, 115, 22, 0.16); border-color: rgba(249, 115, 22, 0.45); color: #fb923c; }
        .cz-card.light .pn-pill.warn { color: #c2410c; }
        .pn-pill.amber { background: rgba(245, 158, 11, 0.22); border-color: #f59e0b; color: #fcd34d; }
        .cz-card.light .pn-pill.amber { color: #92400e; }
        .pn-pill.alarm { background: rgba(239, 68, 68, 0.2); border-color: rgba(239, 68, 68, 0.55); color: #f87171; }
        .cz-card.light .pn-pill.alarm { color: #b91c1c; }
        .pn-pill.info { background: rgba(6, 182, 212, 0.16); border-color: rgba(6, 182, 212, 0.45); color: #22d3ee; }
        .cz-card.light .pn-pill.info { color: #0e7490; }
        .pn-pill.muted { background: rgba(148, 163, 184, 0.12); border-color: var(--stroke-chassis); color: var(--text-muted); }

        .pn-led-bars {
          display: inline-flex;
          align-items: flex-end;
          gap: 2px;
          height: 12px;
        }
        .pn-led-bar {
          width: 4px;
          height: 100%;
          border-radius: 1.5px;
          background: var(--duct-core);
          border: 1px solid var(--stroke-chassis);
        }
        .pn-led-bar.on {
          background: #22c55e;
          border-color: #16a34a;
        }

        /* Level 3 Controls */
        .pn-ctrl-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 11px;
          margin-top: 6px;
        }
        .pn-ctrl-box {
          background: var(--bg-box);
          border: 1px solid var(--stroke-chassis);
          border-radius: 10px;
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .pn-ctrl-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .pn-ctrl-row.sep {
          padding-top: 6px;
          border-top: 1px solid var(--stroke-grid);
        }
        .pn-ctrl-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
        }
        .pn-step-grp {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .pn-step-val {
          min-width: 36px;
          text-align: center;
        }
        .pn-ctrl-btn {
          font-family: inherit;
          font-size: clamp(11.5px, 0.85cqw, 13.5px);
          font-weight: 700;
          letter-spacing: 0.3px;
          padding: 6px 10px;
          border-radius: 7px;
          border: 1px solid var(--stroke-chassis);
          background: var(--bg-panel);
          color: var(--text-primary);
          cursor: pointer;
          flex: 1 1 auto;
          transition: border-color 0.15s ease, opacity 0.15s ease;
        }
        .pn-ctrl-btn:hover:not(:disabled) { border-color: #0284c7; }
        .pn-ctrl-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .pn-ctrl-btn.step {
          flex: 0 0 auto;
          padding: 4px 10px;
          font-size: clamp(13px, 1cqw, 15px);
          line-height: 1;
        }
        .pn-sw-pill {
          font-family: inherit;
          font-size: clamp(11.5px, 0.85cqw, 13.5px);
          font-weight: 700;
          letter-spacing: 0.3px;
          padding: 6px 10px;
          border-radius: 7px;
          border: 1px solid var(--stroke-chassis);
          background: var(--bg-panel);
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .pn-sw-pill:hover { border-color: #0284c7; }
        .pn-sw-pill.on {
          background: rgba(2, 132, 199, 0.18);
          border-color: #0284c7;
          color: #38bdf8;
        }
        .cz-card.light .pn-sw-pill.on { color: #0369a1; }
        .pn-sw-pill.warn-on {
          background: rgba(245, 158, 11, 0.2);
          border-color: #f59e0b;
          color: #fcd34d;
        }
        .cz-card.light .pn-sw-pill.warn-on { color: #92400e; }

        /* Footer KPI Cards (shown in SKÅP & RÖNTGEN, hidden in PANEL) */
        .kpi-footer {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
          padding-top: 12px;
          border-top: 1px solid var(--stroke-chassis);
        }
        .stat-box {
          background: var(--bg-panel);
          border: 1.5px solid var(--stroke-chassis);
          border-radius: 10px;
          padding: 11px 13px;
          display: flex;
          justify-content: space-between;
          align-items: stretch;
          gap: 10px;
          cursor: pointer;
          transition: border-color 0.15s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .stat-box:hover { border-color: #38bdf8; }
        .stat-box.aux-active {
          border-color: #f59e0b;
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.14), var(--bg-panel) 72%);
          animation: auxPulse 1.6s ease-in-out infinite;
        }
        .stat-main { flex: 1 1 auto; min-width: 0; }
        .stat-side {
          flex: 0 0 auto;
          text-align: right;
          padding-left: 10px;
          border-left: 1px solid var(--stroke-chassis);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .stat-k {
          font-size: clamp(11px, 0.85cqw, 13.5px);
          font-weight: 700;
          color: var(--text-muted);
          letter-spacing: 0.45px;
          white-space: nowrap;
        }
        .stat-v {
          font-size: clamp(20px, 1.9cqw, 28px);
          font-weight: 700;
          margin-top: 4px;
          line-height: 1.1;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .stat-side-v {
          font-size: clamp(14.5px, 1.2cqw, 18.5px);
          font-weight: 700;
          color: var(--text-secondary);
          margin-top: 5px;
          line-height: 1.15;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .stat-side-v.accent { color: var(--cop-color); }

        /* Compact Collapsible Alarm Log */
        .alarm-log-box {
          background: var(--bg-panel);
          border: 1.5px solid var(--stroke-chassis);
          border-radius: 11px;
          padding: 9px 13px;
        }
        .alarm-log-hdr {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .alarm-log-hdr-left {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 10px;
          min-width: 0;
          font-size: clamp(12px, 0.9cqw, 14.5px);
        }
        .alarm-log-title {
          font-weight: 700;
          letter-spacing: 0.6px;
          color: var(--text-muted);
          cursor: pointer;
          white-space: nowrap;
        }
        .alarm-log-title:hover { color: var(--text-primary); }
        .alarm-filter-pill {
          font-size: clamp(11.5px, 0.85cqw, 13.5px);
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 6px;
          background: rgba(34, 197, 94, 0.12);
          border: 1px solid rgba(34, 197, 94, 0.3);
          color: var(--cop-color);
          cursor: pointer;
          white-space: nowrap;
        }
        .alarm-latest-inline {
          color: var(--text-secondary);
          font-size: clamp(12px, 0.9cqw, 14.5px);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          min-width: 0;
          max-width: 100%;
        }
        .alarm-toggle-btn {
          font-family: inherit;
          font-size: clamp(11.5px, 0.85cqw, 13.5px);
          font-weight: 700;
          letter-spacing: 0.4px;
          padding: 4px 10px;
          border-radius: 6px;
          border: 1px solid var(--stroke-chassis);
          background: transparent;
          color: var(--text-secondary);
          cursor: pointer;
          white-space: nowrap;
        }
        .alarm-toggle-btn:hover { border-color: #0284c7; color: var(--text-primary); }
        .alarm-log-list {
          display: none;
          flex-direction: column;
          gap: 4px;
          margin-top: 8px;
          padding-top: 8px;
          border-top: 1px solid var(--stroke-chassis);
        }
        .alarm-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 3px 6px;
          border-radius: 6px;
          font-size: clamp(12px, 0.9cqw, 14.5px);
          cursor: pointer;
        }
        .alarm-row:hover { background: rgba(56, 189, 248, 0.08); }
        .alarm-ts { color: var(--text-muted); font-weight: 600; white-space: nowrap; flex: 0 0 auto; }
        .alarm-pill {
          flex: 0 0 auto;
          min-width: 58px;
          text-align: center;
          font-size: clamp(10.5px, 0.78cqw, 12px);
          font-weight: 700;
          letter-spacing: 0.45px;
          padding: 2px 6px;
          border-radius: 5px;
          border: 1px solid transparent;
        }
        .alarm-pill.alarm { background: rgba(239, 68, 68, 0.2); color: #f87171; border-color: rgba(239, 68, 68, 0.45); }
        .alarm-pill.warn { background: rgba(245, 158, 11, 0.2); color: #fbbf24; border-color: rgba(251, 191, 36, 0.45); }
        .alarm-pill.ack { background: rgba(56, 189, 248, 0.16); color: #38bdf8; border-color: rgba(56, 189, 248, 0.4); }
        .alarm-pill.ok { background: rgba(34, 197, 94, 0.16); color: #4ade80; border-color: rgba(74, 222, 128, 0.4); }
        .alarm-pill.week { background: rgba(6, 182, 212, 0.16); color: #22d3ee; border-color: rgba(34, 211, 238, 0.4); }
        .alarm-pill.sys { background: rgba(148, 163, 184, 0.14); color: var(--text-muted); border-color: var(--stroke-chassis); }
        .cz-card.light .alarm-pill.alarm { color: #b91c1c; }
        .cz-card.light .alarm-pill.warn { color: #b45309; }
        .cz-card.light .alarm-pill.ack { color: #0284c7; }
        .cz-card.light .alarm-pill.ok { color: #15803d; }
        .cz-card.light .alarm-pill.week { color: #0e7490; }
        .alarm-txt { color: var(--text-secondary); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .alarm-empty { font-size: clamp(12px, 0.9cqw, 14.5px); color: var(--text-muted); padding: 3px 6px; font-style: italic; }

        /* System Strip */
        .sys-strip {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 6px 14px;
          padding-top: 10px;
          border-top: 1px solid var(--stroke-chassis);
          font-size: clamp(11.5px, 0.85cqw, 13.5px);
          color: var(--text-muted);
          letter-spacing: 0.4px;
          min-width: 0;
          max-width: 100%;
        }
        .sys-items {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 4px 14px;
          min-width: 0;
          max-width: 100%;
        }
        .sys-item {
          cursor: pointer;
          padding: 2px 4px;
          border-radius: 4px;
          white-space: nowrap;
        }
        .sys-item:hover { background: rgba(56, 189, 248, 0.1); color: var(--text-primary); }
        .sys-item strong { color: var(--text-secondary); font-weight: 700; }
        .sys-ver { font-weight: 700; white-space: nowrap; }

        /* Responsive (@container measures card width, not viewport width) */
        @container czcard (max-width: 860px) {
          .kpi-footer { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .pn-gauge-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .pn-ctrl-grid { grid-template-columns: 1fr; }
        }
        @container czcard (max-width: 680px) {
          .pn-cards-grid { grid-template-columns: 1fr; }
          .sys-item { white-space: normal; overflow-wrap: anywhere; max-width: 100%; line-height: 1.35; }
          .pn-v-wrap { min-width: 0; max-width: 100%; }
          .pn-v, .pn-sub { white-space: normal; overflow-wrap: anywhere; }
        }
        @container czcard (max-width: 560px) {
          .cz-card { padding: 12px; gap: 10px; }
          .header { gap: 8px; }
          .hdr-right { width: 100%; justify-content: space-between; gap: 6px; }
          .hero-top { gap: 8px 10px; }
          .hero-pills {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 4px;
          }
          .sub-pill { justify-content: center; padding: 4px 5px; font-size: 9.5px; }
          .m24-items { gap: 2px 8px; font-size: 10px; }
          .cz-tooltip {
            width: calc(100% - 24px);
            max-width: calc(100% - 24px);
            font-size: 12.5px;
          }
        }
        @container czcard (max-width: 405px) {
          .cmp-top { grid-template-columns: 1fr; }
          .cmp-cab-box {
            flex-direction: row;
            justify-content: space-between;
            padding: 6px 12px;
          }
          .cmp-cab-box svg { width: 68px; }
          .hero-pills { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cmp-sensor-grid { grid-template-columns: 1fr; }
        }
      </style>

      <ha-card class="cz-card" data-variant="cabinet" data-mode="idle">
        <div class="cz-tooltip" id="cz-tooltip">
          <div class="tip-title" id="tip-title"></div>
          <div class="tip-desc" id="tip-desc"></div>
          <div class="tip-good" id="tip-good"></div>
          <div class="tip-bad" id="tip-bad"></div>
          <div class="tip-trend" id="tip-trend"></div>
        </div>

        <!-- 1. Header -->
        <div class="header">
          <div class="title-wrap">
            <span class="title" id="hdr-title">COMFORTZONE EX50</span>
            <span class="subtitle">FRÅNLUFTSVÄRMEPUMP</span>
          </div>
          <div class="hdr-right">
            <div class="switcher" aria-label="Vyväljare">
              <button type="button" class="sw-btn" data-var="cutaway">RÖNTGEN</button>
              <button type="button" class="sw-btn active" data-var="cabinet">SKÅP</button>
              <button type="button" class="sw-btn" data-var="compact">KOMPAKT</button>
              <button type="button" class="sw-btn" data-var="hud">PANEL</button>
            </div>
            <button type="button" id="btn-theme" class="theme-btn" title="Växlar tema: AUTO (följer Home Assistant), MÖRK, LJUS">
              <span id="theme-icon" class="theme-icon"></span>
              <span id="theme-label">AUTO</span>
            </button>
            <span class="badge" id="b-filter" data-ent="sensor:filterbyte_dagar" data-tip="filter">FILTER: --</span>
            <span class="badge ok" id="b-alarm" data-tip="alarm">LARM: OK</span>
          </div>
        </div>

        <!-- 2. Mode Hero Bar + 24h driftlägesfördelning -->
        <div class="mode-hero" id="mode-hero" data-ent="sensor:driftlage" data-tip="mode">
          <div class="hero-top">
            <div class="hero-left">
              <div class="mode-icon-box" id="hero-icon"></div>
              <div class="hero-meta">
                <div class="hero-title-row">
                  <span class="pulse-dot paused" id="hero-dot"></span>
                  <span class="hero-title" id="hero-title">VILA</span>
                </div>
                <div class="hero-sub" id="hero-sub">Läser driftstatus från EX50...</div>
              </div>
            </div>
            <div class="hero-pills">
              <span class="sub-pill floor" id="pill-floor" data-ent="sensor:framledning" data-tip="supply" style="--pill-fg:#c2410c;--pill-bg:rgba(249,115,22,0.16);--pill-border:rgba(249,115,22,0.5)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M8 20c0-3 2-4 2-7s-2-4-2-7M14 20c0-3 2-4 2-7s-2-4-2-7"/></svg>
                GOLV
              </span>
              <span class="sub-pill dhw" id="pill-dhw" data-ent="sensor:varmvatten" data-tip="hw" style="--pill-fg:#dc2626;--pill-bg:rgba(239,68,68,0.16);--pill-border:rgba(239,68,68,0.5)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3s6 7.2 6 11.5a6 6 0 1 1-12 0C6 10.2 12 3 12 3z"/></svg>
                VV
              </span>
              <span class="sub-pill defrost" id="pill-defrost" data-ent="binary_sensor:avfrostning" data-tip="defrost" style="--pill-fg:#0891b2;--pill-bg:rgba(6,182,212,0.16);--pill-border:rgba(6,182,212,0.5)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/></svg>
                AVFROST
              </span>
              <span class="sub-pill" id="pill-aux" data-ent="sensor:tillskottsel" data-tip="aux" style="--pill-fg:#d97706;--pill-bg:rgba(245,158,11,0.2);--pill-border:rgba(245,158,11,0.55)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>
                <span id="pill-aux-lbl">ELPATRON</span>
              </span>
            </div>
          </div>
          <div class="mode-24h" id="mode-24h" data-ent="sensor:driftlage" data-tip="mode_24h">
            <div class="m24-bar-row">
              <span class="m24-title">DRIFT 24H</span>
              <div class="m24-bar">
                <div class="m24-seg heating" id="m24-seg-heating" style="width:0%"></div>
                <div class="m24-seg dhw" id="m24-seg-dhw" style="width:0%"></div>
                <div class="m24-seg defrost" id="m24-seg-defrost" style="width:0%"></div>
                <div class="m24-seg aux" id="m24-seg-aux" style="width:0%"></div>
                <div class="m24-seg idle" id="m24-seg-idle" style="width:100%"></div>
              </div>
              <span class="m24-status" id="m24-status">LIVE</span>
            </div>
            <div class="m24-legend" id="m24-legend">
              <div class="m24-items">
                <span class="m24-item"><span class="m24-dot heating"></span><span class="m24-lbl" id="m24-txt-heating">GOLV 0%</span></span>
                <span class="m24-item"><span class="m24-dot dhw"></span><span class="m24-lbl" id="m24-txt-dhw">VV 0%</span></span>
                <span class="m24-item"><span class="m24-dot defrost"></span><span class="m24-lbl" id="m24-txt-defrost">AVFROST 0%</span></span>
                <span class="m24-item"><span class="m24-dot aux"></span><span class="m24-lbl" id="m24-txt-aux">ELPATRON 0%</span></span>
                <span class="m24-item"><span class="m24-dot idle"></span><span class="m24-lbl" id="m24-txt-idle">VILA 0%</span></span>
              </div>
            </div>
          </div>
        </div>

        <!-- ==================== VY 1: RÖNTGEN ==================== -->
        <div class="view-pane view-cutaway">
          <svg viewBox="0 0 900 478" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="xrGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--stroke-grid)" stroke-width="1"/>
              </pattern>
              <linearGradient id="xrCabBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="var(--cab-outer-top)"/>
                <stop offset="100%" stop-color="var(--cab-outer-bot)"/>
              </linearGradient>
              <linearGradient id="xrDhwGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ef4444" stop-opacity="0.92"/>
                <stop offset="58%" stop-color="#f97316" stop-opacity="0.65"/>
                <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.55"/>
              </linearGradient>
              <linearGradient id="xrCoilGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.55"/>
                <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.65"/>
              </linearGradient>
              <radialGradient id="xrAmbient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" id="xr-glow-stop" stop-color="#22c55e" stop-opacity="0.26"/>
                <stop offset="65%" id="xr-glow-mid" stop-color="#22c55e" stop-opacity="0.06"/>
                <stop offset="100%" stop-color="#22c55e" stop-opacity="0"/>
              </radialGradient>
              <filter id="xrBoxShadow" x="-10%" y="-10%" width="120%" height="130%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.1"/>
              </filter>
              <filter id="xrAirBlur" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="2.2"/>
              </filter>
              <filter id="xrAuxGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5"/>
              </filter>
            </defs>

            <rect x="4" y="4" width="892" height="470" rx="12" fill="url(#xrGrid)"/>
            <ellipse cx="450" cy="261" rx="185" ry="205" fill="url(#xrAmbient)" id="xr-ambient-halo"/>

            <!-- Yttre luftkanaler -->
            <path d="M 192 98 L 216 98 A 24 24 0 0 0 240 74 L 240 40 A 24 24 0 0 1 264 16 L 505 16 A 24 24 0 0 1 529 40 L 529 64" class="pipe-outer" stroke-width="18"/>
            <path d="M 192 98 L 216 98 A 24 24 0 0 0 240 74 L 240 40 A 24 24 0 0 1 264 16 L 505 16 A 24 24 0 0 1 529 40 L 529 64" class="pipe-inner" stroke-width="12"/>
            <path d="M 192 98 L 216 98 A 24 24 0 0 0 240 74 L 240 40 A 24 24 0 0 1 264 16 L 505 16 A 24 24 0 0 1 529 40 L 529 64" class="air-duct-warm" stroke-width="12"/>
            <path d="M 192 98 L 216 98 A 24 24 0 0 0 240 74 L 240 40 A 24 24 0 0 1 264 16 L 505 16 A 24 24 0 0 1 529 40 L 529 64" id="xr-air-in-mist" class="air-mist" stroke="#f59e0b" stroke-width="6" filter="url(#xrAirBlur)"/>
            <g id="xr-air-in-chevrons" class="air-flow-grp" fill="none" stroke="#d97706" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 192 98 L 216 98 A 24 24 0 0 0 240 74 L 240 40 A 24 24 0 0 1 264 16 L 505 16 A 24 24 0 0 1 529 40 L 529 64" dur="7.2s" begin="0s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 192 98 L 216 98 A 24 24 0 0 0 240 74 L 240 40 A 24 24 0 0 1 264 16 L 505 16 A 24 24 0 0 1 529 40 L 529 64" dur="7.2s" begin="-1.44s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 192 98 L 216 98 A 24 24 0 0 0 240 74 L 240 40 A 24 24 0 0 1 264 16 L 505 16 A 24 24 0 0 1 529 40 L 529 64" dur="7.2s" begin="-2.88s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 192 98 L 216 98 A 24 24 0 0 0 240 74 L 240 40 A 24 24 0 0 1 264 16 L 505 16 A 24 24 0 0 1 529 40 L 529 64" dur="7.2s" begin="-4.32s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 192 98 L 216 98 A 24 24 0 0 0 240 74 L 240 40 A 24 24 0 0 1 264 16 L 505 16 A 24 24 0 0 1 529 40 L 529 64" dur="7.2s" begin="-5.76s" repeatCount="indefinite" rotate="auto"/></path>
            </g>

            <path d="M 369 64 L 369 62 A 20 20 0 0 0 349 42 L 300 42 A 24 24 0 0 0 276 66 L 276 257 A 24 24 0 0 1 252 281 L 192 281" class="pipe-outer" stroke-width="18"/>
            <path d="M 369 64 L 369 62 A 20 20 0 0 0 349 42 L 300 42 A 24 24 0 0 0 276 66 L 276 257 A 24 24 0 0 1 252 281 L 192 281" class="pipe-inner" stroke-width="12"/>
            <path d="M 369 64 L 369 62 A 20 20 0 0 0 349 42 L 300 42 A 24 24 0 0 0 276 66 L 276 257 A 24 24 0 0 1 252 281 L 192 281" class="air-duct-cool" stroke-width="12"/>
            <path d="M 369 64 L 369 62 A 20 20 0 0 0 349 42 L 300 42 A 24 24 0 0 0 276 66 L 276 257 A 24 24 0 0 1 252 281 L 192 281" id="xr-air-out-mist" class="air-mist" stroke="#06b6d4" stroke-width="6" filter="url(#xrAirBlur)"/>
            <g id="xr-air-out-chevrons" class="air-flow-grp" fill="none" stroke="#0891b2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 369 64 L 369 62 A 20 20 0 0 0 349 42 L 300 42 A 24 24 0 0 0 276 66 L 276 257 A 24 24 0 0 1 252 281 L 192 281" dur="7.2s" begin="0s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 369 64 L 369 62 A 20 20 0 0 0 349 42 L 300 42 A 24 24 0 0 0 276 66 L 276 257 A 24 24 0 0 1 252 281 L 192 281" dur="7.2s" begin="-1.44s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 369 64 L 369 62 A 20 20 0 0 0 349 42 L 300 42 A 24 24 0 0 0 276 66 L 276 257 A 24 24 0 0 1 252 281 L 192 281" dur="7.2s" begin="-2.88s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 369 64 L 369 62 A 20 20 0 0 0 349 42 L 300 42 A 24 24 0 0 0 276 66 L 276 257 A 24 24 0 0 1 252 281 L 192 281" dur="7.2s" begin="-4.32s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -5 -3.5 L -1 0 L -5 3.5 M 0 -3.5 L 4 0 L 0 3.5"><animateMotion path="M 369 64 L 369 62 A 20 20 0 0 0 349 42 L 300 42 A 24 24 0 0 0 276 66 L 276 257 A 24 24 0 0 1 252 281 L 192 281" dur="7.2s" begin="-5.76s" repeatCount="indefinite" rotate="auto"/></path>
            </g>

            <g transform="translate(0, 16)">
              <path d="M 598 310 L 640 310 L 640 263 L 708 263" class="pipe-outer" stroke-width="15"/>
              <path d="M 598 310 L 640 310 L 640 263 L 708 263" class="pipe-inner" stroke-width="10"/>
              <path d="M 598 310 L 640 310 L 640 263 L 708 263" id="xr-flow-sup" class="pipe-stream paused" stroke="#f97316" stroke-width="4"/>

              <path d="M 708 380 L 556 380" class="pipe-outer" stroke-width="15"/>
              <path d="M 708 380 L 556 380" class="pipe-inner" stroke-width="10"/>
              <path d="M 708 380 L 556 380" id="xr-flow-ret" class="pipe-stream paused" stroke="#3b82f6" stroke-width="4"/>

              <g filter="url(#xrBoxShadow)">
                <rect x="312" y="434" width="276" height="10" rx="2" fill="#1e293b"/>
                <rect x="352" y="40" width="34" height="15" rx="3" fill="#94a3b8" stroke="#64748b" stroke-width="1.5"/>
                <rect x="512" y="40" width="34" height="15" rx="3" fill="#94a3b8" stroke="#64748b" stroke-width="1.5"/>
                <rect x="302" y="54" width="296" height="382" rx="10" fill="url(#xrCabBody)" stroke="var(--cab-stroke)" stroke-width="2.5"/>
                <rect x="316" y="68" width="268" height="354" rx="7" fill="var(--cab-inner)" stroke="var(--stroke-chassis)" stroke-width="1.5"/>
                <line x1="316" y1="296" x2="584" y2="296" stroke="var(--cab-stroke)" stroke-width="2"/>
                <line x1="432" y1="68" x2="432" y2="296" stroke="var(--stroke-chassis)" stroke-width="1.5" stroke-dasharray="5 4"/>
              </g>

              <path d="M 529 54 L 529 65 Q 529 75 519 75 L 396 75 Q 386 75 386 85 L 386 174" class="pipe-outer" stroke-width="8"/>
              <path d="M 529 54 L 529 65 Q 529 75 519 75 L 396 75 Q 386 75 386 85 L 386 174" class="air-duct-warm" stroke-width="6"/>
              <path d="M 529 54 L 529 65 Q 529 75 519 75 L 396 75 Q 386 75 386 85 L 386 174" id="xr-air-in-int" class="air-mist" stroke="#f59e0b" stroke-width="4" filter="url(#xrAirBlur)"/>
              <g id="xr-air-in-int-chevrons" class="air-flow-grp" fill="none" stroke="#d97706" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
                <path d="M -3 -2.2 L 1 0 L -3 2.2"><animateMotion path="M 529 54 L 529 65 Q 529 75 519 75 L 396 75 Q 386 75 386 85 L 386 174" dur="5.0s" begin="0s" repeatCount="indefinite" rotate="auto"/></path>
                <path d="M -3 -2.2 L 1 0 L -3 2.2"><animateMotion path="M 529 54 L 529 65 Q 529 75 519 75 L 396 75 Q 386 75 386 85 L 386 174" dur="5.0s" begin="-1.67s" repeatCount="indefinite" rotate="auto"/></path>
                <path d="M -3 -2.2 L 1 0 L -3 2.2"><animateMotion path="M 529 54 L 529 65 Q 529 75 519 75 L 396 75 Q 386 75 386 85 L 386 174" dur="5.0s" begin="-3.33s" repeatCount="indefinite" rotate="auto"/></path>
              </g>

              <path d="M 350 236 L 350 252 Q 350 262 340 262 L 334 262 Q 324 262 324 252 L 324 85 Q 324 75 334 75 L 359 75 Q 369 75 369 65 L 369 54" class="pipe-outer" stroke-width="8"/>
              <path d="M 350 236 L 350 252 Q 350 262 340 262 L 334 262 Q 324 262 324 252 L 324 85 Q 324 75 334 75 L 359 75 Q 369 75 369 65 L 369 54" class="air-duct-cool" stroke-width="6"/>
              <path d="M 350 236 L 350 252 Q 350 262 340 262 L 334 262 Q 324 262 324 252 L 324 85 Q 324 75 334 75 L 359 75 Q 369 75 369 65 L 369 54" id="xr-air-out-int" class="air-mist" stroke="#06b6d4" stroke-width="4" filter="url(#xrAirBlur)"/>
              <g id="xr-air-out-int-chevrons" class="air-flow-grp" fill="none" stroke="#0891b2" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
                <path d="M -3 -2.2 L 1 0 L -3 2.2"><animateMotion path="M 350 236 L 350 252 Q 350 262 340 262 L 334 262 Q 324 262 324 252 L 324 85 Q 324 75 334 75 L 359 75 Q 369 75 369 65 L 369 54" dur="5.0s" begin="0s" repeatCount="indefinite" rotate="auto"/></path>
                <path d="M -3 -2.2 L 1 0 L -3 2.2"><animateMotion path="M 350 236 L 350 252 Q 350 262 340 262 L 334 262 Q 324 262 324 252 L 324 85 Q 324 75 334 75 L 359 75 Q 369 75 369 65 L 369 54" dur="5.0s" begin="-1.67s" repeatCount="indefinite" rotate="auto"/></path>
                <path d="M -3 -2.2 L 1 0 L -3 2.2"><animateMotion path="M 350 236 L 350 252 Q 350 262 340 262 L 334 262 Q 324 262 324 252 L 324 85 Q 324 75 334 75 L 359 75 Q 369 75 369 65 L 369 54" dur="5.0s" begin="-3.33s" repeatCount="indefinite" rotate="auto"/></path>
              </g>

              <g class="clickable" data-ent="sensor:driftlage" data-tip="mode">
                <rect x="424" y="32" width="52" height="32" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
                <text x="450" y="44" text-anchor="middle" style="font-size:8.5px;fill:#86efac;font-weight:700">EX50</text>
                <rect x="448.5" y="48" width="3" height="13" rx="1.5" id="xr-led" class="led-strip" fill="#22c55e"/>
              </g>

              <g class="clickable" data-ent="sensor:flakthastighet" data-tip="fan">
                <circle cx="368" cy="130" r="28" fill="var(--bg-box)" stroke="#64748b" stroke-width="2"/>
                <g id="xr-fan-rotor" class="spin-rotor">
                  <circle cx="368" cy="130" r="5" fill="#0284c7"/>
                  <path d="M368 125 C376 108, 390 113, 380 128 Z" fill="#38bdf8"/>
                  <path d="M373 130 C390 138, 385 152, 370 142 Z" fill="#38bdf8"/>
                  <path d="M368 135 C360 152, 346 147, 356 132 Z" fill="#38bdf8"/>
                  <path d="M363 130 C346 122, 351 108, 366 118 Z" fill="#38bdf8"/>
                </g>
              </g>

              <g class="clickable" data-ent="sensor:filterbyte_dagar" data-tip="filter">
                <rect id="xr-filter-box" x="332" y="90" width="72" height="8" rx="3" fill="var(--bg-box)" stroke="#22c55e" stroke-width="1.4"/>
                <path d="M336 90 L342 98 L348 90 L354 98 L360 90 L366 98 L372 90 L378 98 L384 90 L390 98 L396 90" fill="none" stroke="#64748b" stroke-width="1"/>
              </g>

              <path d="M 388 236 L 388 360 L 394 360" class="pipe-outer" stroke-width="8"/>
              <path d="M 388 236 L 388 360 L 394 360" id="xr-ref-cold" class="pipe-stream paused" stroke="#38bdf8" stroke-width="3"/>

              <g class="clickable" data-ent="sensor:forangare" data-tip="evap">
                <rect x="330" y="174" width="76" height="62" rx="6" fill="url(#xrCoilGrad)" stroke="#0ea5e9" stroke-width="1.6"/>
                <path d="M336 186 H400 M336 197 H400 M336 208 H400 M336 219 H400 M336 228 H400" stroke="#e0f2fe" stroke-width="1.4" stroke-opacity="0.75"/>
                <text x="368" y="252" text-anchor="middle" class="lbl-k">FÖRÅNG</text>
              </g>

              <g class="clickable" data-ent="sensor:varmvatten" data-tip="hw">
                <rect class="hover-target" id="xr-hw-shell" x="454" y="82" width="106" height="202" rx="38" fill="var(--bg-box)" stroke="#64748b" stroke-width="2"/>
                <rect x="460" y="88" width="94" height="190" rx="34" fill="url(#xrDhwGrad)"/>
                <text x="507" y="132" text-anchor="middle" class="lbl-k" id="xr-hw-lbl" style="fill:#ffffff">VARMVATTEN</text>
                <text x="507" y="156" text-anchor="middle" class="lbl-v" id="xr-hw" style="fill:#ffffff">-- °C</text>
                <text x="507" y="174" text-anchor="middle" id="xr-hw-target" style="font-size:10px;fill:rgba(255,255,255,0.92);font-weight:700;letter-spacing:0.4px">BÖRV: -- °C</text>
                <text x="507" y="189" text-anchor="middle" id="xr-hw-extra" style="font-size:9.5px;fill:rgba(255,255,255,0.85);font-weight:700;letter-spacing:0.4px">PRIO: --</text>
                <path d="M 554 210 H 506 C 497 210, 497 220, 506 220 H 538 C 545 220, 545 230, 538 230 H 506"
                      id="xr-aux-coil-halo" class="aux-coil-halo" fill="none" stroke="#f59e0b" stroke-width="9" stroke-linecap="round" filter="url(#xrAuxGlow)" opacity="0"/>
                <path d="M 554 210 H 506 C 497 210, 497 220, 506 220 H 538 C 545 220, 545 230, 538 230 H 506"
                      id="xr-aux-coil" fill="none" stroke="#e2e8f0" stroke-opacity="0.65" stroke-width="3.2" stroke-linecap="round"/>
                <g id="xr-tr-varmvatten" transform="translate(546, 150)" opacity="0">
                  <circle id="xr-tr-varmvatten-c" r="8" fill="rgba(15,23,42,0.58)" stroke="rgba(255,255,255,0.4)" stroke-width="1.2"/>
                  <path id="xr-tr-varmvatten-a" d="" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
              </g>

              <path id="xr-aux-wire" d="M 554 218 L 620 218 L 620 145 L 708 145" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 3"/>

              <path d="M 472 360 L 502 360" class="pipe-outer" stroke-width="8"/>
              <path d="M 472 360 L 502 360" id="xr-ref-hot" class="pipe-stream paused" stroke="#f97316" stroke-width="3"/>

              <path d="M 548 336 L 568 336 L 568 310" class="pipe-outer" stroke-width="8"/>
              <path d="M 548 336 L 568 336 L 568 310" id="xr-hyd-internal" class="pipe-stream paused" stroke="#fb923c" stroke-width="3"/>

              <path d="M 568 310 L 598 310" class="pipe-outer" stroke-width="8"/>
              <path d="M 568 310 L 598 310" id="xr-hyd-floor" class="pipe-stream paused" stroke="#fb923c" stroke-width="3"/>

              <path d="M 568 310 L 568 256 L 484 256 C 476 256, 476 268, 484 268 L 525 268 L 525 322" class="pipe-outer" stroke-width="7"/>
              <path d="M 568 310 L 568 256 L 484 256 C 476 256, 476 268, 484 268 L 525 268 L 525 322" id="xr-flow-dhw" class="pipe-stream paused" stroke="#ef4444" stroke-width="3"/>

              <g class="clickable" data-ent="binary_sensor:vaxelventil_varmvatten" data-tip="hw_priority">
                <circle cx="568" cy="310" r="7" fill="var(--bg-box)" stroke="var(--cab-stroke)" stroke-width="1.8"/>
                <circle cx="568" cy="310" r="3.2" id="xr-valve-dot" fill="#64748b"/>
              </g>

              <g class="clickable" data-ent="sensor:kompressor" data-tip="comp">
                <rect class="hover-target" x="390" y="308" width="84" height="100" rx="26" fill="var(--bg-box)" stroke="#64748b" stroke-width="2.2" id="xr-comp-shell"/>
                <rect x="388" y="402" width="88" height="8" rx="3" fill="#475569"/>
                <text x="432" y="336" text-anchor="middle" class="lbl-k">KOMPR</text>
                <text x="432" y="362" text-anchor="middle" class="lbl-v" id="xr-hz">0.0 Hz</text>
                <text x="432" y="384" text-anchor="middle" class="lbl-s" id="xr-comp-status">VILA</text>
              </g>

              <g class="clickable" data-ent="sensor:varmevaxlare_ut" data-tip="hot_gas">
                <rect class="hover-target" x="502" y="322" width="46" height="76" rx="5" fill="var(--bg-box)" stroke="#fb923c" stroke-width="1.8"/>
                <path d="M511 329 V391 M520 329 V391 M529 329 V391 M538 329 V391" stroke="#fdba74" stroke-width="1.3" stroke-opacity="0.75"/>
                <text x="525" y="412" text-anchor="middle" class="lbl-k">VVX</text>
              </g>

              <!-- Vänster kolumn (0 dubbletter mot KPI-bottenrad) -->
              <g class="clickable" filter="url(#xrBoxShadow)" data-ent="sensor:franluft" data-tip="extract">
                <rect class="hover-target" x="20" y="46" width="172" height="74" rx="9" fill="var(--bg-box)" stroke="#f59e0b" stroke-width="1.6"/>
                <text x="32" y="66" class="lbl-k">FRÅNLUFT (IN)</text>
                <text x="32" y="90" class="lbl-v" id="xr-extract">-- °C</text>
                <text x="32" y="109" class="lbl-s" id="xr-room-target">BÖRVÄRDE: -- °C</text>
                <g id="xr-tr-franluft" transform="translate(174, 83)" opacity="0">
                  <circle id="xr-tr-franluft-c" r="9.5" fill="rgba(249,115,22,0.16)" stroke="rgba(249,115,22,0.55)" stroke-width="1.2"/>
                  <path id="xr-tr-franluft-a" d="" fill="none" stroke="#f97316" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
              </g>
              <g class="clickable" filter="url(#xrBoxShadow)" data-ent="sensor:flakthastighet" data-tip="fan">
                <rect class="hover-target" x="20" y="138" width="172" height="70" rx="9" fill="var(--bg-box)" stroke="#0ea5e9" stroke-width="1.5"/>
                <text x="32" y="158" class="lbl-k">FRÅNLUFTSFLÄKT</text>
                <text x="32" y="182" class="lbl-v" id="xr-fan">-- %</text>
                <text x="32" y="199" class="lbl-s" id="xr-fan-mode">LÄGE: --</text>
                <circle cx="164" cy="173" r="16" fill="none" stroke="#0ea5e9" stroke-width="1.4" stroke-opacity="0.35"/>
                <g id="xr-card-fan-rotor" class="spin-rotor">
                  <circle cx="164" cy="173" r="2.8" fill="#0284c7"/>
                  <path d="M164 170 C168 160, 176 163, 170 172 Z" fill="#38bdf8"/>
                  <path d="M167 173 C177 177, 174 185, 165 179 Z" fill="#38bdf8"/>
                  <path d="M164 176 C160 186, 152 183, 158 174 Z" fill="#38bdf8"/>
                  <path d="M161 173 C151 169, 154 161, 163 167 Z" fill="#38bdf8"/>
                </g>
              </g>
              <g class="clickable" filter="url(#xrBoxShadow)" data-ent="sensor:avluft" data-tip="exhaust">
                <rect class="hover-target" x="20" y="230" width="172" height="70" rx="9" fill="var(--bg-box)" stroke="#06b6d4" stroke-width="1.6"/>
                <text x="32" y="252" class="lbl-k">AVLUFT (UT)</text>
                <text x="32" y="278" class="lbl-v" id="xr-exhaust">-- °C</text>
                <g id="xr-tr-avluft" transform="translate(174, 265)" opacity="0">
                  <circle id="xr-tr-avluft-c" r="9.5" fill="rgba(2,132,199,0.16)" stroke="rgba(2,132,199,0.55)" stroke-width="1.2"/>
                  <path id="xr-tr-avluft-a" d="" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
              </g>
              <g class="clickable" filter="url(#xrBoxShadow)" data-ent="sensor:utetemperatur" data-tip="outdoor">
                <rect class="hover-target" x="20" y="330" width="172" height="70" rx="9" fill="var(--bg-box)" stroke="var(--cab-stroke)" stroke-width="1.4"/>
                <text x="32" y="352" class="lbl-k">UTETEMPERATUR</text>
                <text x="32" y="378" class="lbl-v" id="xr-outdoor">-- °C</text>
                <g id="xr-tr-utetemperatur" transform="translate(174, 365)" opacity="0">
                  <circle id="xr-tr-utetemperatur-c" r="9.5" fill="rgba(2,132,199,0.16)" stroke="rgba(2,132,199,0.55)" stroke-width="1.2"/>
                  <path id="xr-tr-utetemperatur-a" d="" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
              </g>

              <!-- Höger kolumn (Värmebärare Fram & Retur samlade över/under varandra) -->
              <g class="clickable" filter="url(#xrBoxShadow)" data-ent="sensor:tillskottsel" data-tip="aux">
                <rect class="hover-target" id="xr-aux-box" x="708" y="108" width="172" height="74" rx="9" fill="var(--bg-box)" stroke="var(--cab-stroke)" stroke-width="1.4"/>
                <text x="720" y="128" class="lbl-k">ELPATRON (TILLSKOTT)</text>
                <text x="720" y="152" class="lbl-v" id="xr-aux">0 W</text>
                <text x="720" y="171" class="lbl-s" id="xr-hotgas">HETGAS: -- °C</text>
                <g id="xr-aux-bolt-badge" opacity="0.32" style="transition: opacity 0.2s ease">
                  <circle cx="854" cy="151" r="14" id="xr-aux-bolt-ring" fill="rgba(148,163,184,0.14)" stroke="var(--cab-stroke)" stroke-width="1.4"/>
                  <path d="M 855.5 142 L 848.5 152 H 853.8 L 852.5 160 L 859.5 150 H 854.2 Z" id="xr-aux-bolt-icon" fill="var(--text-muted)"/>
                </g>
              </g>
              <g class="clickable" filter="url(#xrBoxShadow)" data-ent="sensor:framledning" data-tip="supply">
                <rect class="hover-target" x="708" y="226" width="172" height="74" rx="9" fill="var(--bg-box)" stroke="#f97316" stroke-width="1.6"/>
                <text x="720" y="246" class="lbl-k" id="xr-sup-lbl">VÄRMEBÄRARE FRAM</text>
                <text x="720" y="270" class="lbl-v" id="xr-supply">-- °C</text>
                <text x="720" y="289" class="lbl-s" id="xr-target">BÖRVÄRDE: -- °C</text>
                <g id="xr-tr-framledning" transform="translate(862, 284)" opacity="0">
                  <circle id="xr-tr-framledning-c" r="9.5" fill="rgba(249,115,22,0.16)" stroke="rgba(249,115,22,0.55)" stroke-width="1.2"/>
                  <path id="xr-tr-framledning-a" d="" fill="none" stroke="#f97316" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
              </g>
              <g class="clickable" data-special="curve" data-tip="curve">
                <rect x="798" y="255" width="76" height="20" fill="transparent"/>
                <text x="868" y="270" text-anchor="end" class="lbl-k" id="xr-curve">KURVA --</text>
              </g>
              <g class="clickable" filter="url(#xrBoxShadow)" data-ent="sensor:retur" data-tip="return_temp">
                <rect class="hover-target" x="708" y="344" width="172" height="74" rx="9" fill="var(--bg-box)" stroke="#3b82f6" stroke-width="1.6"/>
                <text x="720" y="364" class="lbl-k" id="xr-ret-lbl">VÄRMEBÄRARE RETUR</text>
                <text x="720" y="388" class="lbl-v" id="xr-return">-- °C</text>
                <text x="720" y="407" class="lbl-s" id="xr-dt">VÄRME ΔT: -- °C</text>
                <g id="xr-tr-retur" transform="translate(862, 381)" opacity="0">
                  <circle id="xr-tr-retur-c" r="9.5" fill="rgba(2,132,199,0.16)" stroke="rgba(2,132,199,0.55)" stroke-width="1.2"/>
                  <path id="xr-tr-retur-a" d="" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
              </g>
            </g>
          </svg>
        </div>

        <!-- ==================== VY 2: SKÅP ==================== -->
        <div class="view-pane view-cabinet">
          <svg viewBox="0 0 900 508" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cbGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--stroke-grid)" stroke-width="1"/>
              </pattern>
              <linearGradient id="ex50Front" x1="0" y1="0" x2="1" y2="0.15">
                <stop offset="0%" stop-color="#f8fafc"/>
                <stop offset="45%" stop-color="#f1f5f9"/>
                <stop offset="100%" stop-color="#e2e8f0"/>
              </linearGradient>
              <linearGradient id="ex50Side" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="#e2e8f0"/>
              </linearGradient>
              <linearGradient id="ex50Niche" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#cbd5e1"/>
                <stop offset="14%" stop-color="#e2e8f0"/>
                <stop offset="88%" stop-color="#f1f5f9"/>
                <stop offset="100%" stop-color="#ffffff"/>
              </linearGradient>
              <radialGradient id="cabAmbient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" id="cab-glow-stop" stop-color="#22c55e" stop-opacity="0.26"/>
                <stop offset="65%" id="cab-glow-mid" stop-color="#22c55e" stop-opacity="0.06"/>
                <stop offset="100%" stop-color="#22c55e" stop-opacity="0"/>
              </radialGradient>
              <filter id="cbLedGlow" x="-150%" y="-20%" width="400%" height="140%">
                <feGaussianBlur stdDeviation="3.4" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="boxShadow" x="-10%" y="-10%" width="120%" height="130%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.1"/>
              </filter>
              <filter id="cbAirBlur" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="2.2"/>
              </filter>
            </defs>

            <rect x="4" y="4" width="892" height="500" rx="12" fill="url(#cbGrid)"/>
            <ellipse cx="450" cy="290" rx="145" ry="190" fill="url(#cabAmbient)" id="cab-ambient-halo"/>

            <!-- Spegelvända 90°-luftkanaler enligt EX50-manual: vänster=AVLUFT (UT), höger=FRÅNLUFT (IN) -->
            <path d="M 412 104 L 412 85 A 26 26 0 0 0 386 59 L 216 59" class="pipe-outer" stroke-width="19"/>
            <path d="M 412 104 L 412 85 A 26 26 0 0 0 386 59 L 216 59" class="pipe-inner" stroke-width="12.5"/>
            <path d="M 412 104 L 412 85 A 26 26 0 0 0 386 59 L 216 59" class="air-duct-cool" stroke-width="12.5"/>
            <path d="M 412 104 L 412 85 A 26 26 0 0 0 386 59 L 216 59" id="cb-flow-out-mist" class="air-mist" stroke="#06b6d4" stroke-width="6" filter="url(#cbAirBlur)"/>
            <g id="cb-flow-out-chevrons" class="air-flow-grp" fill="none" stroke="#0891b2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.88">
              <path d="M -4 -3.2 L 0 0 L -4 3.2 M 1 -3.2 L 5 0 L 1 3.2"><animateMotion path="M 412 104 L 412 85 A 26 26 0 0 0 386 59 L 216 59" dur="4.4s" begin="0s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -4 -3.2 L 0 0 L -4 3.2 M 1 -3.2 L 5 0 L 1 3.2"><animateMotion path="M 412 104 L 412 85 A 26 26 0 0 0 386 59 L 216 59" dur="4.4s" begin="-1.47s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -4 -3.2 L 0 0 L -4 3.2 M 1 -3.2 L 5 0 L 1 3.2"><animateMotion path="M 412 104 L 412 85 A 26 26 0 0 0 386 59 L 216 59" dur="4.4s" begin="-2.93s" repeatCount="indefinite" rotate="auto"/></path>
            </g>

            <path d="M 684 59 L 514 59 A 26 26 0 0 0 488 85 L 488 104" class="pipe-outer" stroke-width="19"/>
            <path d="M 684 59 L 514 59 A 26 26 0 0 0 488 85 L 488 104" class="pipe-inner" stroke-width="12.5"/>
            <path d="M 684 59 L 514 59 A 26 26 0 0 0 488 85 L 488 104" class="air-duct-warm" stroke-width="12.5"/>
            <path d="M 684 59 L 514 59 A 26 26 0 0 0 488 85 L 488 104" id="cb-flow-in-mist" class="air-mist" stroke="#f59e0b" stroke-width="6" filter="url(#cbAirBlur)"/>
            <g id="cb-flow-in-chevrons" class="air-flow-grp" fill="none" stroke="#d97706" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.88">
              <path d="M -4 -3.2 L 0 0 L -4 3.2 M 1 -3.2 L 5 0 L 1 3.2"><animateMotion path="M 684 59 L 514 59 A 26 26 0 0 0 488 85 L 488 104" dur="4.4s" begin="0s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -4 -3.2 L 0 0 L -4 3.2 M 1 -3.2 L 5 0 L 1 3.2"><animateMotion path="M 684 59 L 514 59 A 26 26 0 0 0 488 85 L 488 104" dur="4.4s" begin="-1.47s" repeatCount="indefinite" rotate="auto"/></path>
              <path d="M -4 -3.2 L 0 0 L -4 3.2 M 1 -3.2 L 5 0 L 1 3.2"><animateMotion path="M 684 59 L 514 59 A 26 26 0 0 0 488 85 L 488 104" dur="4.4s" begin="-2.93s" repeatCount="indefinite" rotate="auto"/></path>
            </g>

            <!-- Signallinjer vänster rad 2–5 -->
            <line x1="216" y1="151" x2="366" y2="151" stroke="var(--cab-stroke)" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.55"/>
            <line x1="216" y1="243" x2="366" y2="243" stroke="var(--cab-stroke)" stroke-width="1.3" stroke-dasharray="4 4"/>
            <line x1="216" y1="335" x2="366" y2="335" stroke="var(--cab-stroke)" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.7"/>
            <line x1="216" y1="427" x2="366" y2="427" stroke="var(--cab-stroke)" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.5"/>

            <!-- Vattenrör & kompressorlinje höger rad 2–5 -->
            <path d="M 526 151 L 684 151" class="pipe-outer" stroke-width="13.5"/>
            <path d="M 526 151 L 684 151" class="pipe-inner" stroke-width="8.5"/>
            <path d="M 526 151 L 684 151" id="cb-flow-dhw" class="pipe-stream paused" stroke="#ef4444" stroke-width="3.6"/>

            <line x1="526" y1="243" x2="684" y2="243" id="cb-el-wire" class="cb-el-wire"/>

            <path d="M 526 335 L 684 335" class="pipe-outer" stroke-width="13.5"/>
            <path d="M 526 335 L 684 335" class="pipe-inner" stroke-width="8.5"/>
            <path d="M 526 335 L 684 335" id="cb-flow-sup" class="pipe-stream paused" stroke="#f97316" stroke-width="3.6"/>

            <path d="M 684 427 L 526 427" class="pipe-outer" stroke-width="13.5"/>
            <path d="M 684 427 L 526 427" class="pipe-inner" stroke-width="8.5"/>
            <path d="M 684 427 L 526 427" id="cb-flow-ret" class="pipe-stream paused" stroke="#3b82f6" stroke-width="3.6"/>

            <!-- EX50-skåp (mitten) -->
            <g filter="url(#boxShadow)">
              <ellipse cx="450" cy="472" rx="84" ry="7" fill="#0f172a" opacity="0.18"/>
              <polygon points="368,460 382,464 522,464 522,470 380,470 368,465" fill="#1e293b"/>
              <rect x="397" y="96" width="30" height="9" rx="2" fill="#94a3b8" stroke="#64748b" stroke-width="1"/>
              <rect x="473" y="96" width="30" height="9" rx="2" fill="#94a3b8" stroke="#64748b" stroke-width="1"/>
              <polygon points="366,112 380,104 380,464 366,458" fill="url(#ex50Side)" stroke="#cbd5e1" stroke-width="1"/>
              <line x1="366" y1="190" x2="380" y2="187" stroke="#cbd5e1" stroke-width="1.2"/>
              <rect x="380" y="104" width="146" height="360" rx="5" fill="url(#ex50Front)" stroke="#cbd5e1" stroke-width="1.3"/>
              <line x1="381" y1="106" x2="381" y2="462" stroke="#ffffff" stroke-width="1.5"/>
              <rect x="418" y="178" width="70" height="128" rx="12" fill="url(#ex50Niche)" stroke="#cbd5e1" stroke-width="1.2"/>
              <path d="M 424 299 Q 453 306 482 299" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>

              <g class="clickable" data-ent="sensor:innetemperatur" data-tip="indoor">
                <rect x="429" y="188" width="48" height="24" rx="6" fill="#090d14" stroke="#1e293b" stroke-width="1"/>
                <text x="434" y="203.5" style="font-size:9.5px;fill:#86efac;font-weight:700" id="cb-oled-temp">--°C</text>
                <circle cx="467" cy="200" r="4.5" fill="none" stroke="#22c55e" stroke-width="1.4" id="cb-oled-ring"/>
              </g>

              <!-- Vertikal LED-list (grön i normaldrift, röd blinkande enbart vid larm) -->
              <g class="clickable" data-ent="sensor:driftlage" data-tip="mode">
                <line x1="453" y1="222" x2="453" y2="292" stroke="#4ade80" stroke-width="5" stroke-linecap="round" opacity="0.4" id="cb-led-halo" class="led-strip" filter="url(#cbLedGlow)"/>
                <line x1="453" y1="222" x2="453" y2="292" stroke="#22c55e" stroke-width="2.8" stroke-linecap="round" id="cb-led" class="led-strip"/>
              </g>

              <g transform="translate(453, 330)">
                <circle cx="-26" cy="-2.5" r="1.2" fill="#64748b"/>
                <circle cx="-23" cy="-4.5" r="1.2" fill="#64748b"/>
                <circle cx="-23" cy="-0.5" r="1.2" fill="#64748b"/>
                <text x="3" y="0" text-anchor="middle" style="font-size:6.5px;fill:#475569;font-weight:700;letter-spacing:1.1px">COMFORTZONE</text>
              </g>
            </g>

            <!-- Vänster kolumn (5 rutor: x=24, w=192, h=78) -->
            <g class="clickable" filter="url(#boxShadow)" data-ent="sensor:avluft" data-tip="exhaust">
              <rect class="hover-target" x="24" y="20" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="#06b6d4" stroke-width="1.6"/>
              <text x="38" y="42" class="lbl-k">AVLUFT (UT)</text>
              <text x="38" y="69" class="lbl-v" id="cb-exhaust">-- °C</text>
              <text x="38" y="86" class="lbl-s" id="cb-ex-sub">ÅTERV. ΔT: -- °C</text>
              <g id="cb-tr-avluft" transform="translate(192, 60)" opacity="0">
                <circle id="cb-tr-avluft-c" r="9.5" fill="rgba(2,132,199,0.16)" stroke="rgba(2,132,199,0.55)" stroke-width="1.2"/>
                <path id="cb-tr-avluft-a" d="" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
            </g>

            <g class="clickable" filter="url(#boxShadow)" data-ent="sensor:innetemperatur" data-tip="indoor">
              <rect class="hover-target" x="24" y="112" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="#eab308" stroke-width="1.6"/>
              <text x="38" y="134" class="lbl-k">INNETEMPERATUR</text>
              <text x="38" y="161" class="lbl-v" id="cb-indoor">-- °C</text>
              <text x="38" y="178" class="lbl-s" id="cb-room-target">BÖRVÄRDE: -- °C</text>
              <g id="cb-tr-innetemperatur" transform="translate(192, 152)" opacity="0">
                <circle id="cb-tr-innetemperatur-c" r="9.5" fill="rgba(249,115,22,0.16)" stroke="rgba(249,115,22,0.55)" stroke-width="1.2"/>
                <path id="cb-tr-innetemperatur-a" d="" fill="none" stroke="#f97316" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
            </g>

            <g class="clickable" filter="url(#boxShadow)" data-ent="sensor:flakthastighet" data-tip="fan">
              <rect class="hover-target" x="24" y="204" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="#0ea5e9" stroke-width="1.6"/>
              <text x="38" y="226" class="lbl-k">FRÅNLUFTSFLÄKT</text>
              <text x="38" y="253" class="lbl-v" id="cb-fan">-- %</text>
              <text x="38" y="270" class="lbl-s" id="cb-fan-mode">LÄGE: --</text>
              <circle cx="182" cy="243" r="18" fill="none" stroke="#0ea5e9" stroke-width="1.5" stroke-opacity="0.35"/>
              <g id="cb-fan-rotor" class="spin-rotor">
                <circle cx="182" cy="243" r="3" fill="#0284c7"/>
                <path d="M182 240 C186 228, 195 231, 189 241 Z" fill="#38bdf8"/>
                <path d="M185 243 C197 247, 194 256, 184 250 Z" fill="#38bdf8"/>
                <path d="M182 246 C178 258, 169 255, 175 245 Z" fill="#38bdf8"/>
                <path d="M179 243 C167 239, 170 230, 180 236 Z" fill="#38bdf8"/>
              </g>
            </g>

            <g class="clickable" filter="url(#boxShadow)" data-ent="sensor:kompressor" data-tip="comp">
              <rect class="hover-target" x="24" y="296" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="var(--cab-stroke)" stroke-width="1.6" id="cb-comp-card"/>
              <text x="38" y="318" class="lbl-k">KOMPRESSOR</text>
              <text x="38" y="345" class="lbl-v" id="cb-lcd-hz">0.0 Hz</text>
              <text x="38" y="362" class="lbl-s" id="cb-comp-status">0 W UT · VILOLÄGE</text>
            </g>
            <g class="clickable" filter="url(#boxShadow)" data-special="power" data-tip="cop">
              <rect x="132" y="303" width="76" height="22" fill="transparent"/>
              <text x="204" y="318" text-anchor="end" class="lbl-k" id="cb-cop" style="fill:var(--cop-color)">COP --</text>
            </g>

            <g class="clickable" filter="url(#boxShadow)" data-ent="sensor:utetemperatur" data-tip="outdoor">
              <rect class="hover-target" x="24" y="388" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="var(--cab-stroke)" stroke-width="1.5"/>
              <text x="38" y="410" class="lbl-k">UTETEMPERATUR</text>
              <text x="38" y="437" class="lbl-v" id="cb-outdoor">-- °C</text>
              <text x="38" y="454" class="lbl-s" id="cb-defrost">AVFROSTNING: AV</text>
              <g id="cb-tr-utetemperatur" transform="translate(192, 428)" opacity="0">
                <circle id="cb-tr-utetemperatur-c" r="9.5" fill="rgba(2,132,199,0.16)" stroke="rgba(2,132,199,0.55)" stroke-width="1.2"/>
                <path id="cb-tr-utetemperatur-a" d="" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
            </g>

            <!-- Höger kolumn (5 rutor: x=684, w=192, h=78) -->
            <g class="clickable" filter="url(#boxShadow)" data-ent="sensor:franluft" data-tip="extract">
              <rect class="hover-target" x="684" y="20" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="#f59e0b" stroke-width="1.6"/>
              <text x="698" y="42" class="lbl-k">FRÅNLUFT (IN)</text>
              <text x="862" y="42" text-anchor="end" class="lbl-k" id="cb-extract-target">BÖRV --</text>
              <text x="698" y="69" class="lbl-v" id="cb-extract">-- °C</text>
              <text x="698" y="86" class="lbl-s" id="cb-extract-sub">FÖRÅNGARE: -- °C</text>
              <g id="cb-tr-franluft" transform="translate(852, 60)" opacity="0">
                <circle id="cb-tr-franluft-c" r="9.5" fill="rgba(249,115,22,0.16)" stroke="rgba(249,115,22,0.55)" stroke-width="1.2"/>
                <path id="cb-tr-franluft-a" d="" fill="none" stroke="#f97316" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
            </g>

            <g class="clickable" filter="url(#boxShadow)" data-ent="sensor:varmvatten" data-tip="hw">
              <rect class="hover-target" x="684" y="112" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="#ef4444" stroke-width="1.6" id="cb-hw-card"/>
              <text x="698" y="134" class="lbl-k">VARMVATTEN</text>
              <text x="862" y="134" text-anchor="end" class="lbl-k" id="cb-hw-target">BÖRV --</text>
              <text x="698" y="161" class="lbl-v" id="cb-hw">-- °C</text>
              <text x="698" y="178" class="lbl-s" id="cb-hw-sub">PRIO: --</text>
              <g id="cb-tr-varmvatten" transform="translate(852, 152)" opacity="0">
                <circle id="cb-tr-varmvatten-c" r="9.5" fill="rgba(249,115,22,0.16)" stroke="rgba(249,115,22,0.55)" stroke-width="1.2"/>
                <path id="cb-tr-varmvatten-a" d="" fill="none" stroke="#f97316" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
            </g>

            <g class="clickable" filter="url(#boxShadow)" data-special="power" data-tip="meter">
              <rect class="hover-target" x="684" y="204" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="var(--cab-stroke)" stroke-width="1.6" id="cb-el-card"/>
              <text x="698" y="226" class="lbl-k" id="cb-el-lbl">EL · ELMÄTARE</text>
              <text x="862" y="226" text-anchor="end" class="lbl-k" id="cb-el-kwh">-- kWh</text>
              <text x="698" y="253" class="lbl-v" id="cb-el-w">-- W</text>
              <circle cx="852" cy="244" r="12" id="cb-el-ring" fill="rgba(148,163,184,0.14)" stroke="rgba(148,163,184,0.45)" stroke-width="1.3"/>
              <path d="M 854.2 236.5 L 847.5 245 H 852 L 850.5 251.5 L 857.2 243 H 852.7 Z" id="cb-el-bolt" fill="var(--text-muted)"/>
              <text x="698" y="270" class="lbl-s" id="cb-aux">ELPATRON: AV (0 W)</text>
              <g id="cb-aux-pill" opacity="0" style="transition: opacity 0.2s ease">
                <rect x="696" y="257" width="168" height="19" rx="5" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.3"/>
                <text x="780" y="270" text-anchor="middle" id="cb-aux-pill-txt" style="font-size:9.5px;font-weight:700;letter-spacing:0.35px;fill:#92400e">ELPATRON AKTIV · 0 W</text>
              </g>
            </g>

            <g class="clickable" filter="url(#boxShadow)" data-ent="sensor:framledning" data-tip="supply">
              <rect class="hover-target" x="684" y="296" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="#f97316" stroke-width="1.6" id="cb-sup-card"/>
              <text x="698" y="318" class="lbl-k" id="cb-sup-lbl">VÄRMEBÄRARE FRAM</text>
              <text x="698" y="345" class="lbl-v" id="cb-supply">-- °C</text>
              <text x="698" y="362" class="lbl-s" id="cb-target">BÖRVÄRDE: -- °C</text>
              <g id="cb-tr-framledning" transform="translate(852, 357)" opacity="0">
                <circle id="cb-tr-framledning-c" r="9.5" fill="rgba(249,115,22,0.16)" stroke="rgba(249,115,22,0.55)" stroke-width="1.2"/>
                <path id="cb-tr-framledning-a" d="" fill="none" stroke="#f97316" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
            </g>
            <g class="clickable" filter="url(#boxShadow)" data-special="curve" data-tip="curve">
              <rect x="786" y="328" width="80" height="20" fill="transparent"/>
              <text x="862" y="343" text-anchor="end" class="lbl-k" id="cb-curve">KURVA --</text>
            </g>

            <g class="clickable" filter="url(#boxShadow)" data-ent="sensor:retur" data-tip="return_temp">
              <rect class="hover-target" x="684" y="388" width="192" height="78" rx="10" fill="var(--bg-box)" stroke="#3b82f6" stroke-width="1.6" id="cb-ret-card"/>
              <text x="698" y="410" class="lbl-k" id="cb-ret-lbl">VÄRMEBÄRARE RETUR</text>
              <text x="698" y="437" class="lbl-v" id="cb-return">-- °C</text>
              <text x="698" y="454" class="lbl-s" id="cb-dt">VÄRME ΔT: -- °C</text>
              <g id="cb-tr-retur" transform="translate(852, 428)" opacity="0">
                <circle id="cb-tr-retur-c" r="9.5" fill="rgba(2,132,199,0.16)" stroke="rgba(2,132,199,0.55)" stroke-width="1.2"/>
                <path id="cb-tr-retur-a" d="" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
            </g>
          </svg>
        </div>

        <!-- ==================== VY 3: PANEL (3 nivåer, alla 71 ESPHome-entiteter) ==================== -->
        <div class="view-pane view-hud">

          <!-- Nivå 1: 4 radiella bågmätare -->
          <div class="pn-gauge-grid">
            <div class="pn-gauge-card" data-ent="sensor:kompressor" data-tip="comp">
              <svg class="pn-gauge-svg" viewBox="0 0 140 108">
                <path d="M 23 94 A 54 54 0 1 1 117 94" fill="none" stroke="var(--duct-core)" stroke-width="10" stroke-linecap="round"/>
                <path d="M 23 94 A 54 54 0 1 1 117 94" id="pn-arc-hz" fill="none" stroke="#64748b" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 320"/>
                <text x="70" y="60" text-anchor="middle" class="lbl-v" style="font-size:18px" id="pn-g-hz">0.0 Hz</text>
                <text x="70" y="80" text-anchor="middle" class="lbl-k">KOMPRESSOR</text>
              </svg>
              <div class="pn-gauge-sub" id="pn-g-hz-sub">BÖRV -- Hz · VILOLÄGE</div>
            </div>

            <div class="pn-gauge-card" data-special="power" data-tip="cop">
              <svg class="pn-gauge-svg" viewBox="0 0 140 108">
                <path d="M 23 94 A 54 54 0 1 1 117 94" fill="none" stroke="var(--duct-core)" stroke-width="10" stroke-linecap="round"/>
                <path d="M 23 94 A 54 54 0 1 1 117 94" id="pn-arc-cop" fill="none" stroke="#10b981" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 320"/>
                <text x="70" y="60" text-anchor="middle" class="lbl-v" style="font-size:18px" id="pn-g-cop">--</text>
                <text x="70" y="80" text-anchor="middle" class="lbl-k">SYSTEM-COP</text>
              </svg>
              <div class="pn-gauge-sub" id="pn-g-cop-sub">EX50: --</div>
            </div>

            <div class="pn-gauge-card" id="pn-g-pwr-card" data-ent="sensor:varmepumpseffekt" data-tip="heat">
              <svg class="pn-gauge-svg" viewBox="0 0 140 108">
                <path d="M 23 94 A 54 54 0 1 1 117 94" fill="none" stroke="var(--duct-core)" stroke-width="10" stroke-linecap="round"/>
                <path d="M 23 94 A 54 54 0 1 1 117 94" id="pn-arc-pwr" fill="none" stroke="#f97316" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 320"/>
                <text x="70" y="60" text-anchor="middle" class="lbl-v" style="font-size:18px" id="pn-g-pwr">0 W</text>
                <text x="70" y="80" text-anchor="middle" class="lbl-k">VÄRMEEFFEKT</text>
              </svg>
              <div class="pn-gauge-sub" id="pn-g-pwr-sub">TOT 0 W · EL 0 W</div>
            </div>

            <div class="pn-gauge-card" data-ent="sensor:varmvatten" data-tip="hw">
              <svg class="pn-gauge-svg" viewBox="0 0 140 108">
                <path d="M 23 94 A 54 54 0 1 1 117 94" fill="none" stroke="var(--duct-core)" stroke-width="10" stroke-linecap="round"/>
                <path d="M 23 94 A 54 54 0 1 1 117 94" id="pn-arc-hw" fill="none" stroke="#ef4444" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 320"/>
                <text x="70" y="60" text-anchor="middle" class="lbl-v" style="font-size:18px" id="pn-g-hw">-- °C</text>
                <text x="70" y="80" text-anchor="middle" class="lbl-k">VARMVATTEN</text>
              </svg>
              <div class="pn-gauge-sub" id="pn-g-hw-sub">BÖRV -- °C</div>
            </div>
          </div>

          <!-- Nivå 2: 6 färgkodade datakort -->
          <div class="pn-cards-grid">

            <!-- Kort 1: Ventilation & Inomhusklimat -->
            <div class="panel-group" style="--grp-accent:#0ea5e9">
              <div class="panel-hdr">
                <span class="panel-hdr-title">
                  <span class="panel-hdr-icon">${CZ_ICONS.air}</span>
                  VENTILATION &amp; INOMHUSKLIMAT
                </span>
                <span class="pn-pill info" id="pn-hdr-air">-- %</span>
              </div>
              <div class="panel-row" data-ent="sensor:innetemperatur" data-tip="indoor">
                <span class="pn-k">INNETEMPERATUR</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-room-target" data-ent="sensor:innetemperatur_borvarde" data-tip="room_target">BÖRV -- °C</span>
                  <span class="pn-trend" id="pn-tr-innetemperatur"></span>
                  <span class="pn-v" id="pn-indoor">-- °C</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:franluft" data-tip="extract"><span class="pn-k">FRÅNLUFT (IN)</span><span class="pn-v-wrap"><span class="pn-trend" id="pn-tr-franluft"></span><span class="pn-v" id="pn-extract">-- °C</span></span></div>
              <div class="panel-row" data-ent="sensor:avluft" data-tip="exhaust"><span class="pn-k">AVLUFT (UT)</span><span class="pn-v-wrap"><span class="pn-trend" id="pn-tr-avluft"></span><span class="pn-v" id="pn-exhaust">-- °C</span></span></div>
              <div class="panel-row" data-ent="sensor:avluft" data-tip="air_dt"><span class="pn-k">ÅTERVINNING (LUFT ΔT)</span><span class="pn-v" id="pn-air-dt">-- °C</span></div>
              <div class="panel-row" data-ent="sensor:forangare" data-tip="evap"><span class="pn-k">FÖRÅNGARE</span><span class="pn-v-wrap"><span class="pn-trend" id="pn-tr-forangare"></span><span class="pn-v" id="pn-evap">-- °C</span></span></div>
              <div class="panel-row" data-ent="sensor:flakthastighet" data-tip="fan">
                <span class="pn-k">FLÄKTHASTIGHET / LÄGE</span>
                <span class="pn-v-wrap">
                  <span class="pn-pill info" id="pn-fan-mode" data-ent="sensor:flaktlage" data-tip="fan_mode">--</span>
                  <span class="pn-v" id="pn-fan">-- %</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:utetemperatur" data-tip="outdoor"><span class="pn-k">UTETEMPERATUR</span><span class="pn-v-wrap"><span class="pn-trend" id="pn-tr-utetemperatur"></span><span class="pn-v" id="pn-outdoor">-- °C</span></span></div>
              <div class="panel-row" data-ent="binary_sensor:avfrostning" data-tip="defrost"><span class="pn-k">AVFROSTNING</span><span class="pn-pill muted" id="pn-defrost-pill">AV</span></div>
            </div>

            <!-- Kort 2: Värmekrets (Golvvärme) -->
            <div class="panel-group" style="--grp-accent:#f97316">
              <div class="panel-hdr">
                <span class="panel-hdr-title">
                  <span class="panel-hdr-icon">${CZ_ICONS.heat}</span>
                  VÄRMEKRETS (GOLVVÄRME)
                </span>
                <span class="pn-pill warn" id="pn-hdr-heat">KURVA --</span>
              </div>
              <div class="panel-row" data-ent="sensor:framledning" data-tip="supply">
                <span class="pn-k">VÄRMEBÄRARE FRAM</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-sup-target" data-ent="sensor:framledning_borvarde" data-tip="target">BÖRV -- °C</span>
                  <span class="pn-trend" id="pn-tr-framledning"></span>
                  <span class="pn-v" id="pn-supply">-- °C</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:retur" data-tip="return_temp"><span class="pn-k">VÄRMEBÄRARE RETUR</span><span class="pn-v-wrap"><span class="pn-trend" id="pn-tr-retur"></span><span class="pn-v" id="pn-return">-- °C</span></span></div>
              <div class="panel-row" data-ent="sensor:delta_t" data-tip="dt"><span class="pn-k">VÄRME ΔT (FRAM − RETUR)</span><span class="pn-v" id="pn-water-dt">-- °C</span></div>
              <div class="panel-row" data-special="curve" data-tip="curve">
                <span class="pn-k">VÄRMEKURVA</span>
                <span class="pn-v-wrap">
                  <span class="pn-pill muted" id="pn-curve-badge">LÅST</span>
                  <span class="pn-v" id="pn-curve">--</span>
                </span>
              </div>
              <div class="panel-row" data-ent="binary_sensor:vaxelventil_varmvatten" data-tip="hw_priority"><span class="pn-k">VÄXELVENTIL</span><span class="pn-pill warn" id="pn-valve-pill">VÄRMEKRETS</span></div>
              <div class="panel-row" data-ent="binary_sensor:kyllage" data-tip="cooling"><span class="pn-k">KYLLÄGE</span><span class="pn-pill muted" id="pn-cool-pill">--</span></div>
              <div class="panel-row" data-ent="sensor:semesterdagar" data-tip="holiday"><span class="pn-k">SEMESTERDAGAR</span><span class="pn-v" id="pn-holiday">-- d</span></div>
            </div>

            <!-- Kort 3: Varmvatten & Tillskott -->
            <div class="panel-group" id="pn-grp-dhw" style="--grp-accent:#ef4444">
              <div class="panel-hdr">
                <span class="panel-hdr-title">
                  <span class="panel-hdr-icon">${CZ_ICONS.water}</span>
                  VARMVATTEN &amp; TILLSKOTT
                </span>
                <span class="pn-pill muted" id="pn-hdr-dhw">REDO</span>
              </div>
              <div class="panel-row" data-ent="sensor:varmvatten" data-tip="hw">
                <span class="pn-k">VARMVATTENTANK</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-hw-target" data-ent="sensor:varmvatten_borvarde" data-tip="hw_target">BÖRV -- °C</span>
                  <span class="pn-trend" id="pn-tr-varmvatten"></span>
                  <span class="pn-v" id="pn-hw">-- °C</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:varmvatten_anvandarborvarde" data-tip="extra_hw_cfg">
                <span class="pn-k">ANVÄNDARBÖRVÄRDE / HYSTERES</span>
                <span class="pn-v" id="pn-hw-user-hyst" data-ent="sensor:varmvatten_hysteres">--</span>
              </div>
              <div class="panel-row" data-ent="sensor:varmvattenprioritet" data-tip="hw_priority"><span class="pn-k">VARMVATTENPRIORITET</span><span class="pn-pill info" id="pn-hw-prio">--</span></div>
              <div class="panel-row" data-ent="binary_sensor:extra_varmvatten_aktiv" data-tip="extra_hw_cfg">
                <span class="pn-k">EXTRA VARMVATTEN</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-extra-hw-cfg" data-ent="sensor:extra_varmvatten_borvarde">--</span>
                  <span class="pn-pill muted" id="pn-extra-hw-pill" data-ent="sensor:extra_varmvatten_tid">AV</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:tillskottsel" data-tip="aux">
                <span class="pn-k">ELPATRON (TILLSKOTT)</span>
                <span class="pn-pill muted" id="pn-aux-pill" data-ent="binary_sensor:elpatron_aktiv">0 W · AV</span>
              </div>
              <div class="panel-row" data-ent="sensor:total_varmeeffekt" data-tip="heat">
                <span class="pn-k">TOTAL VÄRMEEFFEKT</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-heat-split" data-ent="sensor:varmepumpseffekt">VP 0 + EL 0 W</span>
                  <span class="pn-v" id="pn-total-heat">0 W</span>
                </span>
              </div>
            </div>

            <!-- Kort 4: Kylkrets & Kompressor -->
            <div class="panel-group" style="--grp-accent:#22c55e">
              <div class="panel-hdr">
                <span class="panel-hdr-title">
                  <span class="panel-hdr-icon">${CZ_ICONS.ref}</span>
                  KYLKRETS &amp; KOMPRESSOR
                </span>
                <span class="pn-pill muted" id="pn-hdr-ref">0.0 Hz</span>
              </div>
              <div class="panel-row" data-ent="sensor:kompressorstatus" data-tip="comp_status">
                <span class="pn-k">KOMPRESSORSTATUS</span>
                <span class="pn-pill muted" id="pn-comp-pill" data-ent="binary_sensor:kompressor_aktiv">VILOLÄGE</span>
              </div>
              <div class="panel-row" data-ent="sensor:kompressor" data-tip="comp">
                <span class="pn-k">FREKVENS (ÄR / BÖR)</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-hz-target" data-ent="sensor:kompressor_borfrekvens">BÖRV -- Hz</span>
                  <span class="pn-v" id="pn-hz-val">0.0 Hz</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:kondenseringstemperatur" data-tip="refrigerant"><span class="pn-k">KONDENSERINGSTEMPERATUR</span><span class="pn-v" id="pn-cond">-- °C</span></div>
              <div class="panel-row" data-ent="sensor:kondenseringstryck" data-tip="refrigerant">
                <span class="pn-k">HÖG- / LÅGTRYCK</span>
                <span class="pn-v" id="pn-press" data-ent="sensor:forangningstryck">-- / -- bar</span>
              </div>
              <div class="panel-row" data-ent="sensor:tryckforhallande" data-tip="refrigerant"><span class="pn-k">TRYCKFÖRHÅLLANDE</span><span class="pn-v" id="pn-ratio">--</span></div>
              <div class="panel-row" data-ent="sensor:expansionsventil_overhettning" data-tip="exp_valve">
                <span class="pn-k">EXPANSIONSVENTIL ÖH</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-exp-tgt" data-ent="sensor:expansionsventil_borvarde">BÖRV -- K</span>
                  <span class="pn-v" id="pn-exp">-- K</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:hetgas" data-tip="hot_gas"><span class="pn-k">HETGAS (TE4)</span><span class="pn-v" id="pn-hotgas">-- °C</span></div>
              <div class="panel-row" data-ent="sensor:varmevaxlare_ut" data-tip="hot_gas"><span class="pn-k">VÄRMEVÄXLARE UT (TE5)</span><span class="pn-v" id="pn-exch-out">-- °C</span></div>
            </div>

            <!-- Kort 5: Effekt, Energi & Drifttid -->
            <div class="panel-group" style="--grp-accent:#38bdf8">
              <div class="panel-hdr">
                <span class="panel-hdr-title">
                  <span class="panel-hdr-icon">${CZ_ICONS.energy}</span>
                  EFFEKT, ENERGI &amp; DRIFTTID
                </span>
                <span class="pn-pill muted" id="pn-hdr-energy">COP --</span>
              </div>
              <div class="panel-row" data-special="power" data-tip="meter">
                <span class="pn-k">ELEFFEKT (ELMÄTARE / EX50)</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-comp-in" data-ent="sensor:kompressor_ineffekt">EX50: -- W</span>
                  <span class="pn-v" id="pn-elec">-- W</span>
                </span>
              </div>
              <div class="panel-row" data-special="power" data-tip="cop">
                <span class="pn-k">SYSTEM-COP / EX50 COP</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-cop-ex50" data-ent="sensor:cop">EX50: --</span>
                  <span class="pn-v" id="pn-cop-pair">--</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:energi_kompressor" data-tip="energy"><span class="pn-k">ENERGI KOMPRESSOR</span><span class="pn-v" id="pn-e-comp">-- kWh</span></div>
              <div class="panel-row" data-ent="sensor:energi_varmvatten" data-tip="energy"><span class="pn-k">ENERGI VARMVATTEN</span><span class="pn-v" id="pn-e-hw">-- kWh</span></div>
              <div class="panel-row" data-ent="sensor:energi_elpatron" data-tip="energy"><span class="pn-k">ENERGI ELPATRON</span><span class="pn-v" id="pn-e-aux">-- kWh</span></div>
              <div class="panel-row" data-ent="sensor:drifttid_kompressor" data-tip="energy"><span class="pn-k">DRIFTTID KOMPRESSOR</span><span class="pn-v" id="pn-rt-comp">-- h</span></div>
              <div class="panel-row" data-ent="sensor:drifttid_total" data-tip="energy"><span class="pn-k">DRIFTTID TOTAL</span><span class="pn-v" id="pn-rt-total">-- h</span></div>
            </div>

            <!-- Kort 6: Filter, Larm & Systemstatus -->
            <div class="panel-group" id="pn-grp-sys" style="--grp-accent:#64748b">
              <div class="panel-hdr">
                <span class="panel-hdr-title">
                  <span class="panel-hdr-icon">${CZ_ICONS.shield}</span>
                  FILTER, LARM &amp; SYSTEMSTATUS
                </span>
                <span class="pn-pill ok" id="pn-hdr-sys">ALLT OK</span>
              </div>
              <div class="panel-row" data-ent="sensor:filterbyte_dagar" data-tip="filter">
                <span class="pn-k">FILTERBYTE</span>
                <span class="pn-v-wrap">
                  <span class="pn-pill muted" id="pn-filter-pill" data-ent="sensor:filterstatus">--</span>
                  <span class="pn-v" id="pn-filter-days">-- d</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:senaste_filterbyte" data-tip="filter"><span class="pn-k">SENASTE FILTERBYTE</span><span class="pn-v" id="pn-last-filter">--</span></div>
              <div class="panel-row" data-ent="binary_sensor:driftlarm" data-tip="alarm_mask">
                <span class="pn-k">LARMSTATUS</span>
                <span class="pn-v-wrap">
                  <span class="pn-pill ok" id="pn-alm-gen" data-ent="binary_sensor:larm">ALLMÄNT: OK</span>
                  <span class="pn-pill ok" id="pn-alm-drift" data-ent="binary_sensor:driftlarm">DRIFT: OK</span>
                  <span class="pn-pill ok" id="pn-alm-flt" data-ent="binary_sensor:filterlarm">FILTER: OK</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:larmbitmask" data-tip="alarm_mask"><span class="pn-k">LARMBITMASK</span><span class="pn-v" id="pn-alm-mask">--</span></div>
              <div class="panel-row" data-ent="sensor:senaste_larmlogg" data-tip="alarm_log"><span class="pn-k">SENASTE LARMLOGG</span><span class="pn-sub sec" id="pn-last-log">--</span></div>
              <div class="panel-row" data-ent="sensor:ex50_klocka" data-tip="clock">
                <span class="pn-k">EX50 KLOCKA / SOMMARTID</span>
                <span class="pn-v-wrap">
                  <span class="pn-pill muted" id="pn-dst-pill" data-ent="binary_sensor:automatisk_sommartid">--</span>
                  <span class="pn-v" id="pn-clock">--</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:panel_led_ljusstyrka" data-tip="led_level">
                <span class="pn-k">PANEL LED-LJUSSTYRKA</span>
                <span class="pn-v-wrap">
                  <span class="pn-led-bars" id="pn-led-bars">
                    <span class="pn-led-bar"></span>
                    <span class="pn-led-bar"></span>
                    <span class="pn-led-bar"></span>
                    <span class="pn-led-bar"></span>
                    <span class="pn-led-bar"></span>
                    <span class="pn-led-bar"></span>
                  </span>
                  <span class="pn-v" id="pn-led-level">-- / 6</span>
                </span>
              </div>
              <div class="panel-row" data-ent="sensor:ex50_firmware" data-tip="fw">
                <span class="pn-k">FIRMWARE &amp; PROTOKOLL</span>
                <span class="pn-v-wrap">
                  <span class="pn-sub" id="pn-esphome" data-ent="sensor:esphome_version">ESPHome --</span>
                  <span class="pn-v" id="pn-fw-proto" data-ent="sensor:ex50_protokoll">FW --</span>
                </span>
              </div>
            </div>
          </div>

          <!-- Nivå 3: ESPHome-styrning & Service (7 kontrollentiteter) -->
          <div class="panel-group" style="--grp-accent:#0284c7" data-tip="controls">
            <div class="panel-hdr">
              <span class="panel-hdr-title">
                <span class="panel-hdr-icon">${CZ_ICONS.sliders}</span>
                ESPHOME-STYRNING &amp; SERVICE
              </span>
              <span class="pn-pill muted" id="pn-hdr-ctrl">SKRIVSKYDD PÅ</span>
            </div>
            <div class="pn-ctrl-grid">
              <div class="pn-ctrl-box">
                <div class="pn-ctrl-row">
                  <span class="pn-k">STYRNING (EX50)</span>
                  <button type="button" id="ctrl-allow-write" class="pn-sw-pill">TILLÅT STYRNING: AV</button>
                </div>
                <div class="pn-ctrl-row sep">
                  <span class="pn-k">VÄRMEKURVA</span>
                  <div class="pn-step-grp">
                    <button type="button" id="ctrl-curve-dec" class="pn-ctrl-btn step" disabled aria-label="Sänk värmekurva">-</button>
                    <span class="pn-v pn-step-val" id="ctrl-curve-val">--</span>
                    <button type="button" id="ctrl-curve-inc" class="pn-ctrl-btn step" disabled aria-label="Höj värmekurva">+</button>
                  </div>
                </div>
              </div>

              <div class="pn-ctrl-box">
                <div class="pn-ctrl-row">
                  <span class="pn-k">RS-485 UPPDATERING</span>
                  <span class="pn-sub" id="ctrl-poll-status">REDO</span>
                </div>
                <div class="pn-ctrl-actions">
                  <button type="button" id="ctrl-btn-filter" class="pn-ctrl-btn">UPPDATERA FILTERDAGAR</button>
                  <button type="button" id="ctrl-btn-energy" class="pn-ctrl-btn">UPPDATERA ENERGI &amp; DRIFTTID</button>
                </div>
              </div>

              <div class="pn-ctrl-box">
                <div class="pn-ctrl-row">
                  <span class="pn-k">ESPHOME DIAGNOSTIK</span>
                  <span class="pn-sub">VÄXLAR</span>
                </div>
                <div class="pn-ctrl-actions">
                  <button type="button" id="ctrl-sw-poll" class="pn-sw-pill">GIVARPOLLING</button>
                  <button type="button" id="ctrl-sw-sniffer" class="pn-sw-pill">RS485 SNIFFER</button>
                  <button type="button" id="ctrl-sw-sim" class="pn-sw-pill">SIMULERING</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ==================== VY 4: KOMPAKT ==================== -->
        <div class="view-pane view-compact">
          <div class="cmp-top">
            <div class="cmp-cab-box" data-ent="sensor:driftlage" data-tip="cabinet">
              <div class="cmp-cab-glow"></div>
              <svg viewBox="0 0 110 148" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="cmpCabGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--cab-outer-top)"/>
                    <stop offset="100%" stop-color="var(--cab-outer-bot)"/>
                  </linearGradient>
                </defs>
                <path d="M 35 27 L 35 0" fill="none" stroke="var(--duct-wall)" stroke-width="13" stroke-linecap="butt"/>
                <path d="M 35 27 L 35 0" fill="none" stroke="var(--duct-core)" stroke-width="8.5" stroke-linecap="butt"/>
                <path d="M 35 27 L 35 0" fill="none" stroke="rgba(6, 182, 212, 0.28)" stroke-width="8.5" stroke-linecap="butt"/>
                <g id="cmp-air-out" class="cmp-air-flow-grp" fill="none" stroke="#0891b2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M -3 -2.5 L 0 0 L -3 2.5"><animateMotion path="M 35 25 L 35 3" dur="1.7s" begin="0s" repeatCount="indefinite" rotate="auto"/></path>
                  <path d="M -3 -2.5 L 0 0 L -3 2.5"><animateMotion path="M 35 25 L 35 3" dur="1.7s" begin="-0.85s" repeatCount="indefinite" rotate="auto"/></path>
                </g>
                <path d="M 75 0 L 75 27" fill="none" stroke="var(--duct-wall)" stroke-width="13" stroke-linecap="butt"/>
                <path d="M 75 0 L 75 27" fill="none" stroke="var(--duct-core)" stroke-width="8.5" stroke-linecap="butt"/>
                <path d="M 75 0 L 75 27" fill="none" stroke="rgba(245, 158, 11, 0.30)" stroke-width="8.5" stroke-linecap="butt"/>
                <g id="cmp-air-in" class="cmp-air-flow-grp" fill="none" stroke="#d97706" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M -3 -2.5 L 0 0 L -3 2.5"><animateMotion path="M 75 3 L 75 25" dur="1.7s" begin="0s" repeatCount="indefinite" rotate="auto"/></path>
                  <path d="M -3 -2.5 L 0 0 L -3 2.5"><animateMotion path="M 75 3 L 75 25" dur="1.7s" begin="-0.85s" repeatCount="indefinite" rotate="auto"/></path>
                </g>
                <rect x="26" y="24" width="18" height="5" rx="1.5" fill="var(--cab-stroke)"/>
                <rect x="66" y="24" width="18" height="5" rx="1.5" fill="var(--cab-stroke)"/>
                <ellipse cx="55" cy="141" rx="34" ry="4" fill="rgba(0,0,0,0.28)"/>
                <rect x="19" y="28" width="72" height="111" rx="5" fill="url(#cmpCabGrad)" stroke="var(--cab-stroke)" stroke-width="1.6"/>
                <rect x="34" y="51" width="42" height="58" rx="6" fill="var(--cab-inner)" stroke="var(--cab-stroke)" stroke-width="1"/>
                <rect x="39" y="56" width="32" height="13" rx="2.5" fill="#05080f"/>
                <text x="50" y="65" font-size="6.8" font-weight="700" fill="#4ade80" text-anchor="middle" id="cmp-cab-temp">--°</text>
                <circle cx="64.5" cy="62.5" r="2.7" fill="none" stroke="#22c55e" stroke-width="1.3" id="cmp-cab-ring"/>
                <line x1="55" y1="75" x2="55" y2="103" stroke="#22c55e" stroke-width="3.2" stroke-linecap="round" id="cmp-cab-led"/>
                <text x="55" y="121" font-size="5.5" font-weight="700" letter-spacing="0.6" fill="var(--text-muted)" text-anchor="middle">COMFORTZONE</text>
                <rect x="23" y="137" width="64" height="3" rx="1" fill="#0f172a"/>
              </svg>
              <div class="cmp-cab-aux" id="cmp-cab-aux-pill">ELPATRON</div>
            </div>

            <div class="cmp-kpi-2x2">
              <div class="cmp-kpi-tile" data-special="power" data-tip="cop">
                <div class="cmp-kpi-hd">
                  <span>SYSTEM-COP</span>
                  <span class="cmp-kpi-src" id="cmp-cop-src">EX50</span>
                </div>
                <div class="cmp-kpi-val cop" id="cmp-cop-val">--</div>
                <div class="cmp-kpi-sub" id="cmp-cop-sub">Verkningsgrad</div>
              </div>
              <div class="cmp-kpi-tile" id="cmp-elec-tile" data-special="power" data-tip="meter">
                <div class="cmp-kpi-hd">
                  <span id="cmp-elec-lbl">ELMÄTARE</span>
                  <span class="cmp-kpi-src" id="cmp-elec-src">IDAG</span>
                </div>
                <div class="cmp-kpi-val" id="cmp-elec-val">-- W</div>
                <div class="cmp-kpi-sub" id="cmp-elec-sub">-- kWh</div>
              </div>
              <div class="cmp-kpi-tile" id="cmp-heat-tile" data-ent="sensor:varmepumpseffekt" data-tip="heat">
                <div class="cmp-kpi-hd">
                  <span>VÄRMEEFFEKT</span>
                  <span class="cmp-kpi-src">UT</span>
                </div>
                <div class="cmp-kpi-val" id="cmp-heat-val">-- W</div>
                <div class="cmp-kpi-sub" id="cmp-heat-sub">Elpatron: -- W</div>
              </div>
              <div class="cmp-kpi-tile" data-ent="sensor:kompressor" data-tip="comp">
                <div class="cmp-kpi-hd">
                  <span>KOMPRESSOR</span>
                  <span class="cmp-kpi-src" id="cmp-comp-src">VILA</span>
                </div>
                <div class="cmp-kpi-val" id="cmp-comp-val">-- Hz</div>
                <div class="cmp-kpi-sub" id="cmp-comp-sub">Återv. ΔT -- °C</div>
              </div>
            </div>
          </div>

          <div class="cmp-sensor-grid">
            <div class="cmp-s-card amber" data-ent="sensor:franluft" data-tip="extract">
              <div class="cmp-s-hd">
                <span class="cmp-s-lbl">FRÅNLUFT (IN)</span>
                <span class="cmp-fan-inline">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" class="cmp-fan-rotor" id="cmp-fan-rotor"><path d="M12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zm0-8.2c2.2 0 3.6 2 2.4 4.2-.6 1.2-1.4 2.1-1.9 2.6a3 3 0 0 0-1 0c-.5-.5-1.3-1.4-1.9-2.6C8.4 4 9.8 2 12 2zm10 10c0 2.2-2 3.6-4.2 2.4-1.2-.6-2.1-1.4-2.6-1.9a3 3 0 0 0 0-1c.5-.5 1.4-1.3 2.6-1.9C20 8.4 22 9.8 22 12zM12 22c-2.2 0-3.6-2-2.4-4.2.6-1.2 1.4-2.1 1.9-2.6a3 3 0 0 0 1 0c.5.5 1.3 1.4 1.9 2.6 1.2 2.2-.2 4.2-2.4 4.2zM2 12c0-2.2 2-3.6 4.2-2.4 1.2.6 2.1 1.4 2.6 1.9a3 3 0 0 0 0 1c-.5.5-1.4 1.3-2.6 1.9C4 15.6 2 14.2 2 12z"/></svg>
                  <span id="cmp-fan">--%</span>
                </span>
              </div>
              <div class="cmp-s-val-row">
                <span class="cmp-s-val" id="cmp-extract">-- °C</span>
                <span class="cmp-trend flat" id="cmp-tr-franluft"></span>
              </div>
              <div class="cmp-s-foot">
                <span>BÖRV <strong id="cmp-room-target">-- °C</strong></span>
                <span>INNE <strong id="cmp-indoor">-- °C</strong></span>
              </div>
            </div>

            <div class="cmp-s-card cyan" data-ent="sensor:avluft" data-tip="exhaust">
              <div class="cmp-s-hd">
                <span class="cmp-s-lbl">AVLUFT (UT)</span>
              </div>
              <div class="cmp-s-val-row">
                <span class="cmp-s-val" id="cmp-exhaust">-- °C</span>
                <span class="cmp-trend flat" id="cmp-tr-avluft"></span>
              </div>
              <div class="cmp-s-foot">
                <span>FÖRÅNG. <strong id="cmp-evap">-- °C</strong></span>
                <span>ΔT <strong id="cmp-air-dt">-- °C</strong></span>
              </div>
            </div>

            <div class="cmp-s-card orange" id="cmp-sup-card" data-ent="sensor:framledning" data-tip="supply">
              <div class="cmp-s-hd">
                <span class="cmp-s-lbl" id="cmp-sup-lbl">VÄRMEBÄRARE FRAM</span>
                <button type="button" class="cmp-curve-btn" data-special="curve" data-tip="curve">KURVA <span id="cmp-curve">--</span></button>
              </div>
              <div class="cmp-s-val-row">
                <span class="cmp-s-val" id="cmp-supply">-- °C</span>
                <span class="cmp-trend flat" id="cmp-tr-framledning"></span>
              </div>
              <div class="cmp-s-foot">
                <span>BÖRVÄRDE <strong id="cmp-supply-target">-- °C</strong></span>
              </div>
            </div>

            <div class="cmp-s-card blue" id="cmp-ret-card" data-ent="sensor:retur" data-tip="return_temp">
              <div class="cmp-s-hd">
                <span class="cmp-s-lbl" id="cmp-ret-lbl">VÄRMEBÄRARE RETUR</span>
              </div>
              <div class="cmp-s-val-row">
                <span class="cmp-s-val" id="cmp-return">-- °C</span>
                <span class="cmp-trend flat" id="cmp-tr-retur"></span>
              </div>
              <div class="cmp-s-foot">
                <span id="cmp-ret-foot">VÄRME ΔT <strong id="cmp-water-dt">-- °C</strong></span>
              </div>
            </div>

            <div class="cmp-s-card red" id="cmp-card-dhw" data-ent="sensor:varmvatten" data-tip="hw">
              <div class="cmp-s-hd">
                <span class="cmp-s-lbl" id="cmp-hw-lbl">VARMVATTEN</span>
                <span class="cmp-aux-badge" id="cmp-dhw-aux-badge">ELPATRON</span>
              </div>
              <div class="cmp-s-val-row">
                <span class="cmp-s-val" id="cmp-hw">-- °C</span>
                <span class="cmp-trend flat" id="cmp-tr-varmvatten"></span>
              </div>
              <div class="cmp-s-foot">
                <span>BÖRV <strong id="cmp-hw-target">-- °C</strong></span>
                <span>EL <strong id="cmp-aux-w">-- W</strong></span>
              </div>
            </div>

            <div class="cmp-s-card slate" data-ent="sensor:utetemperatur" data-tip="outdoor">
              <div class="cmp-s-hd">
                <span class="cmp-s-lbl">UTETEMPERATUR</span>
              </div>
              <div class="cmp-s-val-row">
                <span class="cmp-s-val" id="cmp-outdoor">-- °C</span>
                <span class="cmp-trend flat" id="cmp-tr-utetemperatur"></span>
              </div>
              <div class="cmp-s-foot">
                <span id="cmp-out-foot">HETGAS <strong>-- °C</strong></span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. KPI-bottenrad (visas i RÖNTGEN, dold i SKÅP, PANEL & KOMPAKT) -->
        <div id="kpi-footer" class="kpi-footer">
          <div class="stat-box" data-special="power" data-tip="cop">
            <div class="stat-main">
              <div class="stat-k">SYSTEM-COP</div>
              <div class="stat-v" id="f-cop">--</div>
            </div>
            <div class="stat-side">
              <div class="stat-k">KÄLLA</div>
              <div class="stat-side-v accent" id="f-cop-sub">EX50</div>
            </div>
          </div>

          <div class="stat-box" id="stat-elec" data-special="power" data-tip="meter">
            <div class="stat-main">
              <div class="stat-k" id="f-elec-lbl">ELEFFEKT (NU)</div>
              <div class="stat-v" id="f-elec">-- W</div>
            </div>
            <div class="stat-side">
              <div class="stat-k" id="f-daily-lbl">IDAG</div>
              <div class="stat-side-v" id="f-daily">-- kWh</div>
            </div>
          </div>

          <div class="stat-box" id="stat-heat" data-ent="sensor:varmepumpseffekt" data-tip="heat">
            <div class="stat-main">
              <div class="stat-k">VÄRMEEFFEKT UT</div>
              <div class="stat-v" id="f-pwr">-- W</div>
            </div>
            <div class="stat-side">
              <div class="stat-k">TOTALT</div>
              <div class="stat-side-v" id="f-total-heat">-- W</div>
            </div>
          </div>

          <div class="stat-box" data-ent="sensor:forangare" data-tip="air_dt">
            <div class="stat-main">
              <div class="stat-k">ÅTERVINNING (ΔT)</div>
              <div class="stat-v" id="f-air-dt">-- °C</div>
            </div>
            <div class="stat-side">
              <div class="stat-k">FÖRÅNGARE</div>
              <div class="stat-side-v" id="f-evap-sub">-- °C</div>
            </div>
          </div>
        </div>

        <!-- 4. Kompakt hopfällbar larmlogg -->
        <div class="alarm-log-box" id="alarm-log-box">
          <div class="alarm-log-hdr">
            <div class="alarm-log-hdr-left">
              <span class="alarm-log-title" data-ent="sensor:senaste_larmlogg" data-tip="alarm_log">LARMLOGG &amp; FILTERHISTORIK</span>
              <span class="alarm-filter-pill" id="al-last-filter" data-ent="sensor:senaste_filterbyte" data-tip="filter">SENASTE FILTERBYTE: --</span>
              <span class="alarm-latest-inline" id="alarm-latest-inline">Väntar på larmlogg...</span>
            </div>
            <button type="button" class="alarm-toggle-btn" id="btn-alarm-toggle" style="display:none">VISA</button>
          </div>
          <div class="alarm-log-list" id="alarm-log-list"></div>
        </div>

        <!-- 5. Systemrad -->
        <div class="sys-strip">
          <div class="sys-items">
            <span class="sys-item" data-ent="sensor:ex50_firmware" data-tip="fw">EX50 FW: <strong id="sys-fw">--</strong></span>
            <span class="sys-item" data-ent="sensor:ex50_protokoll" data-tip="fw">PROTOKOLL: <strong id="sys-proto">--</strong></span>
            <span class="sys-item" data-ent="sensor:ex50_klocka" data-tip="clock">KLOCKA: <strong id="sys-clock">--</strong></span>
            <span class="sys-item" data-ent="sensor:flaktlage" data-tip="fan_mode">FLÄKT: <strong id="sys-fan-mode">--</strong></span>
            <span class="sys-item" data-ent="sensor:esphome_version" data-tip="fw">ESPHOME: <strong id="sys-esphome">--</strong></span>
          </div>
          <span class="sys-ver">KORT v2026.12.23.03</span>
        </div>
      </ha-card>
    `;

    this._applyThemeAndVariant();

    this.shadowRoot.querySelectorAll(".sw-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._userPickedVariant = true;
        this._activeVariant = btn.dataset.var;
        this._applyThemeAndVariant();
      });
    });

    const themeBtn = this.shadowRoot.getElementById("btn-theme");
    if (themeBtn) {
      themeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._themePref = this._themePref === "auto"
          ? "dark"
          : (this._themePref === "dark" ? "light" : "auto");
        this._saveThemePref(this._themePref);
        this._applyThemeAndVariant();
        if (this._hass) this._update();
      });
    }

    this.shadowRoot.querySelectorAll("[data-ent]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const [dom, suf] = el.getAttribute("data-ent").split(":");
        this._openMoreInfo(this._eid(dom, suf));
      });
    });

    this.shadowRoot.querySelectorAll("[data-special='power']").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const pEnt = this._resolvePowerEntity();
        this._openMoreInfo(pEnt || this._eid("sensor", "kompressor_ineffekt"));
      });
    });

    this.shadowRoot.querySelectorAll("[data-special='curve']").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const ctrlEnt = this._eid("number", "varmekurva_styrning");
        if (this._hass && this._hass.states && this._hass.states[ctrlEnt]) {
          this._openMoreInfo(ctrlEnt);
        } else {
          this._openMoreInfo(this._eid("sensor", "varmekurva"));
        }
      });
    });

    const bAlarmEl = this.shadowRoot.getElementById("b-alarm");
    if (bAlarmEl) {
      bAlarmEl.addEventListener("click", (e) => {
        e.stopPropagation();
        const generalOn = this._val("binary_sensor", "driftlarm") === "on";
        this._openMoreInfo(this._eid("binary_sensor", generalOn ? "driftlarm" : "larm"));
      });
    }

    const alarmToggleEl = this.shadowRoot.getElementById("btn-alarm-toggle");
    if (alarmToggleEl) {
      alarmToggleEl.addEventListener("click", (e) => {
        e.stopPropagation();
        this._alarmExpanded = !this._alarmExpanded;
        this._renderAlarmLog(
          this._val("sensor", "larmlogg_historik"),
          this._val("sensor", "senaste_larmlogg")
        );
      });
    }

    // Level 3 ESPHome controls
    const bindSwitch = (btnId, suffix) => {
      const btn = this.shadowRoot.getElementById(btnId);
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._callService("switch", "toggle", this._eid("switch", suffix));
      });
    };
    bindSwitch("ctrl-allow-write", "tillat_styrning_ex50");
    bindSwitch("ctrl-sw-poll", "aktiv_givarpolling");
    bindSwitch("ctrl-sw-sniffer", "rs485_sniffer");
    bindSwitch("ctrl-sw-sim", "simuleringslage");

    const stepCurve = (delta) => {
      const allowOn = this._val("switch", "tillat_styrning_ex50") === "on";
      if (!allowOn) return;
      const curRaw = this._rawNum(this._eid("number", "varmekurva_styrning"),
        this._rawNum(this._eid("sensor", "varmekurva"), null));
      if (curRaw === null) return;
      const next = Math.max(1.0, Math.min(8.0, Math.round((curRaw + delta) * 10) / 10));
      if (Math.abs(next - curRaw) < 0.05) return;
      this._callService("number", "set_value", this._eid("number", "varmekurva_styrning"), { value: next });
      this._setPollFeedback(`KURVA -> ${next.toFixed(1)}`);
    };
    const decBtn = this.shadowRoot.getElementById("ctrl-curve-dec");
    const incBtn = this.shadowRoot.getElementById("ctrl-curve-inc");
    if (decBtn) decBtn.addEventListener("click", (e) => { e.stopPropagation(); stepCurve(-0.1); });
    if (incBtn) incBtn.addEventListener("click", (e) => { e.stopPropagation(); stepCurve(0.1); });

    const btnFilter = this.shadowRoot.getElementById("ctrl-btn-filter");
    if (btnFilter) {
      btnFilter.addEventListener("click", (e) => {
        e.stopPropagation();
        this._callService("button", "press", this._eid("button", "uppdatera_filterdagar"));
        this._setPollFeedback("FILTER SKICKAD");
      });
    }
    const btnEnergy = this.shadowRoot.getElementById("ctrl-btn-energy");
    if (btnEnergy) {
      btnEnergy.addEventListener("click", (e) => {
        e.stopPropagation();
        this._callService("button", "press", this._eid("button", "uppdatera_energi_drifttid"));
        this._setPollFeedback("ENERGI SKICKAD");
      });
    }

    this._bindTooltips();
  }

  _update() {
    if (!this._hass || !this._built) return;
    const isLight = !this._isDarkMode();
    const auxAccent = isLight ? "#b45309" : "#fbbf24";

    this._setText("hdr-title", this._config.title || "COMFORTZONE EX50");

    // Read all 71 entities
    const outdoor = this._val("sensor", "utetemperatur", 1);
    const indoor = this._val("sensor", "innetemperatur", 1);
    const indoorRound = this._val("sensor", "innetemperatur", 0);
    const roomTarget = this._val("sensor", "innetemperatur_borvarde", 1);
    const extract = this._val("sensor", "franluft", 1) || indoor;
    const exhaust = this._val("sensor", "avluft", 1);
    const evap = this._val("sensor", "forangare", 1);
    const hotGas = this._val("sensor", "hetgas", 1);
    const exchOut = this._val("sensor", "varmevaxlare_ut", 1);
    const fan = this._num("sensor", "flakthastighet", 0);
    const fanMode = this._val("sensor", "flaktlage");
    const hz = this._num("sensor", "kompressor", 0);
    const compTargetHz = this._val("sensor", "kompressor_borfrekvens", 1);
    const compStatusRaw = this._val("sensor", "kompressorstatus");
    const heatW = Math.round(this._num("sensor", "varmepumpseffekt", 0));
    const auxW = Math.round(this._num("sensor", "tillskottsel", 0));
    const totalHeatRaw = this._rawNum(this._eid("sensor", "total_varmeeffekt"), null);
    const totalHeatW = totalHeatRaw !== null ? Math.round(totalHeatRaw) : (heatW + auxW);
    const compInRaw = this._rawNum(this._eid("sensor", "kompressor_ineffekt"), null);
    const compInW = compInRaw !== null ? Math.round(compInRaw) : null;
    const ex50CopRaw = this._rawNum(this._eid("sensor", "cop"), null);
    const hw = this._val("sensor", "varmvatten", 1);
    const hwNum = this._num("sensor", "varmvatten", 0);
    const hwTarget = this._val("sensor", "varmvatten_borvarde", 1);
    const hwUserTarget = this._val("sensor", "varmvatten_anvandarborvarde", 1);
    const hwHyst = this._val("sensor", "varmvatten_hysteres", 1);
    const hwPrio = this._val("sensor", "varmvattenprioritet");
    const extraHwTarget = this._val("sensor", "extra_varmvatten_borvarde", 1);
    const extraHwTimeRaw = this._rawNum(this._eid("sensor", "extra_varmvatten_tid"), null);
    const extraHwTime = extraHwTimeRaw !== null ? Math.round(extraHwTimeRaw) : null;
    const supply = this._val("sensor", "framledning", 1);
    const target = this._val("sensor", "framledning_borvarde", 1);
    const ret = this._val("sensor", "retur", 1);
    const dt = this._val("sensor", "delta_t", 1);
    const curveNum = this._rawNum(this._eid("number", "varmekurva_styrning"),
      this._rawNum(this._eid("sensor", "varmekurva"), null));
    const curve = curveNum !== null ? curveNum.toFixed(1) : null;
    const holidayRaw = this._rawNum(this._eid("sensor", "semesterdagar"), null);
    const holidayDays = holidayRaw !== null ? Math.round(holidayRaw) : null;
    const condTemp = this._val("sensor", "kondenseringstemperatur", 1);
    const condPress = this._val("sensor", "kondenseringstryck", 1);
    const evapPress = this._val("sensor", "forangningstryck", 1);
    const pressRatio = this._val("sensor", "tryckforhallande", 1);
    const expValveTgt = this._val("sensor", "expansionsventil_borvarde", 1);
    const expValveDiff = this._val("sensor", "expansionsventil_overhettning", 1);
    const energyCompRaw = this._rawNum(this._eid("sensor", "energi_kompressor"), null);
    const energyHwRaw = this._rawNum(this._eid("sensor", "energi_varmvatten"), null);
    const energyAuxRaw = this._rawNum(this._eid("sensor", "energi_elpatron"), null);
    const runtimeCompRaw = this._rawNum(this._eid("sensor", "drifttid_kompressor"), null);
    const runtimeTotalRaw = this._rawNum(this._eid("sensor", "drifttid_total"), null);
    const alarmMaskRaw = this._rawNum(this._eid("sensor", "larmbitmask"), null);
    const ledRaw = this._rawNum(this._eid("sensor", "panel_led_ljusstyrka"), null);
    const ledLevel = ledRaw !== null ? Math.max(0, Math.min(6, Math.round(ledRaw))) : null;
    const ex50Fw = this._val("sensor", "ex50_firmware");
    const ex50Proto = this._val("sensor", "ex50_protokoll");
    const esphomeVer = this._val("sensor", "esphome_version");
    const ex50Clock = this._val("sensor", "ex50_klocka");
    const lastAlarmLog = this._val("sensor", "senaste_larmlogg");
    const lastFilterReset = this._val("sensor", "senaste_filterbyte");
    const alarmLogHist = this._val("sensor", "larmlogg_historik");

    // Binary sensors
    const compSensorOn = this._val("binary_sensor", "kompressor_aktiv") === "on";
    const auxSensorOn = this._val("binary_sensor", "elpatron_aktiv") === "on";
    const defrostOn = this._val("binary_sensor", "avfrostning") === "on";
    const valveHwOn = this._val("binary_sensor", "vaxelventil_varmvatten") === "on";
    const dhwBoostOn = this._val("binary_sensor", "extra_varmvatten_aktiv") === "on";
    const alarmOn = this._val("binary_sensor", "larm") === "on";
    const generalAlarmOn = this._val("binary_sensor", "driftlarm") === "on";
    const filterAlarmRaw = this._val("binary_sensor", "filterlarm") === "on";
    const autoDstRaw = this._val("binary_sensor", "automatisk_sommartid");
    const coolingRaw = this._val("binary_sensor", "kyllage");

    // Switches
    const allowWriteOn = this._val("switch", "tillat_styrning_ex50") === "on";
    const swPollOn = this._val("switch", "aktiv_givarpolling") === "on";
    const swSnifferOn = this._val("switch", "rs485_sniffer") === "on";
    const swSimOn = this._val("switch", "simuleringslage") === "on";

    const compRunning = compSensorOn || hz > 0.5 || heatW > 50;
    const auxActive = auxSensorOn || auxW > 50;
    const anyAlarm = alarmOn || generalAlarmOn;

    // External meter (e.g. Glow) with fallback to EX50
    const pEnt = this._resolvePowerEntity();
    const dEnt = this._resolveDailyEnergyEntity();
    const meterRaw = this._rawNum(pEnt, null);
    const dailyKwh = this._rawNum(dEnt, null);
    const usingGlow = meterRaw !== null;
    const elecW = usingGlow ? Math.round(meterRaw) : compInW;
    const elecTxt = this._fmtW(elecW);
    const copSource = usingGlow ? "UPPMÄTT" : (ex50CopRaw !== null || compInW !== null ? "EX50" : "--");

    let realCop = 0;
    if (usingGlow) {
      if (meterRaw > 50 && totalHeatW > 100) realCop = Math.min(10, totalHeatW / meterRaw);
    } else if (ex50CopRaw !== null && ex50CopRaw > 0) {
      realCop = Math.min(15, ex50CopRaw);
    } else if (compInW !== null && compInW >= 50 && heatW > 50) {
      realCop = Math.min(15, heatW / compInW);
    }
    const copTxt = realCop > 0.1 ? realCop.toFixed(2) : "--";
    const ex50CopTxt = ex50CopRaw !== null && ex50CopRaw > 0 ? ex50CopRaw.toFixed(2) : "--";

    // Filter status
    const filterDaysRaw = this._rawNum(this._eid("sensor", "filterbyte_dagar"), null);
    const filterDays = filterDaysRaw !== null ? Math.round(filterDaysRaw) : null;
    const filterStatusRaw = this._val("sensor", "filterstatus");
    const filterStatusLow = filterStatusRaw ? filterStatusRaw.toLowerCase() : "";
    const filterAlarmOn = filterAlarmRaw || filterDays === 0 || filterStatusLow.includes("byt");
    const filterWarnOn = !filterAlarmOn && ((filterDays !== null && filterDays <= 14) || filterStatusLow.includes("snart"));

    const bFilter = this.shadowRoot.getElementById("b-filter");
    if (bFilter) {
      bFilter.textContent = filterAlarmOn
        ? "FILTER: BYT NU"
        : (filterDays !== null ? `FILTER: ${filterDays} D` : "FILTER: --");
      bFilter.className = `badge${filterAlarmOn ? " active" : (filterWarnOn ? " warn" : (filterDays !== null ? " ok" : ""))}`;
    }

    const bAlarm = this.shadowRoot.getElementById("b-alarm");
    if (bAlarm) {
      bAlarm.textContent = anyAlarm ? "LARM: AKTIVT" : "LARM: OK";
      bAlarm.className = `badge ${anyAlarm ? "active" : "ok"}`;
    }

    // Derived operating mode & hero theme
    const modeRaw = this._val("sensor", "driftlage");
    let modeTxt = this._translateMode(modeRaw);
    if (defrostOn) modeTxt = "AVFROSTNING";
    else if (modeTxt === "GOLV + VV" && auxActive) modeTxt = "GOLV + VV + EL";
    else if (modeTxt === "GOLVVÄRME" && auxActive) modeTxt = "GOLVVÄRME + EL";
    else if (modeTxt === "VARMVATTEN" && auxActive) modeTxt = "VARMVATTEN + EL";
    else if (modeTxt === "VARMVATTEN" && dhwBoostOn) modeTxt = "EXTRA VARMVATTEN";
    else if (modeTxt === "FRÅNKOPPLAD" && (compRunning || auxActive)) modeTxt = valveHwOn ? "VARMVATTEN" : "GOLVVÄRME";

    const isDhwActive = !defrostOn && (
      modeTxt.includes("VARMVATTEN") ||
      modeTxt.includes("+ VV") ||
      modeTxt === "VV" ||
      modeTxt.startsWith("VV ") ||
      (valveHwOn && (compRunning || auxActive))
    );
    const isBothMode = !defrostOn && modeTxt.includes("+ VV");
    const isFloorActive = !defrostOn && (
      modeTxt.includes("GOLVVÄRME") ||
      modeTxt.includes("GOLV +") ||
      (!isDhwActive && (compRunning || auxActive))
    );

    let modeKey = "idle";
    let glowColor = "#22c55e";
    let glowOp = 0.0;
    let heroSub = `Börvärden uppfyllda · endast grundventilation aktiv (${elecTxt})`;
    if (defrostOn) {
      modeKey = "defrost";
      glowColor = "#06b6d4";
      glowOp = 0.34;
      heroSub = `Smälter frost på förångaren · kompressor pausad (${elecTxt})`;
    } else if (auxActive) {
      modeKey = "aux";
      glowColor = "#f59e0b";
      glowOp = 0.36;
      heroSub = `Elpatron stöttar kompressorn (+${this._fmtW(auxW)} direktel)`;
    } else if (isBothMode) {
      modeKey = "both";
      glowColor = "#f97316";
      glowOp = 0.34;
      heroSub = `Samtidig värme- och varmvattendrift (${this._fmtW(heatW)})`;
    } else if (isDhwActive) {
      modeKey = "dhw";
      glowColor = "#ef4444";
      glowOp = 0.34;
      heroSub = `Värmer varmvattenberedaren · ${hw || "--"} °C mot börvärde ${hwTarget || "--"} °C`;
    } else if (isFloorActive) {
      modeKey = "heating";
      glowColor = "#22c55e";
      glowOp = 0.30;
      heroSub = `Värmer golvslingor · framledning ${supply || "--"} °C mot börvärde ${target || "--"} °C`;
    } else if (!modeRaw && !compRunning) {
      heroSub = "Väntar på driftstatus från EX50...";
    }

    const rootCard = this.shadowRoot.querySelector(".cz-card");
    if (rootCard) rootCard.setAttribute("data-mode", modeKey);
    const heroIconEl = this.shadowRoot.getElementById("hero-icon");
    if (heroIconEl) heroIconEl.innerHTML = CZ_ICONS[modeKey] || CZ_ICONS.idle;
    this._setText("hero-title", modeTxt === "VILA" ? "VILA" : modeTxt);
    this._setText("hero-sub", heroSub);
    const heroDot = this.shadowRoot.getElementById("hero-dot");
    if (heroDot) heroDot.classList.toggle("paused", modeKey === "idle");

    const auxFmt = this._fmtW(auxW);
    const pillFloor = this.shadowRoot.getElementById("pill-floor");
    const pillDhw = this.shadowRoot.getElementById("pill-dhw");
    const pillDefrost = this.shadowRoot.getElementById("pill-defrost");
    const pillAux = this.shadowRoot.getElementById("pill-aux");
    if (pillFloor) pillFloor.classList.toggle("on", isFloorActive);
    if (pillDhw) pillDhw.classList.toggle("on", isDhwActive);
    if (pillDefrost) pillDefrost.classList.toggle("on", defrostOn);
    if (pillAux) {
      pillAux.classList.toggle("on", auxActive);
      pillAux.classList.toggle("aux-hot", auxActive);
    }
    this._setText("pill-aux-lbl", auxActive ? `ELPATRON · ${auxFmt}` : "ELPATRON");

    // Ambient halo follows mode (red on alarm); LED strip ALWAYS green in normal op, blinking red ONLY on alarm
    const haloColor = anyAlarm ? "#ef4444" : glowColor;
    const haloOp = anyAlarm ? 0.36 : glowOp;
    ["cab-glow-stop", "xr-glow-stop"].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) {
        el.setAttribute("stop-color", haloColor);
        el.setAttribute("stop-opacity", String(haloOp));
      }
    });
    ["cab-glow-mid", "xr-glow-mid"].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) {
        el.setAttribute("stop-color", haloColor);
        el.setAttribute("stop-opacity", (haloOp * 0.25).toFixed(2));
      }
    });
    const auxAmbient = auxActive && !anyAlarm;
    ["cab-ambient-halo", "xr-ambient-halo"].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.classList.toggle("aux-ambient-pulse", auxAmbient);
    });

    const ledMain = anyAlarm ? "#ef4444" : "#22c55e";
    const ledHalo = anyAlarm ? "#f87171" : "#4ade80";
    const cbLed = this.shadowRoot.getElementById("cb-led");
    const cbHalo = this.shadowRoot.getElementById("cb-led-halo");
    const cbRing = this.shadowRoot.getElementById("cb-oled-ring");
    const xrLed = this.shadowRoot.getElementById("xr-led");
    if (cbLed) { cbLed.setAttribute("stroke", ledMain); cbLed.classList.toggle("alarm", anyAlarm); }
    if (cbHalo) { cbHalo.setAttribute("stroke", ledHalo); cbHalo.classList.toggle("alarm", anyAlarm); }
    if (cbRing) cbRing.setAttribute("stroke", ledMain);
    if (xrLed) { xrLed.setAttribute("fill", ledMain); xrLed.classList.toggle("alarm", anyAlarm); }

    // Flow animations
    const fanActive = fan > 1;
    const fanDur = `${Math.max(0.55, 2.5 - (fan / 100) * 1.6).toFixed(2)}s`;
    ["xr-fan-rotor", "xr-card-fan-rotor", "cb-fan-rotor"].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (!el) return;
      el.classList.toggle("paused", !fanActive);
      el.style.setProperty("--fan-dur", fanDur);
    });
    [
      "cb-flow-in-mist", "cb-flow-out-mist", "cb-flow-in-chevrons", "cb-flow-out-chevrons",
      "xr-air-in-mist", "xr-air-out-mist", "xr-air-in-chevrons", "xr-air-out-chevrons",
      "xr-air-in-int", "xr-air-out-int", "xr-air-in-int-chevrons", "xr-air-out-int-chevrons"
    ].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.classList.toggle("paused", !fanActive);
    });

    const dhwFlowActive = isDhwActive && (compRunning || auxActive);
    const floorFlowActive = (!isDhwActive || isBothMode) && (compRunning || auxActive || parseFloat(dt || "0") > 0.2);
    const hydMainActive = compRunning || auxActive || floorFlowActive || dhwFlowActive;

    const supNum = supply !== null ? parseFloat(supply) : null;
    const retNum = ret !== null ? parseFloat(ret) : null;
    const retIndicatesDhw = supNum !== null && retNum !== null && retNum > supNum + 5.0 && retNum > 36.0;
    const valveOnDhw = !defrostOn && (valveHwOn || dhwFlowActive || retIndicatesDhw);
    const cbFloorFlowActive = !valveOnDhw && (compRunning || auxActive || parseFloat(dt || "0") > 0.2);

    ["xr-ref-cold", "xr-ref-hot"].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.classList.toggle("paused", !compRunning);
    });
    const hydInt = this.shadowRoot.getElementById("xr-hyd-internal");
    if (hydInt) {
      hydInt.classList.toggle("paused", !hydMainActive);
      hydInt.setAttribute("stroke", dhwFlowActive ? "#ef4444" : "#fb923c");
    }
    ["cb-flow-sup", "cb-flow-ret"].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.classList.toggle("paused", !cbFloorFlowActive);
    });
    ["xr-hyd-floor", "xr-flow-sup", "xr-flow-ret"].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.classList.toggle("paused", !floorFlowActive);
    });
    ["cb-flow-dhw", "xr-flow-dhw"].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.classList.toggle("paused", !dhwFlowActive);
    });
    const valveDot = this.shadowRoot.getElementById("xr-valve-dot");
    if (valveDot) {
      valveDot.setAttribute("fill", dhwFlowActive ? "#ef4444" : (floorFlowActive ? "#f97316" : "#64748b"));
    }

    // Derived labels
    const compSt = this._formatCompStatus(compStatusRaw, compRunning, defrostOn);
    const airDrop = (extract !== null && exhaust !== null)
      ? (parseFloat(extract) - parseFloat(exhaust)).toFixed(1)
      : null;
    const fanModeUp = fanMode ? fanMode.toUpperCase() : "--";
    const hwPrioUp = hwPrio ? hwPrio.toUpperCase() : "--";
    const hwExtraTxt = dhwBoostOn ? "EXTRA VV PÅ" : `PRIO: ${hwPrioUp}`;
    const supLbl = isDhwActive ? "VÄRMEBÄRARE FRAM (VV)" : "VÄRMEBÄRARE FRAM";
    const retLbl = isDhwActive ? "VÄRMEBÄRARE RETUR (VV)" : "VÄRMEBÄRARE RETUR";
    const cbSupLbl = "VÄRMEBÄRARE FRAM";
    const cbRetLbl = valveOnDhw ? "VÄRMEBÄRARE RETUR (VV)" : "VÄRMEBÄRARE RETUR";
    const cbRetSub = valveOnDhw
      ? "VÄXELVENTIL: VARMVATTEN"
      : (dt !== null ? `VÄRME ΔT: ${dt} °C` : "VÄRME ΔT: -- °C");
    const curveLbl = curve !== null ? `KURVA ${curve}` : "KURVA --";
    const footerStatusTxt = realCop > 0.1
      ? copSource
      : (defrostOn ? "AVFROST" : "VILA");

    // 1. RÖNTGEN updates
    this._setText("xr-extract", extract !== null ? `${extract} °C` : "-- °C");
    this._setText("xr-room-target", roomTarget !== null ? `BÖRVÄRDE: ${roomTarget} °C` : "BÖRVÄRDE: -- °C");
    this._setText("xr-fan", `${Math.round(fan)} %`);
    this._setText("xr-fan-mode", `LÄGE: ${fanModeUp}`);
    this._setText("xr-exhaust", exhaust !== null ? `${exhaust} °C` : "-- °C");
    this._setText("xr-outdoor", outdoor !== null ? `${outdoor} °C` : "-- °C");
    this._setText("xr-hw-lbl", dhwFlowActive ? (dhwBoostOn ? "EXTRA VV" : "VV LADDAR") : "VARMVATTEN");
    this._setText("xr-hw", hw !== null ? `${hw} °C` : "-- °C");
    this._setText("xr-hw-target", hwTarget !== null ? `BÖRV: ${hwTarget} °C` : "BÖRV: -- °C");
    this._setText("xr-hw-extra", hwExtraTxt);
    this._setText("xr-hz", `${hz.toFixed(1)} Hz`);
    this._setText("xr-comp-status", compSt.short);
    this._setText("xr-aux", auxFmt);
    this._setText("xr-hotgas", hotGas !== null ? `HETGAS: ${hotGas} °C` : "HETGAS: -- °C");
    this._setText("xr-sup-lbl", supLbl);
    this._setText("xr-supply", supply !== null ? `${supply} °C` : "-- °C");
    this._setText("xr-curve", curveLbl);
    this._setText("xr-target", target !== null ? `BÖRVÄRDE: ${target} °C` : "BÖRVÄRDE: -- °C");
    this._setText("xr-ret-lbl", retLbl);
    this._setText("xr-return", ret !== null ? `${ret} °C` : "-- °C");
    this._setText("xr-dt", dt !== null ? `VÄRME ΔT: ${dt} °C` : "VÄRME ΔT: -- °C");

    const xrFilterBox = this.shadowRoot.getElementById("xr-filter-box");
    if (xrFilterBox) {
      xrFilterBox.setAttribute("stroke", filterAlarmOn ? "#ef4444" : (filterWarnOn ? "#f59e0b" : (filterDays !== null ? "#22c55e" : "#94a3b8")));
    }
    const xrHwShell = this.shadowRoot.getElementById("xr-hw-shell");
    if (xrHwShell) {
      xrHwShell.setAttribute("stroke", dhwFlowActive ? "#ef4444" : "#64748b");
      xrHwShell.setAttribute("stroke-width", dhwFlowActive ? "2.6" : "2");
    }
    const xrCompShell = this.shadowRoot.getElementById("xr-comp-shell");
    if (xrCompShell) xrCompShell.setAttribute("stroke", compRunning ? "#22c55e" : "#64748b");

    // RÖNTGEN ELPATRON 4-signal visualization
    const xrAuxHalo = this.shadowRoot.getElementById("xr-aux-coil-halo");
    const xrAuxCoil = this.shadowRoot.getElementById("xr-aux-coil");
    const xrAuxBox = this.shadowRoot.getElementById("xr-aux-box");
    const xrAuxWire = this.shadowRoot.getElementById("xr-aux-wire");
    const xrAuxBadge = this.shadowRoot.getElementById("xr-aux-bolt-badge");
    const xrAuxRing = this.shadowRoot.getElementById("xr-aux-bolt-ring");
    const xrAuxIcon = this.shadowRoot.getElementById("xr-aux-bolt-icon");
    if (xrAuxHalo) { xrAuxHalo.classList.toggle("active", auxActive); xrAuxHalo.setAttribute("opacity", auxActive ? "0.9" : "0"); }
    if (xrAuxCoil) {
      xrAuxCoil.setAttribute("stroke", auxActive ? "#fbbf24" : "#e2e8f0");
      xrAuxCoil.setAttribute("stroke-opacity", auxActive ? "1" : "0.65");
      xrAuxCoil.setAttribute("stroke-width", auxActive ? "3.6" : "3.2");
    }
    if (xrAuxBox) {
      xrAuxBox.setAttribute("stroke", auxActive ? "#f59e0b" : "var(--cab-stroke)");
      xrAuxBox.setAttribute("stroke-width", auxActive ? "2.4" : "1.4");
    }
    if (xrAuxWire) {
      xrAuxWire.setAttribute("stroke", auxActive ? "#f59e0b" : "#64748b");
      xrAuxWire.setAttribute("stroke-width", auxActive ? "2.2" : "1.5");
    }
    if (xrAuxBadge) xrAuxBadge.setAttribute("opacity", auxActive ? "1" : "0.32");
    if (xrAuxRing) {
      xrAuxRing.setAttribute("fill", auxActive ? "rgba(245,158,11,0.22)" : "rgba(148,163,184,0.14)");
      xrAuxRing.setAttribute("stroke", auxActive ? "#f59e0b" : "var(--cab-stroke)");
    }
    if (xrAuxIcon) xrAuxIcon.setAttribute("fill", auxActive ? auxAccent : "var(--text-muted)");

    // 2. SKÅP updates (5+5 spegelvänd layout, Förslag A: KOMPRESSOR med COP/W UT + ny EL-ruta)
    this._setText("cb-oled-temp", indoorRound !== null ? `${indoorRound}°C` : "--°C");
    this._setText("cb-indoor", indoor !== null ? `${indoor} °C` : "-- °C");
    this._setText("cb-extract", extract !== null ? `${extract} °C` : "-- °C");
    this._setText("cb-extract-target", roomTarget !== null ? `BÖRV ${roomTarget}°` : "BÖRV --");
    this._setText("cb-extract-sub", evap !== null ? `FÖRÅNGARE: ${evap} °C` : "FÖRÅNGARE: -- °C");
    this._setText("cb-room-target", roomTarget !== null ? `BÖRVÄRDE: ${roomTarget} °C` : "BÖRVÄRDE: -- °C");
    this._setText("cb-exhaust", exhaust !== null ? `${exhaust} °C` : "-- °C");
    this._setText("cb-ex-sub", airDrop !== null ? `ÅTERV. ΔT: ${airDrop} °C` : "ÅTERV. ΔT: -- °C");
    this._setText("cb-fan", `${Math.round(fan)} %`);
    this._setText("cb-fan-mode", `LÄGE: ${fanModeUp}`);
    this._setText("cb-outdoor", outdoor !== null ? `${outdoor} °C` : "-- °C");
    this._setText("cb-defrost", defrostOn ? "AVFROSTNING: PÅ" : (hotGas !== null ? `HETGAS: ${hotGas} °C` : "AVFROSTNING: AV"));

    this._setText("cb-hw-target", hwTarget !== null ? `BÖRV ${hwTarget}°` : "BÖRV --");
    this._setText("cb-hw", hw !== null ? `${hw} °C` : "-- °C");
    this._setText(
      "cb-hw-sub",
      dhwBoostOn ? "EXTRA VV · AKTIV" : (dhwFlowActive ? "STATUS: VÄRMER" : `PRIO: ${hwPrioUp}`)
    );
    const cbHwCard = this.shadowRoot.getElementById("cb-hw-card");
    if (cbHwCard) {
      cbHwCard.setAttribute("stroke", "#ef4444");
      cbHwCard.setAttribute("stroke-width", dhwFlowActive ? "2.4" : "1.6");
    }

    this._setText("cb-el-lbl", usingGlow ? "EL · ELMÄTARE" : "EL · KOMPR. IN");
    this._setText(
      "cb-el-kwh",
      dailyKwh !== null
        ? `${dailyKwh.toFixed(2)} kWh`
        : (energyCompRaw !== null ? `${Math.round(energyCompRaw)} kWh` : "EX50")
    );
    this._setText("cb-el-w", elecTxt);
    const cbElW = this.shadowRoot.getElementById("cb-el-w");
    if (cbElW) cbElW.style.fill = auxActive ? auxAccent : "";
    const cbElCard = this.shadowRoot.getElementById("cb-el-card");
    if (cbElCard) {
      cbElCard.classList.toggle("cb-el-card-hot", auxActive);
      cbElCard.setAttribute("stroke", auxActive ? "#f59e0b" : "var(--cab-stroke)");
    }
    const cbElWire = this.shadowRoot.getElementById("cb-el-wire");
    if (cbElWire) cbElWire.classList.toggle("hot", auxActive);
    const cbElRing = this.shadowRoot.getElementById("cb-el-ring");
    if (cbElRing) {
      cbElRing.setAttribute("fill", auxActive ? "rgba(245,158,11,0.24)" : "rgba(148,163,184,0.14)");
      cbElRing.setAttribute("stroke", auxActive ? "#f59e0b" : "rgba(148,163,184,0.45)");
    }
    const cbElBolt = this.shadowRoot.getElementById("cb-el-bolt");
    if (cbElBolt) cbElBolt.setAttribute("fill", auxActive ? auxAccent : "var(--text-muted)");
    this._setText("cb-aux", `ELPATRON: AV (0 W)`);
    const cbAuxTxt = this.shadowRoot.getElementById("cb-aux");
    const cbAuxPill = this.shadowRoot.getElementById("cb-aux-pill");
    const cbAuxPillTxt = this.shadowRoot.getElementById("cb-aux-pill-txt");
    if (cbAuxTxt) cbAuxTxt.setAttribute("opacity", auxActive ? "0" : "1");
    if (cbAuxPill) cbAuxPill.setAttribute("opacity", auxActive ? "1" : "0");
    if (cbAuxPillTxt) {
      cbAuxPillTxt.textContent = `ELPATRON AKTIV · ${auxFmt}`;
      cbAuxPillTxt.setAttribute("fill", isLight ? "#92400e" : "#fcd34d");
    }

    const cbCompCard = this.shadowRoot.getElementById("cb-comp-card");
    if (cbCompCard) cbCompCard.setAttribute("stroke", compRunning ? "#22c55e" : "var(--cab-stroke)");
    this._setText("cb-lcd-hz", `${hz.toFixed(1)} Hz`);
    this._setText("cb-cop", realCop > 0.1 ? `COP ${copTxt}` : "COP --");
    const cbCop = this.shadowRoot.getElementById("cb-cop");
    if (cbCop) cbCop.style.fill = realCop > 0.1 ? "var(--cop-color)" : "var(--text-muted)";
    this._setText("cb-comp-status", `${this._fmtW(totalHeatW)} UT · ${compSt.short}`);
    this._setText("cb-sup-lbl", cbSupLbl);
    const cbSupCard = this.shadowRoot.getElementById("cb-sup-card");
    if (cbSupCard) cbSupCard.setAttribute("stroke", valveOnDhw ? "var(--cab-stroke)" : "#f97316");
    this._setText("cb-supply", supply !== null ? `${supply} °C` : "-- °C");
    this._setText("cb-curve", curveLbl);
    this._setText("cb-target", target !== null ? `BÖRVÄRDE: ${target} °C` : "BÖRVÄRDE: -- °C");
    this._setText("cb-ret-lbl", cbRetLbl);
    const cbRetCard = this.shadowRoot.getElementById("cb-ret-card");
    if (cbRetCard) cbRetCard.setAttribute("stroke", valveOnDhw ? "#ef4444" : "#3b82f6");
    this._setText("cb-return", ret !== null ? `${ret} °C` : "-- °C");
    this._setText("cb-dt", cbRetSub);

    // 3. PANEL (3 levels, 71 entities)
    // Level 1 gauges
    this._setArc("pn-arc-hz", hz / 90);
    const pnArcHz = this.shadowRoot.getElementById("pn-arc-hz");
    if (pnArcHz) pnArcHz.setAttribute("stroke", compRunning ? "#22c55e" : (defrostOn ? "#06b6d4" : "#64748b"));
    this._setText("pn-g-hz", `${hz.toFixed(1)} Hz`);
    this._setText("pn-g-hz-sub", `BÖRV ${compTargetHz || "--"} Hz · ${compSt.full}`);

    this._setArc("pn-arc-cop", realCop / 5.5);
    this._setText("pn-g-cop", copTxt);
    this._setText("pn-g-cop-sub", `EX50: ${ex50CopTxt} · ${footerStatusTxt}`);

    this._setArc("pn-arc-pwr", totalHeatW / 6000);
    const pnArcPwr = this.shadowRoot.getElementById("pn-arc-pwr");
    if (pnArcPwr) pnArcPwr.setAttribute("stroke", auxActive ? "#f59e0b" : "#f97316");
    this._setText("pn-g-pwr", this._fmtW(heatW));
    const pnPwrSub = this.shadowRoot.getElementById("pn-g-pwr-sub");
    if (pnPwrSub) {
      pnPwrSub.textContent = auxActive
        ? `TOT ${this._fmtW(totalHeatW)} · EL +${auxFmt}`
        : `TOT ${this._fmtW(totalHeatW)} · EL 0 W`;
      pnPwrSub.style.color = auxActive ? auxAccent : "";
    }
    const pnPwrCard = this.shadowRoot.getElementById("pn-g-pwr-card");
    if (pnPwrCard) pnPwrCard.classList.toggle("aux-active", auxActive);

    this._setArc("pn-arc-hw", (hwNum - 25) / 40);
    this._setText("pn-g-hw", hw !== null ? `${hw} °C` : "-- °C");
    this._setText("pn-g-hw-sub", `BÖRV ${hwTarget || "--"} °C · ${hwPrioUp}`);

    // Level 2 Card 1: Ventilation & Inomhusklimat
    this._setPill("pn-hdr-air", fanMode ? `${Math.round(fan)} % · ${fanModeUp}` : `${Math.round(fan)} %`, "info");
    this._setText("pn-indoor", indoor !== null ? `${indoor} °C` : "-- °C");
    this._setText("pn-room-target", roomTarget !== null ? `BÖRV ${roomTarget} °C` : "BÖRV -- °C");
    this._setText("pn-extract", extract !== null ? `${extract} °C` : "-- °C");
    this._setText("pn-exhaust", exhaust !== null ? `${exhaust} °C` : "-- °C");
    this._setText("pn-air-dt", airDrop !== null ? `${airDrop} °C` : "-- °C");
    this._setText("pn-evap", evap !== null ? `${evap} °C` : "-- °C");
    this._setText("pn-fan", `${Math.round(fan)} %`);
    this._setPill("pn-fan-mode", fanModeUp, fanMode ? "info" : "muted");
    this._setText("pn-outdoor", outdoor !== null ? `${outdoor} °C` : "-- °C");
    this._setPill("pn-defrost-pill", defrostOn ? "PÅ" : "AV", defrostOn ? "info" : "muted");

    // Level 2 Card 2: Värmekrets
    this._setPill("pn-hdr-heat", curveLbl, "warn");
    this._setText("pn-supply", supply !== null ? `${supply} °C` : "-- °C");
    this._setText("pn-sup-target", target !== null ? `BÖRV ${target} °C` : "BÖRV -- °C");
    this._setText("pn-return", ret !== null ? `${ret} °C` : "-- °C");
    this._setText("pn-water-dt", dt !== null ? `${dt} °C` : "-- °C");
    this._setText("pn-curve", curve || "--");
    this._setPill("pn-curve-badge", allowWriteOn ? "STYRBAR" : "LÅST", allowWriteOn ? "amber" : "muted");
    this._setPill("pn-valve-pill", valveHwOn ? "VARMVATTEN" : "VÄRMEKRETS", valveHwOn ? "alarm" : "warn");
    this._setPill("pn-cool-pill", coolingRaw === "on" ? "PÅ" : (coolingRaw === "off" ? "AV" : "--"), coolingRaw === "on" ? "info" : "muted");
    this._setText("pn-holiday", holidayDays !== null ? `${holidayDays} d` : "-- d");

    // Level 2 Card 3: Varmvatten & Tillskott
    const pnGrpDhw = this.shadowRoot.getElementById("pn-grp-dhw");
    if (pnGrpDhw) pnGrpDhw.classList.toggle("aux-active", auxActive);
    if (auxActive) this._setPill("pn-hdr-dhw", `ELPATRON · ${auxFmt}`, "amber");
    else if (dhwFlowActive) this._setPill("pn-hdr-dhw", dhwBoostOn ? "EXTRA VV" : "VÄRMER VV", "alarm");
    else this._setPill("pn-hdr-dhw", "REDO", "muted");
    this._setText("pn-hw", hw !== null ? `${hw} °C` : "-- °C");
    this._setText("pn-hw-target", hwTarget !== null ? `BÖRV ${hwTarget} °C` : "BÖRV -- °C");
    const hwUserHystTxt = (hwUserTarget !== null || hwHyst !== null)
      ? `${hwUserTarget || "--"} °C · ±${hwHyst || "--"} °C`
      : "--";
    this._setText("pn-hw-user-hyst", hwUserHystTxt);
    this._setPill("pn-hw-prio", hwPrioUp, hwPrioUp.includes("HÖG") ? "warn" : (hwPrio ? "info" : "muted"));
    const extraHwCfgTxt = extraHwTarget !== null
      ? (extraHwTime !== null ? `${extraHwTarget} °C / ${extraHwTime} min` : `${extraHwTarget} °C`)
      : "--";
    this._setText("pn-extra-hw-cfg", extraHwCfgTxt);
    this._setPill("pn-extra-hw-pill", dhwBoostOn ? "AKTIV" : "AV", dhwBoostOn ? "alarm" : "muted");
    this._setPill("pn-aux-pill", auxActive ? `${auxFmt} · AKTIV` : "0 W · AV", auxActive ? "amber" : "muted");
    this._setText("pn-total-heat", this._fmtW(totalHeatW));
    const pnTotHeat = this.shadowRoot.getElementById("pn-total-heat");
    if (pnTotHeat) pnTotHeat.style.color = auxActive ? auxAccent : "";
    this._setText("pn-heat-split", `VP ${this._fmtNum(heatW)} + EL ${auxFmt}`);

    // Level 2 Card 4: Kylkrets & Kompressor
    this._setPill("pn-hdr-ref", `${hz.toFixed(1)} Hz`, compRunning ? "ok" : (defrostOn ? "info" : "muted"));
    this._setPill("pn-comp-pill", compSt.full, compRunning ? "ok" : (defrostOn ? "info" : "muted"));
    this._setText("pn-hz-val", `${hz.toFixed(1)} Hz`);
    this._setText("pn-hz-target", compTargetHz !== null ? `BÖRV ${compTargetHz} Hz` : "BÖRV -- Hz");
    this._setText("pn-cond", condTemp !== null ? `${condTemp} °C` : "-- °C");
    this._setText("pn-press", `${condPress || "--"} / ${evapPress || "--"} bar`);
    this._setText("pn-ratio", pressRatio || "--");
    this._setText("pn-exp", expValveDiff !== null ? `${expValveDiff} K` : "-- K");
    this._setText("pn-exp-tgt", expValveTgt !== null ? `BÖRV ${expValveTgt} K` : "BÖRV -- K");
    this._setText("pn-hotgas", hotGas !== null ? `${hotGas} °C` : "-- °C");
    this._setText("pn-exch-out", exchOut !== null ? `${exchOut} °C` : "-- °C");

    // Level 2 Card 5: Effekt, Energi & Drifttid
    this._setPill(
      "pn-hdr-energy",
      realCop > 0.1 ? `COP ${copTxt}` : footerStatusTxt,
      realCop >= 2.5 ? "ok" : (auxActive ? "amber" : "muted")
    );
    this._setText("pn-elec", elecTxt);
    const pnElec = this.shadowRoot.getElementById("pn-elec");
    if (pnElec) pnElec.style.color = auxActive ? auxAccent : "";
    this._setText("pn-comp-in", compInW !== null ? `EX50: ${this._fmtW(compInW)}` : "EX50: -- W");
    this._setText("pn-cop-pair", copTxt);
    this._setText("pn-cop-ex50", `EX50: ${ex50CopTxt}`);
    this._setText("pn-e-comp", this._fmtInt(energyCompRaw, "kWh"));
    this._setText("pn-e-hw", this._fmtInt(energyHwRaw, "kWh"));
    this._setText("pn-e-aux", this._fmtInt(energyAuxRaw, "kWh"));
    this._setText("pn-rt-comp", this._fmtInt(runtimeCompRaw, "h"));
    this._setText("pn-rt-total", this._fmtInt(runtimeTotalRaw, "h"));

    // Level 2 Card 6: Filter, Larm & Systemstatus
    const pnGrpSys = this.shadowRoot.getElementById("pn-grp-sys");
    if (pnGrpSys) pnGrpSys.classList.toggle("alarm-active", anyAlarm);
    this._setPill(
      "pn-hdr-sys",
      anyAlarm ? "LARM AKTIVT" : (filterAlarmOn ? "BYT FILTER" : "ALLT OK"),
      anyAlarm ? "alarm" : (filterAlarmOn ? "warn" : "ok")
    );
    this._setText("pn-filter-days", filterDays !== null ? `${filterDays} d` : "-- d");
    this._setPill(
      "pn-filter-pill",
      filterAlarmOn ? "BYT NU" : (filterWarnOn ? "SNART" : (filterStatusRaw ? filterStatusRaw.toUpperCase() : "OK")),
      filterAlarmOn ? "alarm" : (filterWarnOn ? "warn" : "ok")
    );
    this._setText("pn-last-filter", lastFilterReset ? lastFilterReset.slice(0, 10) : "--");
    this._setPill("pn-alm-gen", alarmOn ? "ALLMÄNT: LARM" : "ALLMÄNT: OK", alarmOn ? "alarm" : "ok");
    this._setPill("pn-alm-drift", generalAlarmOn ? "DRIFT: LARM" : "DRIFT: OK", generalAlarmOn ? "alarm" : "ok");
    this._setPill("pn-alm-flt", filterAlarmRaw ? "FILTER: LARM" : "FILTER: OK", filterAlarmRaw ? "warn" : "ok");
    if (alarmMaskRaw !== null) {
      const maskInt = Math.round(alarmMaskRaw);
      const maskHex = maskInt.toString(16).toUpperCase().padStart(4, "0");
      this._setText("pn-alm-mask", `0x${maskHex} (${maskInt})`);
    } else {
      this._setText("pn-alm-mask", "--");
    }
    this._setText("pn-clock", ex50Clock || "--");
    this._setPill(
      "pn-dst-pill",
      autoDstRaw === "on" ? "AUTO PÅ" : (autoDstRaw === "off" ? "AUTO AV" : "--"),
      autoDstRaw === "on" ? "info" : "muted"
    );
    this._setText("pn-led-level", ledLevel !== null ? `${ledLevel} / 6` : "-- / 6");
    const ledBarsWrap = this.shadowRoot.getElementById("pn-led-bars");
    if (ledBarsWrap && ledBarsWrap.children) {
      for (let i = 0; i < ledBarsWrap.children.length; i++) {
        ledBarsWrap.children[i].classList.toggle("on", ledLevel !== null && i < ledLevel);
      }
    }
    this._setText("pn-fw-proto", `FW ${ex50Fw || "--"} · ${ex50Proto || "--"}`);
    this._setText("pn-esphome", `ESPHome ${esphomeVer || "--"}`);

    // Level 3 ESPHome controls state sync
    const allowBtn = this.shadowRoot.getElementById("ctrl-allow-write");
    if (allowBtn) {
      allowBtn.textContent = allowWriteOn ? "TILLÅT STYRNING: PÅ" : "TILLÅT STYRNING: AV";
      allowBtn.className = `pn-sw-pill${allowWriteOn ? " warn-on" : ""}`;
    }
    this._setPill("pn-hdr-ctrl", allowWriteOn ? "STYRNING AKTIV" : "SKRIVSKYDD PÅ", allowWriteOn ? "amber" : "muted");
    this._setText("ctrl-curve-val", curve || "--");
    const decBtn = this.shadowRoot.getElementById("ctrl-curve-dec");
    const incBtn = this.shadowRoot.getElementById("ctrl-curve-inc");
    if (decBtn) decBtn.disabled = !allowWriteOn || curveNum === null || curveNum <= 1.0;
    if (incBtn) incBtn.disabled = !allowWriteOn || curveNum === null || curveNum >= 8.0;
    const swPollBtn = this.shadowRoot.getElementById("ctrl-sw-poll");
    if (swPollBtn) swPollBtn.className = `pn-sw-pill${swPollOn ? " on" : ""}`;
    const swSnifferBtn = this.shadowRoot.getElementById("ctrl-sw-sniffer");
    if (swSnifferBtn) swSnifferBtn.className = `pn-sw-pill${swSnifferOn ? " on" : ""}`;
    const swSimBtn = this.shadowRoot.getElementById("ctrl-sw-sim");
    if (swSimBtn) swSimBtn.className = `pn-sw-pill${swSimOn ? " warn-on" : ""}`;
    this._setText("ctrl-poll-status", this._pollFeedback);

    // 4. KPI Footer (SKÅP & RÖNTGEN)
    this._setText("f-cop", copTxt);
    this._setText("f-cop-sub", footerStatusTxt);
    this._setText("f-elec-lbl", usingGlow ? "ELMÄTARE (NU)" : "KOMPR. IN (EX50)");
    this._setText("f-elec", elecTxt);
    const fElec = this.shadowRoot.getElementById("f-elec");
    if (fElec) fElec.style.color = auxActive ? auxAccent : "";
    if (dailyKwh !== null) {
      this._setText("f-daily-lbl", "IDAG");
      this._setText("f-daily", `${dailyKwh.toFixed(2)} kWh`);
    } else if (energyCompRaw !== null) {
      this._setText("f-daily-lbl", "TOTALT");
      this._setText("f-daily", this._fmtInt(energyCompRaw, "kWh"));
    } else {
      this._setText("f-daily-lbl", "IDAG");
      this._setText("f-daily", "-- kWh");
    }
    this._setText("f-pwr", this._fmtW(heatW));
    this._setText("f-total-heat", this._fmtW(totalHeatW));
    const fTotalHeat = this.shadowRoot.getElementById("f-total-heat");
    if (fTotalHeat) fTotalHeat.style.color = auxActive ? auxAccent : "var(--text-secondary)";
    this._setText("f-air-dt", airDrop !== null ? `${airDrop} °C` : "-- °C");
    this._setText("f-evap-sub", evap !== null ? `${evap} °C` : "-- °C");
    const statElec = this.shadowRoot.getElementById("stat-elec");
    const statHeat = this.shadowRoot.getElementById("stat-heat");
    if (statElec) statElec.classList.toggle("aux-active", auxActive);
    if (statHeat) statHeat.classList.toggle("aux-active", auxActive);

    // 4b. COMPACT View updates
    this._setText("cmp-cab-temp", indoorRound !== null ? `${indoorRound}°` : "--°");
    const cmpLed = this.shadowRoot.getElementById("cmp-cab-led");
    const cmpRing = this.shadowRoot.getElementById("cmp-cab-ring");
    if (cmpLed) {
      cmpLed.setAttribute("stroke", ledMain);
      cmpLed.classList.toggle("cmp-led-alarm", anyAlarm);
    }
    if (cmpRing) cmpRing.setAttribute("stroke", ledMain);
    ["cmp-air-in", "cmp-air-out", "cmp-fan-rotor"].forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (!el) return;
      el.classList.toggle("paused", !fanActive);
      if (id === "cmp-fan-rotor") el.style.setProperty("--fan-dur", fanDur);
    });
    const cmpCabAux = this.shadowRoot.getElementById("cmp-cab-aux-pill");
    if (cmpCabAux) {
      cmpCabAux.classList.toggle("show", auxActive);
      cmpCabAux.textContent = auxActive ? `ELPATRON ${auxFmt}` : "ELPATRON";
    }
    this._setText("cmp-cop-val", copTxt);
    const cmpCopSrc = this.shadowRoot.getElementById("cmp-cop-src");
    if (cmpCopSrc) {
      cmpCopSrc.textContent = realCop > 0.1 ? copSource : footerStatusTxt;
      cmpCopSrc.className = `cmp-kpi-src${realCop > 0.1 && usingGlow ? " measured" : ""}`;
    }
    this._setText("cmp-cop-sub", realCop > 0.1 ? (usingGlow ? "Helsystem" : "Kompressor") : compSt.short);
    const cmpElecTile = this.shadowRoot.getElementById("cmp-elec-tile");
    if (cmpElecTile) cmpElecTile.classList.toggle("aux-hot", auxActive);
    this._setText("cmp-elec-lbl", usingGlow ? "ELMÄTARE" : "KOMPR. IN");
    const cmpElecSrc = this.shadowRoot.getElementById("cmp-elec-src");
    if (cmpElecSrc) {
      cmpElecSrc.textContent = auxActive ? "ELPATRON" : (dailyKwh !== null ? "IDAG" : "TOTALT");
      cmpElecSrc.className = `cmp-kpi-src${auxActive ? " aux" : ""}`;
    }
    this._setText("cmp-elec-val", elecTxt);
    const cmpElecVal = this.shadowRoot.getElementById("cmp-elec-val");
    if (cmpElecVal) cmpElecVal.className = `cmp-kpi-val${auxActive ? " aux" : ""}`;
    if (dailyKwh !== null) {
      this._setText("cmp-elec-sub", `${dailyKwh.toFixed(2)} kWh idag`);
    } else if (energyCompRaw !== null) {
      this._setText("cmp-elec-sub", `${Math.round(energyCompRaw)} kWh tot`);
    } else {
      this._setText("cmp-elec-sub", "-- kWh");
    }
    const cmpHeatTile = this.shadowRoot.getElementById("cmp-heat-tile");
    if (cmpHeatTile) cmpHeatTile.classList.toggle("aux-hot", auxActive);
    this._setText("cmp-heat-val", this._fmtW(totalHeatW));
    this._setText("cmp-heat-sub", `Elpatron: ${auxFmt}`);
    this._setText("cmp-comp-val", `${hz.toFixed(1)} Hz`);
    this._setText("cmp-comp-src", anyAlarm ? "LARM" : compSt.short);
    this._setText("cmp-comp-sub", airDrop !== null ? `Återv. ΔT ${airDrop} °C` : "Återv. ΔT -- °C");
    this._setText("cmp-fan", `${Math.round(fan)}%`);
    this._setText("cmp-extract", extract !== null ? `${extract} °C` : "-- °C");
    this._setText("cmp-room-target", roomTarget !== null ? `${roomTarget} °C` : "-- °C");
    this._setText("cmp-indoor", indoor !== null ? `${indoor} °C` : "-- °C");
    this._setText("cmp-exhaust", exhaust !== null ? `${exhaust} °C` : "-- °C");
    this._setText("cmp-evap", evap !== null ? `${evap} °C` : "-- °C");
    this._setText("cmp-air-dt", airDrop !== null ? `${airDrop} °C` : "-- °C");
    this._setText("cmp-sup-lbl", cbSupLbl);
    const cmpSupCard = this.shadowRoot.getElementById("cmp-sup-card");
    if (cmpSupCard) cmpSupCard.className = `cmp-s-card ${valveOnDhw ? "slate" : "orange"}`;
    this._setText("cmp-curve", curve !== null ? curve : "--");
    this._setText("cmp-supply", supply !== null ? `${supply} °C` : "-- °C");
    this._setText("cmp-supply-target", target !== null ? `${target} °C` : "-- °C");
    this._setText("cmp-ret-lbl", cbRetLbl);
    const cmpRetCard = this.shadowRoot.getElementById("cmp-ret-card");
    if (cmpRetCard) cmpRetCard.className = `cmp-s-card ${valveOnDhw ? "red" : "blue"}`;
    this._setText("cmp-return", ret !== null ? `${ret} °C` : "-- °C");
    const cmpRetFoot = this.shadowRoot.getElementById("cmp-ret-foot");
    if (cmpRetFoot) {
      cmpRetFoot.innerHTML = valveOnDhw
        ? "VÄXELVENTIL <strong>VARMVATTEN</strong>"
        : `VÄRME ΔT <strong id="cmp-water-dt">${dt !== null ? `${dt} °C` : "-- °C"}</strong>`;
    }
    this._setText("cmp-hw-lbl", dhwFlowActive ? (dhwBoostOn ? "EXTRA VV" : "VV VÄRMER") : "VARMVATTEN");
    this._setText("cmp-hw", hw !== null ? `${hw} °C` : "-- °C");
    this._setText("cmp-hw-target", hwTarget !== null ? `${hwTarget} °C` : "-- °C");
    this._setText("cmp-aux-w", auxFmt);
    const cmpDhwCard = this.shadowRoot.getElementById("cmp-card-dhw");
    if (cmpDhwCard) cmpDhwCard.classList.toggle("aux-hot", auxActive);
    const cmpDhwAux = this.shadowRoot.getElementById("cmp-dhw-aux-badge");
    if (cmpDhwAux) cmpDhwAux.classList.toggle("show", auxActive);
    this._setText("cmp-outdoor", outdoor !== null ? `${outdoor} °C` : "-- °C");
    const cmpOutFoot = this.shadowRoot.getElementById("cmp-out-foot");
    if (cmpOutFoot) {
      cmpOutFoot.innerHTML = defrostOn
        ? "AVFROSTNING: <strong>PÅ</strong>"
        : `HETGAS <strong>${hotGas !== null ? `${hotGas} °C` : "-- °C"}</strong>`;
    }

    // 5. Compact Alarm Log
    this._setText("al-last-filter", lastFilterReset ? `SENASTE FILTERBYTE: ${lastFilterReset.slice(0, 10)}` : "SENASTE FILTERBYTE: --");
    this._renderAlarmLog(alarmLogHist, lastAlarmLog);

    // 6. System Strip
    this._setText("sys-fw", ex50Fw || "--");
    this._setText("sys-proto", ex50Proto || "--");
    this._setText("sys-clock", ex50Clock || "--");
    this._setText("sys-fan-mode", fanModeUp);
    this._setText("sys-esphome", esphomeVer || "--");

    // 7. Trends (HA History API + real-time buffer) & 24h Mode Distribution
    const nowMs = Date.now();
    if (this._config.show_trends) {
      this._fetchTrendHistory();
      const trendInputs = {
        franluft: extract !== null ? parseFloat(extract) : null,
        innetemperatur: indoor !== null ? parseFloat(indoor) : null,
        avluft: exhaust !== null ? parseFloat(exhaust) : null,
        forangare: evap !== null ? parseFloat(evap) : null,
        utetemperatur: outdoor !== null ? parseFloat(outdoor) : null,
        varmvatten: hw !== null ? parseFloat(hw) : null,
        framledning: supply !== null ? parseFloat(supply) : null,
        retur: ret !== null ? parseFloat(ret) : null
      };
      for (const suffix of Object.keys(CZ_TREND_SPECS)) {
        const v = trendInputs[suffix];
        this._recordTrendSample(suffix, v, nowMs);
        const tr = this._computeTrend(suffix, v, nowMs);
        this._trendMap[suffix] = tr;
        this._renderTrendPill(`pn-tr-${suffix}`, tr);
      }
      ["franluft", "avluft", "utetemperatur", "varmvatten", "framledning", "retur"].forEach((s) => {
        this._renderTrendSvg(`cb-tr-${s}`, this._trendMap[s], isLight, false);
        this._renderTrendSvg(`xr-tr-${s}`, this._trendMap[s], isLight, s === "varmvatten");
        this._renderCompactTrend(`cmp-tr-${s}`, this._trendMap[s]);
      });
      this._renderTrendSvg("cb-tr-innetemperatur", this._trendMap.innetemperatur, isLight, false);
    } else {
      ["franluft", "avluft", "utetemperatur", "varmvatten", "framledning", "retur"].forEach((s) => {
        this._renderTrendSvg(`cb-tr-${s}`, null, isLight, false);
        this._renderTrendSvg(`xr-tr-${s}`, null, isLight, s === "varmvatten");
        this._renderCompactTrend(`cmp-tr-${s}`, null);
      });
      this._renderTrendSvg("cb-tr-innetemperatur", null, isLight, false);
      Object.keys(CZ_TREND_SPECS).forEach((s) => this._renderTrendPill(`pn-tr-${s}`, null));
    }

    if (this._config.show_mode_24h) this._fetchMode24h();
    this._renderMode24h(modeKey, nowMs);
  }
}

if (!customElements.get("comfortzone-ex50-card")) {
  customElements.define("comfortzone-ex50-card", ComfortZoneEx50Card);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "comfortzone-ex50-card",
  name: "ComfortZone EX50 Kort (Svenska)",
  description: "Röntgen, EX50-skåp, Kompakt & 3-nivåers Panel (71 entiteter) med @container-layout, auto-tema och svenska hjälptexter",
});
