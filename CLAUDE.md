# Español de bolsillo — Hinweise für die Arbeit am Code

Statische PWA für GitHub Pages, kein Build-Schritt, keine Abhängigkeiten.

| Datei | Inhalt | Lesen? |
|---|---|---|
| `app.js` | gesamte Logik (~1500 Zeilen): Speicher, Suche, Abfrage/SRS, Statistik, Cloud-Sync | ja, gezielt per Grep nach Abschnitt (`/* ===== Name =====`) |
| `style.css` | alle Stile | selten, per Grep nach Selektor |
| `index.html` | nur Markup und Tab-Leiste | selten |
| `content.js` | **~250 KB reine Daten** (GRAM, VOC, VERBS, SENT_DECKS) | nur bei Inhaltsänderung, nie komplett lesen |
| `examples.js` | ~140 KB Daten: `EX` = 2 Beispielsätze je Vokabelkarte (Schlüssel wie `c.key`, Zielwort in `[ ]` in ES und DE) | nur bei Inhaltsänderung, per Grep nach Schlüssel |
| `tipps.js` | Daten: Bereiche „Tipps & Tricks“ (Grammatik, Wörter) und „Frei sprechen“ (Gespräch, Aussprache, nach der Reise); `TIPPS`, gleiche Form wie `GRAM`, steht im Tab Grammatik hinter `GRAM` | nur bei Inhaltsänderung |
| `escenas.js` | „Bild des Tages“: 14 gezeichnete Szenen (`ESCENAS`), Auswahl nach Tag (`escenaOf`); angezeigt von `paintDay` in `app.js`, Bewegungen als `e-…`-Klassen in `style.css`; Meilensteine zeigen weiter das Rad | bei Änderungen am Tagesbild |
| `uebungen.js` | Daten der zusätzlichen Übungen: `DIALOGE` (Szenen), `TIPQ` (Fragen je Tipps-Kapitel), `REISE`, `TIPLINK` (Merkhilfen) | nur bei Inhaltsänderung |
| `extras.js` | Hörkarten, Merkhilfe, Szenen, Tipps üben, Album, Reisesätze (Knopf im Tab Wortschatz); Schalter je Profil in `q.extras` | bei Änderungen daran, vorher `docs/abfrage-und-trainer.md` |
| `textos.js` | Daten für das freie Üben: `SPRECH`, `LESE` (mit `LWORT`, `LWFORM`), `TABU`; Aufbau steht im Dateikopf | nur bei Inhaltsänderung |
| `praxis.js` | Sprechaufgabe, Lesetexte mit eigenen Karten, Umschreiben zu zweit | bei Änderungen daran, vorher `docs/abfrage-und-trainer.md` |
| `wisch.js` | Wischgesten: `swActs` legt je Bildschirm fest, was rechts und links bedeuten; Schalter `swq`, `swn` in `q.extras` | bei neuen Bildschirmen mit Zurück- oder Weiter-Knopf |
| `verbcore.js` | Verbtrainer, reine Logik: Formen aus `VERBS` lesen (`vtCards`), Antwort prüfen (`vtCheck`), Bewertungsstufe (`vtGradeOf`) | bei Änderungen am Trainer |
| `tipcore.js` | Tippkarten, reine Logik: getipptes Wort prüfen (`tipCheck` → ok · near · wrong), Eignung (`tipEligible`) | bei Änderungen an den Tippkarten |
| `verbtrainer.js` | Verbtrainer, Planung (`vtPlan`, `vtGrade`) und Übungsbildschirm (Tab „Konjugieren“) | bei Änderungen am Trainer |
| `tests/` | Testseiten (`verbcore`, `verbstate`, `verbui`, `verbregress`, `tipcore`, `tipstate`, `tipui`, `extras`, `praxis`, `nav`, `wisch`, `optlog`, `verlauf`, `sw`), siehe unten | beim Ändern von Trainer oder Tippkarten laufen lassen |
| `sw.js` | Service Worker | bei Änderungen an Dateiliste/Caching |
| `opt-worker.js` | Worker für den FSRS-Optimierer | selten |
| `fsrs/` | fsrs-browser 6.6 (WASM, angepasst, siehe `fsrs/LIESMICH.md`) | nie von Hand ändern |

