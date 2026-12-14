// TD installation (jour 1) : point de départ.
// Lire data/plats.json, calculer le total de la commande en centimes, puis l'afficher en euros.
// Lancer : pnpm tsx scripts/menu.ts

import { readFile } from 'node:fs/promises'

type OrderLine = {
  name: string
  priceCents: number
  quantity: number
}


async function afficherPlats() {
  const plats = await readFile("data/plats.json", "utf-8");
  const platsparse = JSON.parse(plats) as OrderLine[];
  const total = platsparse.reduce((acc, plats) => acc + plats.quantity * plats.priceCents, 0);
  const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
  console.log(euros.format(total));
}


// Étape 1 : lire le fichier avec readFile (pensez à await) et JSON.parse.
// Étape 2 : typer le résultat en OrderLine[].
// Étape 3 : calculer le total en centimes (reduce).
// Étape 4 : afficher le total en euros avec Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).

afficherPlats()

export {}
