# ComfortZone EX50 — ESPHome RS-485 & Home Assistant-kort

Lokal, molnfri övervakning och säker värmekurvestyrning av frånluftsvärmepumpen **ComfortZone EX50** i Home Assistant med hjälp av en ESP32 med RS-485 och ett interaktivt Lovelace-kort på svenska.

Projektet använder **enbart** ESPHome native API (port 6053) — ingen MQTT-broker eller molntjänst krävs.

![ComfortZone EX50 Lovelace-kort i SKÅP-vy](docs/comfortzone-ex50-card-skap.jpg)

## Filer och versioner (CalVer)

| Fil | Funktion | Version |
|---|---|---|
| [comfortzone-ex50-card.js](comfortzone-ex50-card.js) | Interaktivt Lovelace-kort för Home Assistant (4 vyer inkl. kompakt läge) | `v2026.12.23.06` |
| [comfortzone_ex50_sniffer.yaml](comfortzone_ex50_sniffer.yaml) | ESPHome-firmware för RS-485-avkodning och styrning | `v2026.12.23.06` |
| [home_assistant_notify.yaml](home_assistant_notify.yaml) | Valfritt avvikelselarm (pushnotis vid fel/avvikelser) | `v2026.12.23.06` |
| [home_assistant_notify_mode.yaml](home_assistant_notify_mode.yaml) | Valfri notisautomation vid driftlägesbyte | `v2026.12.23.06` |
| [secrets.yaml.example](secrets.yaml.example) | Mall för ESPHome secrets.yaml (utan riktiga lösenord) | `v2026.12.23.06` |
| [hacs.json](hacs.json) | HACS-manifest för Dashboard-kortet (`comfortzone-ex50-card.js`) | HACS |

---

## Funktioner

- **71 ESPHome-entiteter** över native ESPHome API (ingen MQTT krävs): 42 sensorer, 10 binära sensorer, 12 textsensorer, 4 brytare, 2 knappar och 1 nummerstyrning.
- **Fyra vyer i Lovelace-kortet (`custom:comfortzone-ex50-card`):**
  - **`SKÅP` (`cabinet`):** 5+5 spegelvänd layout med rena 90°-luftkanaler utan korsningar (`AVLUFT (UT)` uppe t.v., `FRÅNLUFT (IN)` uppe t.h.), flyttad `KOMPRESSOR` med `COP` + `W UT`, rensad `VARMVATTEN` (`STATUS: VÄRMER`), ny samlad `EL`-ruta (`ELMÄTARE` + `ELPATRON`), ingen dubbel nedre KPI-rad, grön status-LED (blinkar rött vid larm) och Mode Hero Bar.
  - **`RÖNTGEN` (`cutaway`):** Invändig genomskärning av förångare, filter, frånluftsfläkt, inverterkompressor, 3-vägs växelventil, varmvattentank och glödande elpatronslinga.
  - **`KOMPAKT` (`compact`):** Byggd för vanlig Home Assistant-kortbredd (~380–560 px) med mini EX50-skåp, 2×2 KPI-brickor, 6 skarpa givarkort med trendpilar och klickbar `KURVA`-knapp. Aktiveras automatiskt (`auto_compact: true`) i smala kolumner (≤ 620 px) och har `getGridOptions()`-stöd för Home Assistant Sections.
  - **`PANEL` (`hud`):** 3-nivåers översikt med 4 radiella bågmätare, 6 färgkodade domänkort som täcker alla 71 entiteter samt direktkontroller och serviceknappar (`@container`-anpassad även för smala kort).
- **Auto-tema (`AUTO` / `MÖRK` / `LJUS`):** Följer automatiskt Home Assistants mörka/ljusa läge eller kan låsas per webbläsare.
- **Trendpilar:** Läser Home Assistants inbyggda historik (15 / 30 / 60 min fönster med brusfilter) och buffrar sedan värden i realtid.
- **24 h driftlägesfördelning:** Horisontell stapel i Mode Hero Bar som visar fördelningen mellan `GOLV`, `VV`, `AVFROST`, `ELPATRON` och `VILA` de senaste 24 timmarna.
- **41 svenska hjälptexter (tooltips):** Förklaringar och riktvärden direkt vid hovring eller klick på kortets komponenter.
- **Kompakt larmlogg & filterhistorik:** Hopfälld som standard och expanderbar med ett klick.
- **Säker tvåvägsstyrning av värmekurva:** Tvåstegsskydd med separat säkerhetsbrytare (`Tillåt styrning (EX50)`, alltid AV som standard efter omstart) och kvittensverifiering mot EX50.

---

## Krav, beroenden och kompatibilitet

