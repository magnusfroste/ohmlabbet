# Ohm-labbet

Ställ in spänning och motstånd så att amperemätaren visar rätt ström. Tränar sambandet mellan ström och spänning i elektriska kretsar (Ohms lag), fysik åk 7–9.

![Ohm-labbet](public/kort.png)

**Spela:** https://ohmlabbet.skolappar.org · **På Skolappar:** [skolappar.org/app/ohmlabbet](https://www.skolappar.org/app/ohmlabbet) · öppen källkod (MIT)

## Om appen

Ohm-labbet tränar sambandet mellan ström och spänning i en elektrisk krets – Ohms lag, I = U / R – i fysik åk 7–9.

En krets ritas på skärmen med batteri, lampa, motstånd och amperemätare. Eleven ändrar spänningen i halva volt eller väljer motstånd bland fasta värden, och kretsen svarar direkt: amperemätarens nål och siffra ändras och lampan lyser starkare när effekten U · I ökar. Målet står i uppgiften och är markerat som ett guldstreck på mätaren.

Nivå 1: motståndet är givet och eleven ställer in spänningen. Nivå 2: spänningen är given och eleven väljer motstånd (större motstånd ger mindre ström). Nivå 3: två motstånd i serie, och eleven måste först inse att motstånden adderas (R = R₁ + R₂) innan spänningen ställs in. Femton uppgifter i tre nivåer, ungefär fem minuter för en hel runda.

Rätt svar ger en stjärna. Fel svar kostar inget: första felet förklarar vad som ska ändras, andra felet ger en ledtråd ("Öka spänningen.") och den knapp som ska tryckas pulserar.

Lgr22, fysik åk 7–9: "Sambandet mellan elektricitet och magnetism samt mellan ström och spänning i elektriska kretsar. Hur kretsarna kan användas i elektrisk utrustning." (FY.7-9.1.8)

Alla röster är inlästa på svenska och varje mening som sägs står också skriven, så appen fungerar med ljudet avstängt. Inga konton, ingen reklam, inga länkar ut, inga uppgifter om barn.

## Läroplanen

Ohm-labbet följer Lgr22 och tränar det här centrala innehållet:

- **Fysik, åk 7–9 – Fysiken i naturen och samhället:** Sambandet mellan elektricitet och magnetism samt mellan ström och spänning i elektriska kretsar. Hur kretsarna kan användas i elektrisk utrustning. (FY.7-9.1.8)

## Om Skolappar

Ohm-labbet är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Ohm-labbet körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
