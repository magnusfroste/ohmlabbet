# Ohm-labbet – koncept och testplan

**Mål (en sak per app):** eleven ska se och använda sambandet mellan ström och spänning i en
elektrisk krets – Ohms lag, I = U / R – och förstå att två motstånd i serie adderas.

**Målgrupp och årskurs:** fysik åk 7–9. Lgr22 FY.7-9.1.8: ”Sambandet mellan elektricitet och
magnetism samt mellan ström och spänning i elektriska kretsar. Hur kretsarna kan användas i
elektrisk utrustning.” (ordagrant ur `get_curriculum`).

**Kärnmekanik (touch först):** en ritad krets med batteri, lampa, motstånd och amperemätare.
Barnet/eleven ändrar spänningen (▲▼ i halva volt) eller väljer motstånd bland fasta värden och
ser amperemätarens nål och siffra ändras direkt. Lampan lyser starkare när effekten U·I ökar.
Målet står i uppgiften och är markerat som ett guldstreck på mätaren. Kolla → stjärna eller nytt
försök. Inget att läsa utöver uppgiftens mening; alla siffror är synliga på skissen.

**5-minuterssession:** 3 nivåer × 5 uppgifter = 15 uppgifter, en stjärna per rätt svar.

**Belöning barnet kan berätta om:** ”Jag fick lampan att lysa med precis 0,40 ampere.”

**Vad eleven lär:** I = U / R som ett samband man kan räkna med, motståndets roll (större motstånd
= mindre ström vid samma spänning), och att seriekopplade motstånd summeras innan man räknar.

**Nivåer**
1. Motståndet är givet, eleven ställer in spänningen.
2. Spänningen är given, eleven väljer motstånd.
3. Två motstånd i serie – eleven måste addera dem först (R = R₁ + R₂) och sedan ställa in
   spänningen.

**Lgr22-punkter:** FY.7-9.1.8 (primär). Appen ligger i STEM/7–9/Öva/Alla enheter i katalogen.

**Varför det funkar på iPad:** allt ryms på en skärm utan scroll, kontrollerna är 58 px (52 px på
telefon), allting ritas i kod (ingen tredjepartsbild, ingen CDN), och varje mening som sägs finns
också som inspelad mp3 och som text – appen fungerar med ljudet avstängt.

## Testplan, mätbara krav
- `node verify.cjs` → 0 fel: varje uppgift räknas om oberoende (I = rättU/R, I = U/rättR,
  I = rättU/(R₁+R₂)), rätt spänning är ett helt halvsteg inom 1–12 V, rätt motstånd finns bland
  valen, startvärdet är aldrig rätt svar, ledtråden pekar åt rätt håll, och varje replik har en
  ljudfil.
- Alla 15 uppgifter spelade i webbläsare med verkliga knapptryck (nivå 1–3), 5 stjärnor per nivå,
  slutrutan visar 15 av 15. Nivåklart-overlay och nivåbyte kontrollerade.
- Felvägen prövad: första felet förklarar, andra felet ger ledtråd + pulserande stegknapp, ingen
  stjärna förloras.
- Äkta touch (`Input.dispatchTouchEvent`) flyttar värdet.
- 0 px scroll (både höjd och bredd) i 1024×768, 768×1024, 390×844 och 1440×900.
- Minsta tryckyta ≥ 44 px; uppmätt 44×44 px.
- mp3 anropas i webbläsaren (`performance.getEntriesByType('resource')` med `.mp3`).
- Ingen `speechSynthesis` i koden (grep = 0).
- Kottens hörn (80×80 px uppe till vänster) tomt under spel.

## Validering innan bygge (go/no-go)
Ingen separat agent kunde anropas i den här körningen (inget delegate-verktyg i sessionen), så
bedömningen gjordes skriftligt mot samma tre frågor:
(a) **Skulle en elev frivilligt spela det i fem minuter?** Ja – kretsen svarar direkt på varje
    tryck (nål, siffra, lampljus), vilket är belöningen i sig; 15 korta uppgifter ger ”en till
    bara”.
(b) **Träffar det ett verkligt kunskapskrav?** Ja – FY.7-9.1.8 nämner uttryckligen sambandet
    mellan ström och spänning, och seriemotstånd är en av de vanligaste uppgifterna i åk 9.
(c) **Teknisk risk?** Låg – ingen fysikmotor, bara I = U/R med exakta värden, och alla uppgifter
    är förberäknade så att rätt svar är exakt ett helt steg.
