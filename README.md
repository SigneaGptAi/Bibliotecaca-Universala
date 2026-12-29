# KYRIE ELEISON – Biblia Universală

Aplicație web progresivă (PWA), pregătită pentru publicare pe GitHub Pages și utilizare pe telefon sau calculator.

## Ce include versiunea 1.0
- Interfață adaptivă pentru mobil și desktop.
- Selector de limbă: română, engleză, italiană, chineză, rusă, arabă și limbi africane (swahili, yoruba, amharică, zulu, hausa).
- Structură de cuprins pentru cele 66 de cărți ale canonului protestant.
- Filtrare Vechiul/Noul Testament și căutare după numele cărții.
- Import local de ediții JSON autorizate.
- Citire audio prin funcția de sinteză vocală a browserului/dispozitivului.
- PWA și cache de bază pentru utilizare offline după prima încărcare.

## Important despre texte și canon
Această arhivă este aplicația și infrastructura de lectură, nu o colecție completă de traduceri biblice. Nu include automat textul integral al Bibliei sau toate cărțile canonului ortodox/catolic. Traducerile pot fi protejate de drepturi de autor. Importă numai ediții din domeniul public sau pentru care ai permisiune. Structura poate fi extinsă cu cărți deuterocanonice și alte canoane.

## Format JSON pentru import
Exemplu:
```json
{
  "ro": {
    "Geneza": {
      "1": [
        "Textul versetului 1",
        "Textul versetului 2"
      ]
    }
  },
  "en": {
    "Genesis": {
      "1": ["Verse text"]
    }
  }
}
```
Cheile de limbă trebuie să fie codurile din selector (`ro`, `en`, `it`, `zh`, `ru`, `ar`, `sw`, `yo`, `am`, `zu`, `ha`). Numele cărților trebuie să corespundă cu numele din cuprinsul aplicației.

## Publicare pe GitHub Pages
1. Creează un repository GitHub nou.
2. Încarcă toate fișierele și directoarele din arhivă în rădăcina repository-ului.
3. Deschide **Settings → Pages**.
4. La **Build and deployment**, selectează **Deploy from a branch**.
5. Alege branch-ul `main` și folderul `/ (root)`, apoi apasă **Save**.
6. După publicare, deschide adresa GitHub Pages afișată de GitHub.

## Instalare pe Android
Deschide site-ul publicat în Chrome → meniul ⋮ → **Install app** sau **Add to Home screen**.

## Limitări cunoscute
- Audio folosește vocile instalate pe dispozitiv; nu este narare umană înregistrată.
- Importul edițiilor este local în browser și nu sincronizează automat între dispozitive.
- În această versiune, căutarea filtrează numele cărților; căutarea în versete poate fi adăugată ulterior.
