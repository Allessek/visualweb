# Truhlářství Bureš — demo web

Koncept pro ukázku VisualWeb V2 workflow na zadání "web pro truhláře". **Celá firma je hypotetická** — jméno, adresa, telefon, e-mail a founding rok jsou vymyšlené placeholdery, ne reálný klient. Než by šlo cokoliv nasadit ostře, je potřeba:

- nahradit jméno/adresu/telefon/e-mail reálnými údaji provozovny,
- nahradit fotky (dílna, hotové kusy, materiály) skutečnými fotkami — teď jsou to ilustrační fotky z Unsplash (volná licence), uvedené v patičce webu,
- ověřit/doplnit skutečnou otevírací dobu a svátky v `main.js` (proměnné `WEEK` a `HOLIDAYS`),
- doplnit skutečné souřadnice do mapy v `index.html` (`iframe` sekce Kontakt),
- po nasazení na Netlify ověřit, že formulář (Netlify Forms) skutečně chodí na e-mail.

## Stack

Vanilla HTML + CSS + JS, bez buildu — podle rozhodnutí z VisualWeb reference library: tohle je jednostránkový web lokálního řemeslníka, ne "cinematic" brief, takže žádný framework ani animační knihovna (žádné React/Next/Framer Motion). Odpovídá vzoru `erikaffe` / `stavebniny-u-tety`.

## Lokální spuštění

```bash
python -m http.server 5200 --directory truhlar-demo
```

Pak otevřít http://localhost:5200

## Nasazení

Netlify Drop — přetáhnout celou složku `truhlar-demo/`. Formulář v sekci Kontakt je napsaný pro Netlify Forms (`data-netlify="true"`) — lokálně needošle e-mail, až po nasazení na Netlify.

## Co je uvnitř (vzory z VisualWeb reference library)

- Timezone-korektní "otevřeno/zavřeno" stav v navigaci (`main.js`, `pragueNow()`) — vzor ze `stavebniny-u-tety`.
- Dependency-free galerie s klávesnicí, swipe a přednačítáním (`main.js`) — vzor z `erikaffe`.
- Scroll-reveal: `IntersectionObserver` jen přepíná třídu, animace žije v CSS (`style.css`, `.reveal`) — vzor z `erikaffe`.
- Signature vizuální motiv: "hoblina" (wood shaving curl) animovaná přes CSS custom properties (`--rot`) — stejný princip jako kávové zrno v `erikaffe`, jiný tvar vázaný na tenhle konkrétní obor.
- `schema.org` JSON-LD (`HomeAndConstructionBusiness`) s otevírací dobou v `<head>`.
- Žádné fake testimonials — místo recenzí sekce "Proces" (trust přes transparentnost, ne přes vymyšlené reference).
- Persistent mobile bottom bar (Volat / Poptávka) — Frictionless Action z Part III cinematic protokolu.
- Cinematic motion vrstva (clip-path reveal masking, parallax) **vědomě vynechána** — tohle není brief, který cinematic feel žádá; odpovídá podmíněnému pravidlu, ne univerzálnímu.
