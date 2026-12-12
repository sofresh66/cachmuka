# Prompts images — Cach'muka

Un prompt par image, prêt à copier-coller dans Midjourney, Flux, Firefly, DALL·E ou Ideogram.
Les prompts sont en anglais car les générateurs les comprennent mieux.

**Comment s'en servir**
- `--ar 3:2` etc. = le format (syntaxe Midjourney). Sur un autre outil, retire la fin `--ar …` et choisis le format indiqué dans le menu de l'outil.
- Si ton outil a un champ « negative prompt », colle-y le texte ci-dessous. Sur Midjourney, il est déjà intégré via `--no`.
- Génère 4 variantes, garde la meilleure, puis enregistre-la avec **exactement** le nom de fichier indiqué (en .jpg) dans le bon dossier.
- Pour que les 12 packshots aient l'air d'une seule séance photo, garde la même fin de prompt (fond, lumière). Sur Midjourney, tu peux ajouter `--sref` avec l'URL de ton premier packshot réussi pour fixer le style.

**Negative prompt commun**
```
text, letters, logo, brand name, watermark, signature, caption, frame, border, cartoon, illustration, 3d render, plastic look, oversaturated colors, harsh flash, cluttered background, deformed hands, extra fingers, distorted face, low resolution, blurry
```

**Direction artistique commune** : luxe discret, palette ivoire / sable / camel / cognac / noir chaud / or patiné, lumière naturelle douce et dorée, grain argentique léger, éditorial haute couture façon magazine de mode.

---

## 1. Hero — `images/hero.jpg`
Plein écran d'accueil. Au scroll, la photo se referme en **arche étroite au centre** : le sujet doit être **bien centré**, sur un fond **sombre**.

```
Cinematic luxury fashion campaign photograph, a poised model centered in the frame wearing oversized tortoiseshell cat-eye sunglasses and a long camel cashmere coat, holding a small black grained leather handbag with a brass clasp, standing in a dark Parisian haussmannian interior, warm golden side light falling across the face, deep chocolate and black shadows, rich warm tones, quiet elegance, shot on medium format, 85mm lens, shallow depth of field, subtle film grain, editorial haute couture mood, subject centered vertically and horizontally, generous dark negative space on both sides --ar 3:2 --style raw --no text, logo, watermark
```

---

## 2. Cartes univers (3 images plein écran)
Chaque carte occupe tout l'écran. Le titre et le texte sont **en bas à gauche** : place le sujet **au centre-droit** et garde un bas-gauche sombre et calme.

### 2.1 Lunettes — `images/univers-lunettes.jpg`
```
Luxury eyewear still life, a pair of tortoiseshell acetate cat-eye sunglasses with gold metal hinges resting on a block of travertine stone, placed center-right of the frame, warm late afternoon sunlight casting long sharp shadows and amber reflections through the lenses, dark warm background fading to deep brown at the bottom left, minimal composition, high-end editorial product photography, medium format, crisp detail, subtle film grain --ar 16:9 --style raw --no text, logo, watermark
```

### 2.2 Maroquinerie — `images/univers-maroquinerie.jpg`
```
Luxury leather goods still life, a structured black grained calfskin handbag with a sculpted top handle and a polished brass clasp, standing on a dark walnut console, placed center-right of the frame, soft golden window light grazing the leather texture, deep warm shadows, empty dark lower left area, quiet opulent atmosphere, high-end editorial product photography, medium format, rich detail, subtle film grain --ar 16:9 --style raw --no text, logo, watermark
```

### 2.3 Prêt-à-porter — `images/univers-pret-a-porter.jpg`
```
Luxury fashion editorial photograph, a model seen from mid-thigh up standing center-right in a long camel double-face cashmere coat over an ivory ribbed cashmere turtleneck, calm confident pose, looking away from the camera, minimalist dark warm-toned studio with a single golden key light, soft falloff into deep brown shadows on the left side, refined timeless elegance, medium format, 85mm lens, subtle film grain --ar 16:9 --style raw --no text, logo, watermark
```

---

## 3. Lookbook « L'hiver, en lumière » (5 images)
Galerie horizontale sur fond noir. Les photos glissent un peu latéralement dans leur cadre : garde le **sujet centré**, avec un peu de marge à gauche et à droite.

### 3.1 Manteau Cachemire — `images/lookbook-1.jpg`
```
Winter fashion editorial, full-length portrait of a model walking on a misty Parisian bridge at dawn, wearing a long camel double-face cashmere coat with horn buttons, coat moving slightly in the wind, soft golden backlight through the fog, muted ivory and camel palette, elegant and cinematic, medium format, 85mm, shallow depth of field, subtle film grain, subject centered --ar 4:5 --style raw --no text, logo, watermark
```