**Fungerar projektet utan extra elmätare?**
**Ja.** Kortet har inga hårda beroenden av externa elmätare. Om ingen extern elmätare hittas faller kortet automatiskt tillbaka till värmepumpens egna inbyggda mätvärden (`kompressor_ineffekt`, `cop` och `energi_kompressor`).

| Komponent | Status | Beskrivning / fallback |
|---|---|---|
| ComfortZone EX50 | **Krävs** | Live-testad på **Protokoll `0x0B09` (1.8)**. Passivt fallback-stöd finns för **`0x0B07` (1.6)**. Bussadressen lärs in automatiskt från RS-485-trafiken. |
| ESP32 med RS-485 | **Krävs** | Referenshårdvara är Waveshare ESP32-S3 med integrerad RS-485. Valfri ESP32 + RS-485-transceiver fungerar om korttyp och GPIO-pinnar anpassas. |
| Home Assistant + ESPHome | **Krävs** | Kommunicerar direkt via native ESPHome `api:` (port 6053). |
| Extern elmätare (t.ex. Home Assistant Glow, Shelly EM, P1) | Valfritt | Utan extern mätare används EX50:s inbyggda **kompressorineffekt (W)**, **COP** och **total kompressorenergi (kWh)**. Med extern mätare visas helsystem-effekt (inkl. fläkt, pump, elektronik och elpatron), verklig System-COP och dagens kWh. |
| Home Assistant Recorder | Valfritt | Används för trendpilar och 24 h driftlägesstapel. Utan historik faller kortet mjukt tillbaka till `LIVE`-läge och realtidsbuffert. |
| MQTT-broker | Behövs ej | Projektet kör enbart native ESPHome API. |
| Specifikt enhetsprefix | Behövs ej | Kortet hittar automatiskt rätt prefix via `_resolvePrefix()` (söker efter `sensor.*_driftlage`, `_framledning_borvarde`, `_varmepumpseffekt` eller `_varmvatten`). Kan även sättas manuellt med `prefix:`. |

> **Obs om språk:** Kortets gränssnitt, hjälptexter och ESPHome-entitetsnamn är för närvarande på svenska.

---

## Hårdvara och RS-485-inkoppling

### Referenshårdvara i `comfortzone_ex50_sniffer.yaml`

- **Kort:** Waveshare ESP32-S3-RS485-CAN med integrerad RS-485 (`variant: esp32s3`, `framework: esp-idf`, octal PSRAM 80 MHz)
- **UART-inställningar:**
  - `tx_pin: GPIO17`
  - `rx_pin: GPIO18`
  - `flow_control_pin: GPIO21`
  - `baud_rate: 19200` (8N1: `data_bits: 8`, `parity: NONE`, `stop_bits: 1`)

Om du använder en annan ESP32-modell eller en extern RS-485-modul (t.ex. MAX485 eller SP3485), anpassa `esp32:`, eventuell `psram:`-sektion samt `tx_pin`, `rx_pin` och `flow_control_pin` efter din hårdvara.

## Inkoppling av RS-485 (RJ11 / 6P4C till Waveshare ESP32-S3-RS485-CAN)

![Kopplingsschema: ComfortZone EX50 (RJ11) - Waveshare ESP32-S3-RS485-CAN](docs/wiring-rj11-rs485.jpg)

> **VIKTIGT – Lita inte på kabelfärger!**
> Ledarnas färger i en RJ11-kabel skiljer sig mellan tillverkare och blir dessutom spegelvända beroende på vilken ände av kabeln du klipper av (i referensbygget var trådarna grön, brun, vit och gul – din kabel har sannolikt andra färger). Utgå alltid från **stiftens fysiska position** i kontakten och kontrollmät med multimeter innan inkoppling.

### 1. Identifiera stiften i RJ11-kontakten (6P4C)
Håll RJ11-kontakten (6 spår där de **4 mittersta** har guldbleck) med:
- **Spärrklacken NEDÅT**
- **Guldblecken UPPÅT** mot dig och kabeln nedåt

Räkna de 4 metallstiften från **vänster till höger (1–4)** och summra med multimeter vilken tråd som hör till vilket stift:

| Stift i RJ11 (6P4C) | Funktion i EX50 | Plint på Waveshare ESP32-S3-RS485-CAN | Åtgärd |
| :--- | :--- | :--- | :--- |
| **Stift 1** (Ytterst vänster) | Matningsspänning / GND | **Rekommenderas ej** | Isolera separat med krympslang eller eltejp (se punkt 2) |
| **Stift 2** (Mitten-vänster) | **RS-485 Data** | **`RS485 B-`** (eller `A+`, se punkt 3) | Skruvplint nere till höger (vänstra RS485-skruven) |
| **Stift 3** (Mitten-höger) | **RS-485 Data** | **`RS485 A+`** (eller `B-`, se punkt 3) | Skruvplint längst ner till höger (högra RS485-skruven) |
| **Stift 4** (Ytterst höger) | GND / Matningsspänning | **Rekommenderas ej** | Isolera separat med krympslang eller eltejp (se punkt 2) |

