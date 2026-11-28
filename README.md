# Scanner Fogli

App web per iPhone: fotografa un foglio, raddrizza la prospettiva, migliora la leggibilità e unisce le pagine in un PDF A4.
Tutto avviene sul telefono: le foto non vengono inviate a nessun server. Dopo la prima apertura funziona anche offline.

## File

| File | A cosa serve |
|---|---|
| `index.html` | L'app |
| `jspdf.umd.min.js` | Libreria che crea il PDF (jsPDF 2.5.1), inclusa per funzionare offline |
| `manifest.webmanifest` | Nome e icona per la schermata Home |
| `sw.js` | Service worker: salva l'app sul telefono per l'uso offline |
| `icons/` | Icone dell'app |

## Pubblicare su GitHub Pages

1. Crea un repository su GitHub, per esempio `scanner-fogli`. Può essere pubblico; con un piano gratuito GitHub Pages richiede un repository pubblico.
2. Carica tutti i file di questa cartella nella radice del repository:
   - dal sito: **Add file → Upload files**, trascina il contenuto della cartella (compresa `icons`), poi **Commit changes**;
   - oppure da terminale:
     ```
     git init
     git add .
     git commit -m "Prima versione"
     git branch -M main
     git remote add origin https://github.com/TUO-UTENTE/scanner-fogli.git
     git push -u origin main
     ```
3. Nel repository vai su **Settings → Pages**. In **Source** scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`, poi **Save**.
4. Dopo uno o due minuti l'app è online su `https://TUO-UTENTE.github.io/scanner-fogli/`.

## Installare sull'iPhone

1. Apri l'indirizzo in **Safari**.
2. Tocca **Condividi** → **Aggiungi alla schermata Home** → **Aggiungi**.
3. Apri l'app dall'icona. Da qui in poi funziona anche senza connessione.

## Aggiornare l'app

Quando modifichi un file, cambia `VERSION` in `sw.js` (per esempio da `'v4'` a `'v5'`) e la scritta "Versione N" in `index.html`, poi carica di nuovo i file.
Con la connessione la pagina viene sempre presa dalla rete, quindi la nuova versione arriva alla prima apertura; il numero di versione si vede nella schermata iniziale.

## Provarla sul PC

Da questa cartella: `npx serve .` e apri l'indirizzo che compare nel terminale.
