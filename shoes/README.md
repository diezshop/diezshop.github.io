# Diez-Shoes

Site vitrine multimarques : chaussures, sandales et savates, chaussettes, gants et casquettes
(Nike, Jordan, Adidas, Converse, Reebok, Under Armour, ASICS, Puma, New Balance, Vans, Hugo Boss, Lacoste).

## Ouvrir le projet dans VS Code

1. Dézippe `diez-shoes.zip`.
2. Dans VS Code : **Fichier → Ouvrir le dossier…** et choisis le dossier `diez-shoes`.
3. Installe l'extension **Live Server** (de Ritwick Dey).
4. Clic droit sur `index.html` → **Open with Live Server**. Le site s'ouvre dans ton navigateur
   et se recharge tout seul à chaque modification.

Tu peux aussi double-cliquer sur `index.html` pour l'ouvrir directement dans le navigateur.

## Organisation des fichiers

```
diez-shoes/
├── index.html          la page (structure HTML)
├── css/
│   └── style.css       tout le style : couleurs, mise en page, animations
├── js/
│   ├── data.js         le catalogue (articles, prix, marques) et les dessins de secours
│   ├── images.js       la liste des photos de chaque article
│   └── app.js          le fonctionnement : filtres, panier, favoris, fiche produit, animations
├── images/
│   ├── logo.svg        le logo # de Diez-Shoes
│   └── produits/       les photos des articles
├── CREDITS.md          auteurs et licences des photos
└── README.md
```

## Modifier le site

- **Changer un prix ou ajouter un article** : ouvre `js/data.js` et modifie le tableau `RAW`.
  Chaque ligne = `[nom, marque, rayon, prix, ancien prix (0 si pas de promo), dessin, couleur 1, couleur 2, badge, description]`.
  Rayons possibles : `chaussures`, `sandales`, `chaussettes`, `gants`, `casquettes`.
- **Mettre ta propre photo** : copie la photo dans `images/produits/` puis ajoute une ligne dans `js/images.js`,
  par exemple `5:{file:'images/produits/jordan-4.jpg',credit:'Diez-Shoes'},`
  (le numéro = la position de l'article dans `RAW`, en partant de 0).
  Un article sans photo affiche automatiquement un dessin.
- **Changer les couleurs du site** : en haut de `css/style.css`, les variables `--red`, `--ink`, `--bg`…
- **Changer l'adresse, le téléphone, les horaires** : dans le pied de page de `index.html`.

## Important avant de mettre le site en ligne

- Le site n affiche que les articles qui ont une photo (17 pour l instant). Les articles sans photo sont gardés dans data.js :
  il n'existe presque pas de photos libres de ces produits). Remplace-les par tes propres photos.
- Les photos viennent de Wikimedia Commons, sous licence libre. Garde les crédits (fichier `CREDITS.md`
  et la mention sous la photo dans la fiche produit). Ce sont des photos d'amateurs, pas les photos officielles des marques.
- Les photos officielles de Nike, Adidas, etc. sont protégées. Un revendeur les obtient auprès de la marque
  ou de son grossiste. Le mieux reste de photographier tes propres paires.
- Prix, stocks, adresse et téléphone sont des exemples.
- Le paiement et la newsletter ne sont pas branchés. Pour vendre pour de vrai, il faut une solution
  comme Shopify, WooCommerce ou Stripe.