### 2. Strömförsörjning och kontrollmätning
1. **Stift 1 och Stift 4 (rekommenderas ej att ansluta):** Ytterstiften bär lågspänning (DC) och jord från pannans styrkort och får aldrig kortslutas mot varandra eller anslutas till RS485-plinten. Rent tekniskt går det att mata Waveshare ESP32-S3-RS485-CAN (`DC 7~36V`) från Stift 1 och 4 efter noggrann mätning av spänningsnivå och polaritet med multimeter, men detta **rekommenderas ej** och sker helt på egen risk:
   - **Galvanisk isolering försvinner:** Waveshare-modulens inbyggda isolerade RS-485 håller bara ESP32 elektriskt skild från EX50:s styrkort när modulen har egen matning (särskilt viktigt om en dator senare kopplas in via USB-C).
   - **Wi-Fi-strömspikar:** En ESP32-S3 kan dra korta strömtoppar på 350–500 mA vid Wi-Fi-sändning, vilket kan orsaka spänningsfall, störningar mot pannans displaybuss eller utlöst säkring på styrkortet.
   - **Säkrast:** Använd extern strömförsörjning och isolera ledarna från Stift 1 och Stift 4 separat med krympslang eller eltejp.
2. **Lämna CAN-plintarna tomma:** Skruvplintarna `CAN L` och `CAN H` nere till vänster används inte.
3. **Extern strömförsörjning (`DC 7~36V` eller `Type-C`):** Om du matar modulen via skruvplinten uppe till höger (t.ex. 12V DC-adapter), kontrollmät polariteten med multimeter så att **Minus (-)** går till **`GND`** (vänstra skruven) och **Plus (+)** går till **`VCC`** (högra skruven).

### 3. Verifiera RS-485-polaritet (`A+` / `B-`)
RS-485 tar inte skada om `A+` och `B-` råkar skiftas – data uteblir bara tills de ligger rätt:
- Öppna ESPHome-loggen vid första uppstart.
- Om giltiga temperaturer och driftdata rullar in direkt ligger `A+` och `B-` rätt.
- Om inga paket tas emot: gör modulen spänningslös och skifta plats på ledarna från **Stift 2** och **Stift 3** mellan `B-` och `A+`.

---

## Steg 1: Installera ESPHome-firmware

1. **Skapa `secrets.yaml` i ESPHome** med dina egna uppgifter och nycklar (använd aldrig någon annans nycklar):

   ```yaml
   wifi_ssid: "DITT_WIFI_NAMN"
   wifi_password: "DITT_WIFI_LOSENORD"
   api_encryption_key: "DIN_EGNA_32_BYTE_BASE64_NYCKEL"
   ap_password: "DITT_EGNA_FALLBACK_LOSENORD"
   ```

   Du kan generera en ny krypteringsnyckel direkt i ESPHome Dashboard eller via terminal (`esphome config` / Python `secrets.token_bytes(32)` i base64).

2. **Lägg in `comfortzone_ex50_sniffer.yaml`** i ESPHome Dashboard:
   - Filen använder `!secret wifi_ssid`, `!secret wifi_password`, `!secret api_encryption_key` och `!secret ap_password` från din `secrets.yaml` (se mallen [secrets.yaml.example](secrets.yaml.example)).
   - Anpassa `uart:` och korttyp om du använder annan hårdvara än Waveshare ESP32-S3.
3. **Kompilera och flasha** ESP32-enheten (första gången via USB, därefter fungerar OTA).
4. **Lägg till i Home Assistant** under **Inställningar -> Enheter och tjänster -> ESPHome**.
5. **Verifiera avläsningen:**
   - Inom cirka 10–30 sekunder lär sig ESP32 automatiskt värmepumpens bussadress och börjar publicera värden till samtliga 71 entiteter.
   - Vill du testa Lovelace-kortet innan du kopplar in RS-485 kan du slå på brytaren **`Simuleringsläge`**.
   - För djupare bussfelsökning finns brytaren **`RS485 Sniffer`** som loggar råpaket i ESPHome-loggen.

---

## Steg 2: Installera Lovelace-kortet (`comfortzone-ex50-card.js`)

