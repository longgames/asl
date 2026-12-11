# Arise: Władca Cieni

**Zagraj:** https://longgames.github.io/asl/

**Wersja testowa** (najnowsze poprawki przed wydaniem): https://longgames.github.io/asl/test/

Przeglądarkowa gra akcji RPG 3D inspirowana Solo Leveling. Jesteś Sung Jin-Woo – najsłabszym łowcą, który w podwójnym
lochu dostał dostęp do tajemniczego **Systemu**. Zamykasz Bramy rang E–S, zdobywasz poziomy i łupy, a pokonanych wrogów
wskrzeszasz jako **armię cieni**.

- **Miasto (menu):** Bramy, Statystyki, Ekwipunek, Armia cieni, Umiejętności, Łowcy (misje za złoto), Fabuła,
  restart całej gry (drugie kliknięcie potwierdza), zapowiedź dodatku „Ragnarok”.
- **Bramy:** E Loch z wilkami, D Podziemia goblinów, C Świątynia Karteni, B Czerwona Brama, A Loch wysokiej rangi,
  S Loch Monarchów. Każda kolejna odblokowuje się po pokonaniu bossa poprzedniej. Trudność: `1 + 2·ranga + 0,4·ranga² + 3·NG+`.
- **Lochy losowe przy każdym wejściu:** sale, korytarze szerokości 2, pętle, filary, ślepe odnogi z celami 3×3
  (za drzwiami albo **ukrytym przejściem**, które wykrywasz Percepcją) i **ukrytymi skarbami**, **pułapki z kolcami**,
  krata sali bossa otwierana po trzech falach, portal po pokonaniu bossa.
- **Fabuła w 6 etapach**, potem wszystkie Bramy dostępne, rekordy czasu i **New Game+**.

## Sterowanie

| Akcja | Komputer | Telefon |
|---|---|---|
| Ruch | WASD lub strzałki | gałka po lewej |
| Atak wręcz | LPM / Spacja / Z / Enter (można trzymać) | ATAK |
| Strzał many (5 MP, odnowienie ok. 1 s – krótsze z Zręcznością) | V lub PPM (można trzymać) | Strzał |
| Umiejętności | Q Zryw, E Zabójcze cięcie, R Ukrycie, F Krwiożerczość, T Dominacja Władcy | przyciski |
| Leczenie (25 MP, 10 s) | H | Leczenie |
| Wskrzeszenie cienia (15 MP) | X przy ciele | Powstań |
| Rozkaz cieni (atak / przy mnie) | C | Cienie |
| Ucieczka do miasta | Esc | Miasto |

Celowanie myszą; gdy mysz stoi ok. 2,5 s (albo grasz klawiaturą/dotykiem), gra celuje w najbliższego wroga.
Mała żółta strzałka obok postaci wskazuje drogę do najbliższego wroga (albo portalu).

## Aplikacja na telefon i komputer (PWA)

- **Android (Chrome):** baner „Zainstaluj” na dole ekranu albo menu ⋮ → *Zainstaluj aplikację*.
- **iPhone / iPad (Safari):** *Udostępnij* → *Do ekranu początkowego* (gra podpowiada to banerem).
- **Komputer (Chrome / Edge):** baner „Zainstaluj” albo ikona instalacji w pasku adresu – gra otwiera się we własnym
  oknie jak zwykły program. Wersja komputerowa ma pasek umiejętności na dole i pełne sterowanie klawiaturą i myszą,
  telefon – gałkę i przyciski dotykowe.
- **Offline:** po pierwszym uruchomieniu gra (razem z Three.js) działa bez internetu.
- **Zapis:** postęp (poziom, statystyki, ekwipunek, cienie, misje, rekordy) zapisuje się w pamięci urządzenia (`localStorage`).
- **„Dostępna nowa wersja”** – pojawia się w mieście po publikacji zmian; *Odśwież* wczytuje nową wersję, postęp zostaje.
  W trakcie walki banery są ukryte.
- **Udostępnij:** mała ikona w prawym dolnym rogu ekranu miasta.

Gra działa też po prostu po otwarciu `index.html` z dysku (bez serwera) – potrzebny jest wtedy internet do pobrania Three.js.

## Wersja testowa i produkcja

- Poprawki trafiają najpierw na gałąź **`test`** → publikacja pod **https://longgames.github.io/asl/test/**
  (znaczek „WERSJA TESTOWA”, w karcie przeglądarki „TEST ·”).
- Po akceptacji zmiany idą PR-em do **`main`** → produkcja pod **https://longgames.github.io/asl/**.
- Wersja testowa ma **osobny zapis** – przy pierwszym uruchomieniu kopiuje postęp z produkcji, potem już go nie rusza –
  osobną pamięć offline i osobną nazwę aplikacji („Arise test”), więc można ją też zainstalować obok produkcji.

## Struktura

- `index.html` – cała gra (HTML, CSS, JS w jednym pliku; Three.js r128 z cdnjs, HUD na osobnym canvasie 2D).
- `manifest.webmanifest`, `sw.js`, `icons/` – PWA (ikony z `scripts/icon.svg` przez `scripts/make-icons.cjs`).
- `tools/build-sw.mjs` – przy publikacji wpisuje do `sw.js` wersję (skrót plików) i listę plików.
- `.github/workflows/pages.yml` – publikacja na GitHub Pages: `main` w katalogu głównym, `test` w `test/`
  (push na `test` zleca publikację z `main`; jednorazowo: Settings → Pages → Source: GitHub Actions).
- `scripts/build-artifact.py` – podgląd jako Artifact na claude.ai (jeden plik bez PWA).
