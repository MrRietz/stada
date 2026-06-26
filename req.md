# Kravspecifikation – Enkel städchecklista för GitHub Pages

## Syfte

Skapa en enkel, snabb och mobilvänlig webbapplikation som hjälper användaren att fokusera på en städuppgift i taget. Applikationen ska fungera helt statiskt på GitHub Pages utan backend och spara status lokalt i webbläsaren.

---

# Mål

Användaren ska kunna:

* Se en lista med städmoment i rekommenderad ordning.
* Markera ett moment som klart genom att bocka i en checkbox.
* Stänga eller ladda om sidan utan att förlora sina markeringar.
* Nollställa checklistan med en resetknapp.

---

# Städmoment

Checklistan ska innehålla följande uppgifter i denna ordning:

1. ☐ Plocka undan
2. ☐ Diska
3. ☐ Dammtorka
4. ☐ Torka av köksytor
5. ☐ Rengöra toaletten
6. ☐ Rengöra kattlådan
7. ☐ Dammsuga
8. ☐ Skura
9. ☐ Tömma sopor

Ordningen är vald för att minimera onödigt dubbelarbete och hjälpa användaren att hålla fokus.

---

# Funktionella krav

## Checklista

* Varje uppgift visas på en egen rad.
* Varje rad innehåller:

  * en checkbox
  * namnet på uppgiften
* Ett klick på checkboxen markerar uppgiften som klar.
* Ett nytt klick avmarkerar den.

---

## Sparning

Applikationen ska använda `localStorage`.

När en checkbox ändras ska:

* status sparas direkt
* ingen manuell sparknapp behövas

Vid omladdning av sidan ska:

* tidigare status återställas automatiskt

---

## Reset

Det ska finnas en tydlig knapp:

**"Nollställ checklista"**

När användaren klickar på knappen ska:

* samtliga checkboxar avmarkeras
* sparad data i `localStorage` rensas
* checklistan återställas direkt

---

## Progress

Överst på sidan ska visas:

> **0 av 9 uppgifter klara**

Texten ska uppdateras automatiskt när användaren bockar av uppgifter.

När alla uppgifter är klara ska exempelvis visas:

> 🎉 Alla städmoment är klara!

---

## Design

Designen ska vara:

* minimalistisk
* lugn
* lättläst
* mobilanpassad
* fungera utan scroll på de flesta mobilskärmar

Undvik:

* animationer
* popup-fönster
* reklam
* onödiga menyer

---

## Tillgänglighet

* Checkboxar ska vara stora nog att trycka på mobil.
* Texten ska ha hög kontrast.
* Sidan ska kunna användas med tangentbord.
* Semantisk HTML ska användas.

---

# Teknisk lösning

Applikationen ska bestå av:

* `index.html`
* `style.css`
* `script.js`

Ingen backend.

Ingen databas.

Ingen inloggning.

Ingen extern lagring.

Sidan ska fungera direkt via GitHub Pages.

---

# localStorage

Använd ett tydligt nyckelnamn, exempelvis:

```
cleaningChecklist
```

Exempel på sparad data:

```json
{
  "Plocka undan": true,
  "Diska": false,
  "Dammtorka": true,
  "Torka av köksytor": false,
  "Rengöra toaletten": false,
  "Rengöra kattlådan": true,
  "Dammsuga": false,
  "Skura": false,
  "Tömma sopor": false
}
```

---

# Acceptanskriterier

Projektet är färdigt när:

* ✅ Alla nio städmoment visas.
* ✅ Det går att markera och avmarkera varje uppgift.
* ✅ Markeringar sparas automatiskt i `localStorage`.
* ✅ Markeringarna återställs efter omladdning.
* ✅ Progress räknas korrekt.
* ✅ Resetknappen återställer allt.
* ✅ Applikationen fungerar på GitHub Pages.
* ✅ Applikationen fungerar på både mobil och dator.

---

# Framtida förbättringar (ej krav)

* Mörkt och ljust tema.
* Egna anpassningsbara städuppgifter.
* Flera checklistor (t.ex. veckostädning och storstädning).
* Automatisk återställning varje vecka.
* Dra och släpp för att ändra ordning på uppgifter.
* Visning av senaste städdatum för varje uppgift.
* En knapp för **"Visa nästa uppgift"** som lyfter fram endast nästa ej avklarade moment för att minska risken att hoppa mellan uppgifter.