### Alternativ A — Via HACS (Anpassat arkiv / Custom Repository)

Home Assistant saknar en egen officiell butik för anpassade gränssnittskort; istället används **HACS**.

> **Viktigt:** HACS installerar **endast** frontend-kortet (`comfortzone-ex50-card.js`). ESP32-hårdvaran och `comfortzone_ex50_sniffer.yaml` i **Steg 1** måste alltid kopplas in och flashas separat.

1. Öppna **HACS** i Home Assistant.
2. Klicka på menyn uppe till höger -> **Anpassade arkiv** (*Custom repositories*).
3. Klistra in `https://github.com/Minglarn/comfortzone_ex50_sniffer` och välj kategori **Dashboard** (tidigare *Lovelace*).
4. Installera **ComfortZone EX50 Card** (kräver att minst en GitHub Release är publicerad på arkivet).
5. Ladda om webbläsaren (`Ctrl+F5`).

### Alternativ B — Manuell installation

1. Kopiera filen `comfortzone-ex50-card.js` till din Home Assistant-mapp:

   ```text
   /config/www/comfortzone-ex50-card.js
   ```

2. Registrera resursen under **Inställningar -> Kontrollpaneler -> Resurser -> Lägg till resurs**:
   - **URL:** `/local/comfortzone-ex50-card.js?v=2026.12.23.06`
   - **Typ:** `JavaScript-modul`
3. Gör en hård omladdning av webbläsaren (`Ctrl+F5`).

*(Byt `?v=...`-parametern varje gång du uppdaterar `.js`-filen så webbläsaren inte laddar en gammal cachad version.)*

### Minimal YAML-konfiguration

Kortet fungerar direkt med automatisk identifiering av enhetsprefix och valfri elmätare:

```yaml
type: custom:comfortzone-ex50-card
```

### Fullständig YAML-konfiguration

```yaml
type: custom:comfortzone-ex50-card
title: COMFORTZONE EX50
prefix: comfortzone_ex50
variant: cabinet
auto_compact: true
theme: auto
show_switcher: true
show_theme_toggle: true
show_alarm_log: true
show_trends: true
show_mode_24h: true
power_entity: sensor.din_elmatare_effekt
daily_energy_entity: sensor.din_elmatare_idag
# entities:
#   varmvatten: sensor.egen_varmvattensensor
```

### Konfigurationsalternativ

| Nyckel | Standard | Beskrivning |
|---|---|---|
| `title` | `"COMFORTZONE EX50"` | Rubrik som visas längst upp till vänster i kortet. |
| `prefix` | Auto-upptäckt | Enhetsprefix för ESPHome-entiteterna (t.ex. `comfortzone_ex50`). Ange manuellt om du har flera pumpar eller om auto-upptäckt inte träffar rätt. |
| `variant` | `"cabinet"` | Startvy: `"cabinet"` (`SKÅP`), `"cutaway"` (`RÖNTGEN`), `"compact"` (`KOMPAKT`) eller `"panel"` (alias `"hud"`, `PANEL`). |
| `auto_compact` | `true` | Växlar automatiskt `SKÅP`/`RÖNTGEN` till `KOMPAKT` när kortets egen bredd är ≤ 620 px (stäng av med `false` för att alltid tvinga vald bred vy). |
| `theme` | `"auto"` | Standardtema: `"auto"` (följer Home Assistant), `"light"` eller `"dark"`. Användarens manuella val sparas i webbläsaren (`localStorage`). |
| `show_switcher` | `true` | Visar/döljer flikväxlaren (`RÖNTGEN` / `SKÅP` / `PANEL`). |
| `show_theme_toggle` | `true` | Visar/döljer temaväxlaren (`AUTO` / `MÖRK` / `LJUS`). |
| `show_alarm_log` | `true` | Visar/döljer den hopfällbara raden för larmlogg och filterhistorik. |
| `show_trends` | `true` | Visar/döljer trendpilar (via Home Assistant History API + realtidsbuffert). |
| `show_mode_24h` | `true` | Visar/döljer 24 h driftlägesfördelning i Mode Hero Bar. |
| `power_entity` | Auto / fallback | Valfri extern effektsensor i **W** för helsystem-COP. Lämnas tom för auto-upptäckt (Glow) eller fallback till EX50:s `kompressor_ineffekt`. |
| `daily_energy_entity` | Auto / fallback | Valfri extern energisensor för dagens förbrukning i **kWh**. Lämnas tom för auto-upptäckt (Glow) eller fallback till EX50:s `energi_kompressor`. |
| `entities` | `{}` | Valfri karta för att skriva över enskilda entitets-ID:n per suffix (t.ex. `varmvatten: sensor.min_vv`). |

