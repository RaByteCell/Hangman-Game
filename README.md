# 🎮 Hangman – Galgenmännchen

Ein klassisches **Hangman-Spiel** im Browser, gebaut mit **HTML, CSS und Vanilla JavaScript** – ganz ohne Frameworks oder Bibliotheken.

Ziel ist es, ein zufällig ausgewähltes Wort Buchstabe für Buchstabe zu erraten, bevor das Galgenmännchen fertig gezeichnet ist. Ein Hinweis hilft beim Raten.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 📋 Inhalt

- [Funktionen](#-funktionen)
- [Starten](#-starten)
- [Spielanleitung](#-spielanleitung)
- [Projektstruktur](#-projektstruktur)
- [So funktioniert der Code](#-so-funktioniert-der-code)
- [Eigene Wörter hinzufügen](#-eigene-wörter-hinzufügen)
- [Was ich gelernt habe](#-was-ich-gelernt-habe)
- [Ideen für später](#-ideen-für-später)

---

## ✨ Funktionen

- 🎲 Zufälliges Wort aus einer Liste mit 40 Wörtern
- 💡 Passender Hinweis zu jedem Wort
- ⌨️ Bildschirmtastatur (a–z), die per JavaScript erzeugt wird
- ✅ Richtige Buchstaben erscheinen an allen passenden Stellen im Wort
- ❌ Zähler für Fehlversuche (maximal 6)
- 🖼️ Galgenmännchen-Bild wächst mit jedem Fehler
- 🏆 Gewinn- bzw. 💀 Verlust-Fenster mit GIF und Lösungswort
- 🔄 „Play Again“ startet sofort eine neue Runde

---

## 🚀 Starten

Es wird nichts installiert – ein Browser reicht.

```bash
git clone https://github.com/RaByteCell/Hangman-Game.git
cd Hangman-Game
```

Danach einfach die Datei **`index.html`** im Browser öffnen (Doppelklick).

> 💡 Tipp: In VS Code geht es noch bequemer mit der Erweiterung **Live Server** – Rechtsklick auf `index.html` → *Open with Live Server*.

---

## 🎯 Spielanleitung

1. Lies den **Hinweis** unter dem Wort.
2. Klicke auf einen **Buchstaben** der Bildschirmtastatur.
3. Ist der Buchstabe im Wort, erscheint er an allen richtigen Stellen.
4. Ist er nicht im Wort, wird das Galgenmännchen weitergezeichnet.
5. Errate das ganze Wort, **bevor du 6 Fehler** gemacht hast.
6. Mit **Play Again** beginnt eine neue Runde.

Jeder Buchstabe kann pro Runde nur einmal gewählt werden – benutzte Tasten werden ausgegraut.

---

## 📂 Projektstruktur

```text
Hangman-Game/
├── index.html            # Aufbau der Seite (Spielbrett)
├── style.css             # Aussehen und Layout
├── README.md
├── scripts/
│   ├── word-list.js      # Liste aller Wörter mit Hinweisen
│   └── script.js         # Die komplette Spiellogik
└── images/
    ├── hangman-0.svg     # leerer Galgen
    ├── hangman-1.svg     # … bis …
    ├── hangman-6.svg     # komplettes Galgenmännchen
    ├── victory.gif       # Gewinn-Animation
    └── lost.gif          # Verlust-Animation
```

---

## 🧠 So funktioniert der Code

Die Spiellogik steckt in `scripts/script.js` und besteht aus vier Funktionen:

| Funktion | Aufgabe |
|---|---|
| `getRandomWord()` | Zieht ein zufälliges Wort + Hinweis aus `wordList` und startet die Runde |
| `resetGame()` | Setzt alles auf Anfang: Zähler auf 0, leere Buchstabenfelder, Tasten wieder aktiv, Fenster ausblenden |
| `initGame(button, letter)` | Wird bei jedem Tastenklick aufgerufen – prüft den Buchstaben und ob gewonnen/verloren wurde |
| `gameOver(isVictory)` | Zeigt das Ende-Fenster mit passendem Text, GIF und Lösungswort |

### Ablauf

```text
Seite lädt
   └─► Tastatur a–z wird erzeugt (for-Schleife, Zeichencodes 97–122)
   └─► getRandomWord() ─► resetGame()
           │
           ▼
   Spieler klickt Buchstaben ─► initGame()
           ├─ Buchstabe im Wort?  ─► in die richtigen Felder schreiben
           └─ nicht im Wort?      ─► Fehler +1, nächstes Bild
           │
           ├─ 6 Fehler?                       ─► gameOver(false)
           └─ alle verschiedenen Buchstaben?  ─► gameOver(true)
                                                    │
                                    „Play Again“ ◄──┘ ─► getRandomWord()
```

### Interessante Stellen

- **Tastatur per Schleife:** Statt 26 Buttons ins HTML zu schreiben, erzeugt eine `for`-Schleife sie automatisch. `String.fromCharCode(97)` wandelt die Zahl 97 in den Buchstaben `"a"` um.
- **Leere Felder erzeugen:** `currentWord.split("").map(() => '<li class="letter"></li>')` erstellt für jeden Buchstaben des Wortes ein leeres Feld.
- **Gewinn erkennen mit `Set`:** `new Set("banane")` ergibt `{b, a, n, e}` – also nur die *verschiedenen* Buchstaben. Hat man so viele richtige Buchstaben gesammelt, ist das Wort vollständig.
- **Bilder durchnummeriert:** Durch `` `images/hangman-${wrongGuessCount}.svg` `` passt das Bild automatisch zur Anzahl der Fehler.

---

## ➕ Eigene Wörter hinzufügen

Öffne `scripts/word-list.js` und füge einen neuen Eintrag hinzu:

```js
{
    word: "schneemann",
    hint: "Steht im Winter im Garten und hat eine Karotte als Nase."
},
```

⚠️ Wörter bitte **kleingeschrieben** und **ohne Umlaute oder ß** eintragen – die Bildschirmtastatur enthält nur die Buchstaben a–z.

---

## 📚 Was ich gelernt habe

Dieses Projekt habe ich nach einem Tutorial nachgebaut und dabei geübt:

- Elemente mit `document.querySelector()` auswählen
- HTML mit JavaScript erzeugen und verändern (`createElement`, `innerText`, `innerHTML`)
- Auf Klicks reagieren mit `addEventListener()`
- Arrays und Objekte verwenden (`wordList`, `forEach`, `map`, `includes`)
- Zufallszahlen mit `Math.random()` und `Math.floor()`
- Template-Strings mit `` `${...}` ``
- Ein- und Ausblenden über CSS-Klassen (`classList.add` / `classList.remove`)

---

## 💡 Ideen für später

- [ ] Eingabe auch über die echte Tastatur (`keydown`-Event)
- [ ] Umlaute (ä, ö, ü) unterstützen
- [ ] Punkte- oder Serien-Zähler
- [ ] Schwierigkeitsstufen (kurze / lange Wörter)
- [ ] Spiel über GitHub Pages online stellen

---

## 👤 Autorin

**RaByteCell** – [GitHub-Profil](https://github.com/RaByteCell)
