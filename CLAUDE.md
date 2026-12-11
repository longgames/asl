# Arise: Władca Cieni – notatki dla Claude

Gra akcji RPG 3D inspirowana Solo Leveling (gracz: Sung Jin-Woo, System, Bramy E–S, armia cieni). Rozmowy z użytkownikiem
po polsku, gra tylko po polsku. Commity i PR po polsku.

## Najważniejsze ustalenia (nie łamać)

- **Jeden plik `index.html`**, cały kod w środku, prosty i czytelny. Three.js **r128 z cdnjs**
  (`https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`). HUD (paski, umiejętności, komunikaty, efekty,
  liczby obrażeń, winieta) rysowany na **osobnym canvasie 2D** (`#hud`) przez rzutowanie punktów 3D. Menu miasta to DOM.
- Gra ma działać po otwarciu pliku bez serwera. Zapis w `localStorage` (klucz `asl-save-v1`) zawsze w try/catch.
  Przy zmianie formatu zapisu – migracja w `loadSave`, nie kasowanie postępu.
- Bez `alert/confirm/prompt`. Potwierdzenia przez drugie kliknięcie (`confirmClick`).
- PWA jak w innych projektach użytkownika (przepis `pwa-na-telefon`): baner „Zainstaluj”/iOS, „Dostępna nowa wersja”
  (SW czeka na `SKIP_WAITING`), SW tylko przez HTTPS, ikona „Udostępnij” w rogu stopki miasta. Banery ukryte w trakcie walki
  (`body.in-game`). SW zapisuje też Three.js z cdnjs (offline). „Wersja komputerowa” = ta sama PWA instalowana
  na komputerze + układ HUD dla myszy/klawiatury (pasek umiejętności); telefon = gałka + przyciski (`input.touch`).
- Lochy (`genMap`): siatka 30×18 (+2/+1 na rangę), korytarze szerokości 2, pętle, filary, ślepe odnogi z celami 3×3.
  Kafelki: 0 podłoga, 1 ściana, 2 drzwi (otwierają się, gdy gracz podejdzie), 3 ukryte przejście (wykrywane Percepcją),
  4 krata sali bossa (otwiera się na fali bossa; zakładana tylko, gdy nie odcina reszty lochu). Generator sam sprawdza
  spójność (BFS) i losuje ponownie.
- Strzałka do najbliższego wroga ma być **mała, obok postaci** (nie na niej) – prośba użytkownika.
- Ruch wrogów/cieni: pola odległości BFS (`field`) liczone co 0,25 s od gracza i od wrogów; kolizje koło–kafelek
  (`collide`/`moveEnt` z krokami pośrednimi – nic nie przenika ścian, także dash i pociski).

## Polecenia i sprawdzanie

```bash
python3 -m http.server 8765                                  # lokalnie (albo po prostu otwórz index.html)
node scripts/make-icons.cjs scripts/icon.svg icons "#07080f" # ikony
python3 scripts/build-artifact.py <scratchpad>               # podgląd Artifact (bez PWA)
```

Podgląd dla użytkownika (ten sam link przy każdej publikacji): https://claude.ai/artifact/Ro3TxrjMj6mZJZGUzFCiic
(slug c8c90f6f-927a-46bd-8954-d64c05277ba9; w podglądzie nie ma instalacji ani offline – ograniczenia ramki).

- W testach Playwright podstawiać Three.js z npm (`three@0.128.0`, `build/three.min.js`) przez `ctx.route(/cdnjs/)`
  – cdnjs nie jest na liście dozwolonych hostów środowiska. WebGL: `--use-angle=swiftshader --enable-unsafe-swiftshader`.
- `window.__asl` – uchwyty do testów (S, G, input, enterGate, returnToCity, genMap, field, fieldDir, useSkill, tryRaise).
- Sprawdzone: 1800 losowych map bez błędu spójności; bot przechodzi Bramy E, C, S; nowa postać przechodzi E;
  drzwi/ukryte przejścia/skrzynie/pułapki; fabuła po S, NG+, restart; PWA (SW, offline, aktualizacja, udostępnianie, iOS).

## Sposób pracy z użytkownikiem

- **Najpierw wersja testowa** (ustalone 11.12): poprawki z gałęzi roboczej pushować też na gałąź **`test`**
  (`git push origin HEAD:test`, w razie potrzeby `--force-with-lease` – `test` to tylko podgląd) → po ok. 1–2 min
  https://longgames.github.io/asl/test/. Użytkownikowi podawać ten adres zamiast lokalnych kopii.
  Produkcja (`main`, https://longgames.github.io/asl/) dopiero przez PR, na wyraźną prośbę („Rób PR”).
- Workflow `pages.yml`: push na `test` tylko zleca (`gh workflow run --ref main`) publikację z `main`, która składa
  `main` → `/` i `test` → `/test/` (środowisko github-pages przyjmuje wdrożenia z gałęzi głównej). `build-sw.mjs` pomija `test/`.
- Rozdział wersji w kodzie: `IS_TEST` (ścieżka `…/test/`) → klucz zapisu `asl-test-save-v1` (pierwsze uruchomienie kopiuje
  `asl-save-v1`), znaczek „WERSJA TESTOWA”; `sw.js` liczy prefiks pamięci z zakresu (`asl-` / `asl-test-`) i produkcyjny SW
  nie obsługuje adresów `…/test/`. Status publikacji: `gh api repos/longgames/asl/actions/runs`.
- Na później (zgłoszone przez użytkownika, już zrobione w pierwszej wersji): drzwi, pułapki, ukryte skarby w celach,
  mniejsza strzałka.