---

## Steg 3 (Valfritt): Koppla extern elmätare

Kortet letar automatiskt efter vanliga **Home Assistant Glow**-sensorer:
- `sensor.home_assistant_glow_power_consumption`
- `sensor.home_assistant_glow_daily_energy`
- `sensor.home_glow_effekt`

Har du en annan elmätare (t.ex. Shelly, P1-läsare eller smart plug) anger du den direkt med `power_entity:` (enhet `W`) och `daily_energy_entity:` (enhet `kWh`) i kortets YAML. Då växlar källmärkningen i kortet automatiskt från **`EX50`** till **`UPPMÄTT`**.

---

## Steg 4 (Valfritt): Notisautomationer

Två färdiga automationer ingår som separata YAML-filer så att driftlägesnotiser enkelt kan slås av eller på utan att påverka kritiska larm:

1. **`home_assistant_notify.yaml` (Avvikelselarm):**
   Skickar pushnotis vid: driftlarm, filterlarm, filterbyte under 14 dagar, elpatron aktiverad (direkt med effekt i W), lång avfrostning (> 20 min), fläktstopp (< 10 % i > 5 min), lågt varmvatten (< 42 °C i > 30 min) samt tappad kontakt (> 10 min).
2. **`home_assistant_notify_mode.yaml` (Nytt driftläge):**
   Skickar pushnotis när värmepumpen byter driftläge (kompakt 3-raders översikt, 15 s fördröjning mot fladder).

**Innan du importerar filerna i Home Assistant:**
- Byt ut exemplet på enhetsprefix mot **ditt eget** ESPHome-enhetsprefix i samtliga `entity_id` och i Jinja-variabeln `p`.
- Byt ut `notify`-mottagaren (`target.entity_id`) mot din egen telefon eller notistjänst.

---

## Säker tvåvägsstyrning av värmekurva

Styrning av EX50 via RS-485 är byggd med flera skyddslager:

1. **Skrivskydd som standard:** Brytaren **`Tillåt styrning (EX50)`** är konfigurerad med `RESTORE_DEFAULT_OFF`. All skrivning till bussen är blockerad tills du aktivt slår på brytaren.
2. **Protokoll- och adresskontroll:** Skrivning tillåts endast när bussadressen har lärts in automatiskt och protokollet är **`0x0B09` (1.8)**.
3. **Kvittensverifiering:** När du ändrar **`Värmekurva styrning`** (`1.0–8.0` i steg om `0.1` via klick på `KURVA` i kortet eller kontrollerna i `PANEL`-vyn) skickas kommandot med `0.1`-steg och inväntar bekräftat svar från värmepumpen. Om inget svar tas emot återställs värdet i gränssnittet.

---

## Felsökning

| Symptom | Trolig orsak | Åtgärd |
|---|---|---|
| Inga mätvärden uppdateras i Home Assistant | `A` och `B` på RS-485 är omkastade, eller fel GPIO-pinnar | Bryt strömmen, byt plats på `A` och `B`, och kontrollera `tx_pin`/`rx_pin`/`flow_control_pin` i YAML. |
| Kortet visar `--` på samtliga värden | Prefixet kunde inte auto-upptäckas | Ange `prefix: ditt_esphome_prefix` explicit i kortets YAML-konfiguration. |
| Ändringar i kortet syns inte efter uppdatering | Webbläsarcache | Höj `?v=2026.12.23.06` på resurs-URL:en under *Kontrollpaneler -> Resurser* och tryck `Ctrl+F5`. |
| Trendpilar saknas eller 24 h-stapeln visar `LIVE` | Home Assistant Recorder saknar historik för givarna eller är avstängd | Ge anläggningen lite drifttid så databasen fylls. Om du inte använder Recorder kan du sätta `show_trends: false` och `show_mode_24h: false`. |
| Går inte att ändra värmekurva | Skrivskydd aktivt eller fel protokoll | Kontrollera att `Tillåt styrning (EX50)` är PÅ och att `EX50 Protokoll` visar `0x0B09`. |
| Enstaka `CRC-fel` i ESPHome-loggen | Normal kollision på delad RS-485-buss | Inget att oroa sig för så länge värdena uppdateras. Trasiga ramar kastas alltid automatiskt. |

---

## Ansvarsfriskrivning

Detta är ett inofficiellt community-projekt och har ingen koppling till ComfortZone. All inkoppling på värmepumpens RS-485-buss och all aktiv styrning sker på eget ansvar. Säkerställ alltid att strömmen är bruten vid inkoppling och verifiera beteendet noggrant innan du aktiverar skrivning.
