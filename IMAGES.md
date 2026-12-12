# Images à fournir — Cach'muka

Dépose chaque photo dans le dossier indiqué, **avec exactement ce nom de fichier** (en .jpg).
Dès qu'un fichier existe, il remplace automatiquement le dessin doré provisoire sur le site.

## 1. Ambiance (11 images)

| Fichier | Où sur le site | Format conseillé |
|---|---|---|
| `images/hero.jpg` | Accueil plein écran, se referme en arche au scroll | Paysage 3:2, 2400 × 1600 px, sombre, sujet **centré** |
| `images/univers-lunettes.jpg` | Carte plein écran « Lunettes » | Paysage 16:9, 2400 × 1350 px, sujet centre-droit |
| `images/univers-maroquinerie.jpg` | Carte plein écran « Maroquinerie » | Paysage 16:9, 2400 × 1350 px, sujet centre-droit |
| `images/univers-pret-a-porter.jpg` | Carte plein écran « Prêt-à-porter » | Paysage 16:9, 2400 × 1350 px, sujet centre-droit |
| `images/lookbook-1.jpg` | Lookbook horizontal — Manteau Cachemire | Portrait 4:5, 1200 × 1500 px |
| `images/lookbook-2.jpg` | Lookbook — Solaires Aurore | Portrait 4:5, 1200 × 1500 px |
| `images/lookbook-3.jpg` | Lookbook — Sac Le Muka | Carré 1:1, 1500 × 1500 px |
| `images/lookbook-4.jpg` | Lookbook — Col Roulé & Riviera | Portrait 3:4, 1200 × 1600 px |
| `images/lookbook-5.jpg` | Lookbook — Cabas Voyage | Portrait 4:5, 1200 × 1500 px |
| `images/atelier.jpg` | Section « La Maison », grande photo | Portrait 4:5, 1200 × 1500 px |
| `images/detail.jpg` | Section « La Maison », petite photo (gros plan) | Portrait 4:5, 900 × 1125 px |

Les prompts pour générer chaque image sont dans `PROMPTS-IMAGES.md`.

## 2. Produits (12 produits × 2 photos = 24 images)

Dossier : `images/produits/`
- `-1.jpg` = photo principale (produit seul, fond uni clair de préférence)
- `-2.jpg` = photo qui apparaît au survol (produit porté / autre angle) — facultative

Format conseillé : portrait 4:5, 1200 × 1500 px.

| Catégorie | Produit | Fichiers |
|---|---|---|
| Lunettes | Aurore | `aurore-1.jpg`, `aurore-2.jpg` |
| Lunettes | Riviera | `riviera-1.jpg`, `riviera-2.jpg` |
| Lunettes | Opéra | `opera-1.jpg`, `opera-2.jpg` |
| Lunettes | Sirocco | `sirocco-1.jpg`, `sirocco-2.jpg` |
| Maroquinerie | Le Muka | `le-muka-1.jpg`, `le-muka-2.jpg` |
| Maroquinerie | Pochette Soirée | `soiree-1.jpg`, `soiree-2.jpg` |
| Maroquinerie | Portefeuille Long | `portefeuille-1.jpg`, `portefeuille-2.jpg` |
| Maroquinerie | Cabas Voyage | `cabas-1.jpg`, `cabas-2.jpg` |
| Prêt-à-porter | Manteau Cachemire | `manteau-1.jpg`, `manteau-2.jpg` |
| Prêt-à-porter | Pull Col Roulé | `col-roule-1.jpg`, `col-roule-2.jpg` |
| Prêt-à-porter | Chemise en Soie | `chemise-1.jpg`, `chemise-2.jpg` |
| Prêt-à-porter | Pantalon Tailleur | `tailleur-1.jpg`, `tailleur-2.jpg` |

Les noms, prix et descriptions des produits sont provisoires : ils se modifient en haut de `js/main.js` (tableau `PRODUCTS`).
Pour ajouter ou retirer un produit, il suffit d'ajouter ou retirer une ligne dans ce tableau.

## 3. Logo (facultatif)

`images/logo.svg` (ou .png sur fond transparent). Sans logo, le site utilise le nom « CACH'MUKA » en typographie.

## Total

- **Minimum : 23 images** (11 d'ambiance + 1 photo par produit)
- **Idéal : 35 images** (11 d'ambiance + 2 photos par produit)
- \+ le logo si tu en as un

## Voir le site en local

```
python serve.py
```
puis ouvrir http://localhost:5173
