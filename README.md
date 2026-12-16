# CueSheet

Webová aplikácia na plánovanie setlistu a svetelných cue pre živé vystúpenia.
Semestrálny projekt z predmetu Frontendové technológie (UKF Nitra).

Pre každú šou si zostavíš poradie skladieb, aplikácia vypočíta začiatok každej
skladby a celkovú dĺžku, porovná ju s prideleným časom a ku každej skladbe
si zapíšeš svetelné cue s časom, typom a poznámkou.

**Živá verzia:** https://tomasnukf.github.io/cuesheet/

## Technológie

- Vue.js 3 (Composition API, `<script setup>`)
- Vue Router 4
- Pinia
- Vite
- HTML5, CSS3 (vlastné štýly, bez externej šablóny)

## Spustenie

```bash
npm install
npm run dev
```

Produkčný build: `npm run build` (výsledok je v priečinku `dist`).

## Podstránky

| Adresa       | Stránka | Čo robí                                                        |
| ------------ | ------- | -------------------------------------------------------------- |
| `/#/`        | Šou     | zoznam šou, výber aktívnej šou, pridanie, úprava, odstránenie  |
| `/#/setlist` | Setlist | poradie skladieb, časy začiatkov, kontrola prideleného času    |
| `/#/cues`    | Cue     | svetelné cue vybranej skladby, kontrola času cue               |

## Správa stavu

Celý stav je v jednom Pinia store `src/stores/shows.js`: zoznam šou (každá má
skladby a každá skladba svoje cue), aktívna šou a vybraná skladba. Všetky tri
stránky čítajú a menia ten istý store, takže zmena na jednej stránke sa hneď
prejaví na ostatných. Stav sa ukladá do `localStorage`.

## Znovupoužiteľné komponenty

| Komponent       | Použitie                                                       |
| --------------- | -------------------------------------------------------------- |
| `SectionCard`   | karta sekcie s nadpisom a slotmi, na všetkých stránkach        |
| `StatTile`      | dlaždica s číslom, na všetkých stránkach                       |
| `AlertBox`      | upozornenie (info / v poriadku / varovanie)                    |
| `ConfirmDialog` | potvrdenie odstránenia šou, skladby aj cue                     |
| `DurationInput` | vstup času min : s cez `v-model`, vo formulári skladby aj cue  |
| `TimelineBar`   | časová os setlistu, na stránke Šou aj Setlist                  |
| `TypeBadge`     | štítok typu cue                                                |
| `ShowCard`      | karta šou (props + emit)                                       |
| `SongRow`       | riadok setlistu (props + emit)                                 |
| `CueRow`        | riadok cue (props + emit)                                      |

Formuláre `ShowForm`, `SongForm` a `CueForm` slúžia na pridanie aj úpravu.

## Štruktúra

```
src/
  main.js            vytvorenie aplikácie, Pinia, router
  App.vue            horná lišta, navigácia, RouterView
  router/index.js    trasy
  stores/shows.js    Pinia store
  utils/             formátovanie času, typy cue
  components/        komponenty
  views/             tri stránky
  assets/main.css    globálne štýly
```

## Nasadenie na GitHub Pages

Súbor `.github/workflows/deploy.yml` po každom pushi do vetvy `main` zostaví
aplikáciu a nasadí ju na GitHub Pages (Settings > Pages > Source: GitHub Actions).