### 3.2 Solaires Aurore — `images/lookbook-2.jpg`
```
Close-up beauty and eyewear portrait, a model wearing tortoiseshell cat-eye sunglasses with brown-to-amber gradient lenses, winter sun low on the horizon creating warm golden reflections on the lenses, ivory cashmere collar against the chin, soft skin texture, warm cream and honey tones, luxury eyewear campaign, medium format, 100mm macro portrait, subtle film grain, face centered --ar 4:5 --style raw --no text, logo, watermark
```

### 3.3 Sac Le Muka — `images/lookbook-3.jpg`
```
Luxury fashion detail shot, a gloved hand holding a structured black grained calfskin handbag with a sculpted handle and polished brass clasp, against a long camel cashmere coat, falling snowflakes softly out of focus, golden winter streetlight, warm black, camel and gold palette, elegant editorial composition, medium format, shallow depth of field, subtle film grain, bag centered --ar 1:1 --style raw --no text, logo, watermark
```

### 3.4 Col Roulé & Riviera — `images/lookbook-4.jpg`
```
Fashion editorial portrait, a model wearing an ivory ribbed cashmere turtleneck and thin gold aviator sunglasses with polarized brown lenses, seated by a large window of a snowy alpine chalet, soft diffused winter light, warm wood and ivory tones, calm luxurious mood, medium format, 85mm, shallow depth of field, subtle film grain, subject centered --ar 3:4 --style raw --no text, logo, watermark
```

### 3.5 Cabas Voyage — `images/lookbook-5.jpg`
```
Luxury travel fashion editorial, a model in a charcoal wide-leg wool trousers and a champagne silk shirt walking along a vintage train station platform, carrying a large structured tan leather tote bag, warm golden evening light through the glass roof, soft haze, elegant movement, camel, charcoal and gold palette, medium format, 50mm, cinematic, subtle film grain, subject centered --ar 4:5 --style raw --no text, logo, watermark
```

---

## 4. La Maison (2 images)

### 4.1 Atelier — `images/atelier.jpg`
Grande photo verticale.
```
Luxury leather atelier interior, an artisan's hands hand-stitching a cognac leather piece with waxed linen thread at a wooden workbench, traditional tools neatly arranged, leather hides hanging in the soft-focus background, warm natural window light, honey and cognac tones, authentic French craftsmanship, documentary editorial style, medium format, shallow depth of field, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

### 4.2 Détail — `images/detail.jpg`
Petite photo verticale, gros plan.
```
Extreme macro close-up of luxury craftsmanship details, a polished brass clasp on black grained calfskin leather beside a perfectly painted edge and fine saddle stitching, a corner of a tortoiseshell acetate frame entering the frame, warm golden raking light revealing texture, rich black, cognac and gold palette, high-end product macro photography, crisp focus, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

---

## 5. Produits (12 produits × 2 photos)
Dossier : `images/produits/`. Format **4:5** (1200 × 1500 px).

- **`-1.jpg` = packshot** : le produit seul, fond ivoire uni, identique pour les 12 produits.
- **`-2.jpg` = porté / ambiance** : apparaît au survol de la carte produit.

Fin de prompt commune des packshots (déjà incluse ci-dessous) :
`…on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp, medium format`

### Lunettes

#### Aurore — solaires œil-de-chat écaille
`aurore-1.jpg`
```
Tortoiseshell acetate cat-eye sunglasses with brown-to-amber gradient lenses and thin gold hinges, three-quarter front view, temples slightly open, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`aurore-2.jpg`
```
Beauty portrait of a model wearing tortoiseshell cat-eye sunglasses with gradient amber lenses, hair pulled back, ivory knit collar, warm sunlight on the skin, soft cream background, luxury eyewear campaign, medium format, 85mm, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

#### Riviera — aviateur doré polarisé
`riviera-1.jpg`
```
Thin polished gold metal aviator sunglasses with polarized brown lenses and slim double bridge, front view, temples folded, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`riviera-2.jpg`
```
Editorial portrait of a model wearing gold aviator sunglasses with brown polarized lenses on a sunny Riviera yacht deck, white linen shirt, deep blue sea out of focus, warm golden light, relaxed luxury, medium format, 85mm, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

#### Opéra — monture optique ronde noire
`opera-1.jpg`
```
Round black acetate optical eyeglasses frame with clear demo lenses and small gold rivets, three-quarter front view, temples open, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`opera-2.jpg`
```
Intellectual editorial portrait of a model wearing round black acetate optical glasses, reading in an old Parisian library, dark wood shelves softly blurred, warm lamp light, charcoal turtleneck, refined and calm, medium format, 85mm, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

#### Sirocco — masque solaire édition limitée
`sirocco-1.jpg`
```
Futuristic luxury shield sunglasses with a single wraparound bronze mirrored lens and finely engraved gold temples, three-quarter view, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`sirocco-2.jpg`
```
Bold fashion portrait of a model wearing bronze mirrored shield sunglasses in the desert at golden hour, sand dunes and warm wind, hair moving, silk scarf, strong sculptural shadows, high fashion campaign, medium format, 85mm, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

### Maroquinerie