## Regeln
- Jede Auslieferung: in `sw.js` `CACHE` hochzählen (`espanol-vN`), `APP_VERSION` in `app.js` anpassen, Cache-Zahl in README/ANLEITUNG nachziehen.
- Neue Datei → in `FILES` in `sw.js` eintragen.
- Gestaltung „Weich“: Farben nur als Variablen aus `style.css` (`--pri` Sand als Text, `--btn`/`--on-btn` gefüllte Knöpfe, `--es` Spanisch, `--rad` Blaugrau für Rad und Stufenbalken, `--saf` Fläche mit Text in `--on-saf`, `--alert`, `--ok`); hell und dunkel immer beide setzen. Schriften: `--lit` (Literata) für Spanisch und Überschriften, `--font` (Figtree) für alles andere; Dateien in `fonts/`, Lizenz `fonts/OFL.txt`, Cache-zuerst: bei Änderung `CACHE` hochzählen. Keine Rahmen oder Linien außer in Tabellen; der Aufbau steht im letzten Abschnitt von `style.css` und überschreibt die Bausteine darüber. Höhen von Kopf und Tableiste misst `app.js` in `--hdr`/`--nav`; keine festen Pixelabstände dafür. Das Rad kommt aus `ruedaSvg(gefüllt,gesamt,{cls,label,classes})`.
- Der Service Worker darf Fremd-Adressen (api.github.com) nie cachen: sonst friert der Lernpartner-Stand ein. Seite, Skripte und Stile: erst Netz, nach `NET_WAIT` (4 s) die Kopie, falls es eine gibt; gespeichert werden nur gute Antworten (`res.ok`, bei `.js`/`.css` kein HTML). Test: `tests/sw.html`.
- Lernstand und Planung (`SRS`, FSRS-6, Abgleich, `q.log`, Problemkarten, Tagesplan, Optimierer): vor Änderungen `docs/lernlogik.md` lesen. Immer beachten: neue `SRS`-Felder in den Abgleich (`mergeInto`, `cardNewer`) aufnehmen; nach Regel- oder Parameteränderung `rescheduleFromLog()`; `q.log` nie in Gist oder Wiederherstellungspunkte; `q.*`-Schlüssel haben je Profil das Präfix `P:<id>:`.
- Grammatik und Wortschatz: Übersicht (`#secs`) → Bereich → Kapitel, Zustand je Tab in `VIEW`, Wechsel nur über `goTo(bereich,kapitel)`. Bereich = `g` aus den Daten (`secOf`), Stufe eines Wortschatzkapitels steht im Gruppennamen (`Aufbau B1 · …`), siehe `docs/lernlogik.md`. Untertitel in `SECSUB`: bei neuem oder umbenanntem Bereich nachziehen. Bereiche mit Zwischentiteln (`g` = „Bereich: Zwischentitel“) stehen in `MULTI`. `p.words` im Wortschatz wird nur in der Anzeige zur Liste (`wordList`). Lange Kapitel: Abschnitte als `<details>` im Kapitel-HTML; Kapitel selbst daher immer mit `#ref > details` ansprechen. Test: `tests/nav.html`.
- Hinweise (Falle, Merke, Tico) stehen direkt an der Stelle, zu der sie gehören, nicht gesammelt am Kapitelende: `tr.nr` / `li.nr` unter der Zeile, sonst nach dem Absatz; in `tipps.js` einfach `note(…)` zwischen die Zeilen von `tab` / `dtab` / `ph` setzen (`dtab` = erste Spalte Deutsch, Spanisch mit `E(…)`; bei `tab` nie als erste Zeile, die gibt die Spaltenzahl vor). Ein Kasten = ein Gedanke.
- Wischgesten (`wisch.js`): drücken nur vorhandene Knöpfe, nie eigene Bewertungs- oder Navigationslogik. Laufende Übungen und Aufnahmen stehen in `SW_KEEP`, dort verlässt Wischen den Bildschirm nicht.
- Beispielsätze, Tippkarten, Verbtrainer: vor Änderungen `docs/abfrage-und-trainer.md` lesen. Immer beachten: Beispielsätze und Tippkarten ändern nur Darstellung bzw. Bewertungsvorschlag, Karte, Planung und Protokoll bleiben gleich; `vb:`-Karten stehen nicht in `allCards()`, `q.log`, `day()`.

## Prüfen ohne iPhone
Lokal `python -m http.server`, Seite im Browser öffnen, `fetch` auf `api.github.com` im Test mit einem Mock überschreiben (Gist mit zwei Lernstand-Dateien). Der Vorschau-Browser kann keinen Service Worker registrieren; Caching-Verhalten lässt sich nur auf dem Gerät prüfen.

## Tests
Im Projektordner `python -m http.server 8765`, dann je Seite `chrome --headless=new --user-data-dir=<neuer Ordner> --virtual-time-budget=30000 --dump-dom http://localhost:8765/tests/<seite>.html`; im Ergebnis muss `data-result="PASS …"` stehen. `<neuer Ordner>` bei jedem Lauf wechseln, damit `localStorage` leer ist.
- `sw` (Service Worker mit Attrappen), `verbregress` (Vokabelabfrage unverändert, Neuladen)
- Verbtrainer: `verbcore` (reine Logik), `verbstate` (Lernstand, Planung, Abgleich; lädt die App im iframe), `verbui` (Bedienung)
- `extras` (zusätzliche Übungen, auch Datenprüfung: Kapiteltitel in `TIPQ`/`TIPLINK` müssen in `TIPPS` stehen)
- `praxis` (Sprechen, Lesen, eigene Karten, Umschreiben, Klinik-Stufe, Subjuntivo Imperfecto; prüft auch, dass jedes Wort der Lesetexte nachschlagbar ist)
- `nav` (Grammatik und Wortschatz: Ebenen, Zurück, Suche, Wortlisten; Abfrage: Stufen A1–B2)
- `wisch` (Wischgesten mit nachgebauten Berührungen: bewerten, abbrechen, blättern, Scrollen, Tabellen, Schalter)
- `verlauf` (Protokoll aus dem Gist-Verlauf nachrechnen, mit nachgebautem Gist; ebenfalls echte Zeit)
- `optlog` (Protokoll ergänzen, Lücken im Protokoll, Optimierer nach Protokollverlust); rechnet im Worker, daher mit echter Zeit öffnen (z. B. Playwright), nicht mit `--virtual-time-budget`
- Tippkarten: `tipcore` (Prüflogik), `tipstate` (Auswahl `tipWanted`/`tipAnswer`), `tipui` (Bedienung, auch im Modus „Im Satz“)