#### Le Muka — sac à main signature
`le-muka-1.jpg`
```
Structured black grained calfskin handbag with a sculpted rigid top handle and a polished brass clasp, front three-quarter view, standing upright, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`le-muka-2.jpg`
```
Fashion editorial detail of a model holding a structured black grained leather handbag with a brass clasp at hip height, wearing a camel cashmere coat, Parisian stone facade in soft focus, warm afternoon light, medium format, 85mm, shallow depth of field, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

#### Pochette Soirée — cuir lisse ivoire
`soiree-1.jpg`
```
Small smooth ivory leather evening clutch with a minimalist flap and a fine detachable gold chain arranged in a gentle curve beside it, front view, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`soiree-2.jpg`
```
Evening fashion editorial, a model in a black satin gown holding an ivory leather clutch with a thin gold chain, at a candlelit opera house balcony, warm golden bokeh, glamorous and intimate mood, medium format, 85mm, shallow depth of field, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

#### Portefeuille Long — cuir cognac zippé
`portefeuille-1.jpg`
```
Long cognac leather zip-around wallet with hand-painted dark brown edges and a gold zipper pull, lying flat at a slight angle, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`portefeuille-2.jpg`
```
Lifestyle still life of an open cognac leather zip wallet on a dark walnut desk next to a fountain pen, a leather notebook and gold-rimmed reading glasses, warm morning window light, refined masculine and feminine elegance, editorial product photography, medium format, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

#### Cabas Voyage — grand tote structuré
`cabas-1.jpg`
```
Large structured tan leather tote bag with two flat top handles and clean saddle-stitched edges, front view, standing upright, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`cabas-2.jpg`
```
Travel fashion editorial, a model carrying a large tan leather tote on the shoulder walking through a sunlit airport lounge with large windows, ivory knit and charcoal trousers, warm golden light, effortless luxury, medium format, 50mm, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

### Prêt-à-porter

#### Manteau Cachemire — long, double face, camel
`manteau-1.jpg`
```
Long camel double-face cashmere coat with horn buttons and wide lapels, displayed on an invisible ghost mannequin, front view, full length, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp fabric texture, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`manteau-2.jpg`
```
Full-length fashion editorial of a model wearing a long camel double-face cashmere coat walking on a Parisian cobblestone street in winter, coat flowing, soft golden morning light, muted camel and grey palette, medium format, 85mm, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

#### Pull Col Roulé — cachemire côtelé ivoire
`col-roule-1.jpg`
```
Ivory ribbed cashmere turtleneck sweater, neatly folded with the rolled collar visible, front view, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp knit texture, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`col-roule-2.jpg`
```
Soft fashion portrait of a model wearing an ivory ribbed cashmere turtleneck, sitting by a window with a cup of coffee, gentle winter light, warm cream and beige tones, cozy quiet luxury, medium format, 85mm, shallow depth of field, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

#### Chemise en Soie — soie lavée champagne
`chemise-1.jpg`
```
Champagne washed silk shirt with mother-of-pearl buttons and a soft fluid collar, displayed on an invisible ghost mannequin, front view, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow showing the silk sheen, centered, luxury e-commerce packshot, ultra sharp, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`chemise-2.jpg`
```
Fashion editorial of a model wearing a champagne silk shirt half tucked into charcoal trousers, in a sunlit minimalist Parisian apartment with tall windows, silk catching the warm light, relaxed elegance, medium format, 85mm, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

#### Pantalon Tailleur — laine anthracite, taille haute
`tailleur-1.jpg`
```
High-waisted charcoal wool wide-leg tailored trousers with front pleats and a sharp center crease, displayed on an invisible ghost mannequin, front view, full length, on a seamless warm ivory paper background, soft diffused studio light from the upper left, delicate natural shadow, centered, luxury e-commerce packshot, ultra sharp fabric texture, medium format --ar 4:5 --style raw --no text, logo, watermark
```
`tailleur-2.jpg`
```
Full-length fashion editorial of a model in high-waisted charcoal wide-leg wool trousers and an ivory cashmere knit, standing in a bright gallery with travertine floors, strong graphic shadows, warm natural light, modern tailoring, medium format, 50mm, subtle film grain --ar 4:5 --style raw --no text, logo, watermark
```

---

## 6. Logo (facultatif) — `images/logo.svg`
Les générateurs d'images écrivent mal les lettres. Génère plutôt un **monogramme** sans texte, puis ajoute le nom « CACH'MUKA » toi-même (Canva, Figma, Illustrator) en police Cormorant Garamond, lettres espacées.

```
Minimalist luxury monogram emblem combining the letters C and M, thin elegant serif strokes, gold foil on a warm ivory background, perfectly centered, symmetrical, vector style, flat, timeless haute couture branding --ar 1:1 --no extra text, mockup, 3d
```
Convertis-le ensuite en SVG (par exemple avec vectorizer.ai) ou exporte-le en PNG transparent.
