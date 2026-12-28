# KÖZ — Görsel ve video promptları

Promptlar İngilizce; modeller İngilizceyi daha iyi anlıyor. Açıklamalar Türkçe.

**Sıra önemli:** Önce Nano Banana ile 4 ana kare üret, sonra bu kareleri Leonardo'ya verip aralarındaki videoları ürettir. Böylece videoda et, lavaş ve ışık her sahnede aynı kalır.

---

## 1. Ana kareler (Nano Banana, 16:9)

Ortak kurallar (her prompt bunları zaten içeriyor):
- Konu kadrajın **sağ %60'ında**, sol taraf boş ve karanlık. Sitedeki büyük başlık oraya geliyor.
- Yazı, logo, insan yüzü, el yok.

**Tutarlılık için:** 2., 3. ve 4. kareyi üretirken bir önceki kareyi görsel olarak yükle, sonra promptu yaz.

### K1 — Ateşte dönen döner → `k1.png`
```
Cinematic food commercial still, 16:9. A tall vertical doner kebab cone on a steel rotisserie spit, slowly turning in front of a vertical wall of glowing red-hot oak charcoal. Crispy caramelized outer layers, glistening dripping fat, small flames licking from the left side, floating orange embers and sparks. Very dark charcoal-black studio background, warm orange rim light, shallow depth of field, 85mm lens, ultra realistic. The doner sits in the RIGHT 60% of the frame; the LEFT 40% is empty dark background. Below the doner, out of focus, a round lavash flatbread on a dark wooden board. No text, no logos, no people, no hands.
```

### K2 — Bıçak iniyor, dilimler düşüyor → `k2.png` *(K1'i yükle)*
```
Keep exactly the same doner, spit, charcoal wall, lighting and camera as the attached image. Now a long thin steel doner knife glides down the right side of the cone and paper-thin curled slices of meat peel off and fall downward through the air in a cascade toward a round fresh lavash flatbread lying on a dark wooden board directly below. Motion-frozen slices mid-air, embers floating. Doner stays in the right 60% of the frame, left 40% empty and dark. No text, no hands, no people.
```

### K3 — Lavaşın üstü dolu, kamera yukarıdan → `k3.png` *(K2'yi yükle)*
```
Same scene, same lighting and same wooden board as the attached image, but the camera has tilted down to a 45-degree overhead view of the round lavash flatbread. The lavash is now piled with juicy doner slices, diced tomatoes, sumac-dusted red onion rings and chopped fresh parsley; a few last pieces of parsley are still falling from above. Light steam rising. Warm orange ember glow out of focus in the background. Subject in the right 60% of the frame, left 40% dark and empty. No text, no hands.
```

### K4 — Dürüm sarılmış, kâğıtta → `k4.png` *(K3'ü yükle)*
```
Same board and lighting as the attached image. The lavash is now tightly rolled into a perfect doner durum wrap lying diagonally on the board, its right half wrapped in rustic kraft paper, the open left end showing juicy meat, tomato, onion and parsley inside. Gentle steam rising, glowing embers out of focus in the background. Hero product shot. Subject in the right 60% of the frame, left 40% dark and empty. No text, no logos, no hands.
```

---

## 2. Video (Leonardo, Image to Video)

Leonardo'da **Image to Video** bölümünü aç. **Başlangıç ve bitiş karesi** (Start / End frame) destekleyen bir model seç; Kling ya da Veo sürümleri bunu destekliyor.

Ayarlar: 16:9 · 1080p (yoksa 720p) · 5–8 saniye · ses kapalı.

| Klip | Başlangıç karesi | Bitiş karesi | Kaydet |
|---|---|---|---|
| 1 | k1.png | k2.png | `1.mp4` |
| 2 | k2.png | k3.png | `2.mp4` |
| 3 | k3.png | k4.png | `3.mp4` |

Video sitede kaydırmayla ileri geri oynatılacak. Bu yüzden **kamera sakin olmalı ve sahne kesilmemeli.** Hızlı hareket olursa kaydırırken titrer.

### Klip 1 — ateş → bıçak
```
Slow-motion cinematic food commercial. The doner kebab slowly rotates on its spit in front of the glowing charcoal, flames flicker and embers drift upward. A long steel knife enters from the right and glides down the cone, shaving paper-thin slices that curl and fall in slow motion toward the lavash below. Smooth, slow camera push-in. No cuts, no camera shake, no text, no people.
```

### Klip 2 — dilimler lavaşa düşüyor → yeşillik
```
Slow-motion: thin doner slices fall and land softly on the round lavash, then diced tomatoes, sumac red onion rings and chopped parsley rain down onto the pile. The camera smoothly tilts down from side view to a 45-degree overhead view in one continuous move. Steam rises. No cuts, no shake, no text, no hands.
```

### Klip 3 — lavaş kendi kendine dürülüyor → kâğıt
```
Satisfying slow-motion: the lavash rolls itself up tightly from the near edge into a perfect durum wrap in one smooth continuous motion, then a sheet of kraft paper folds around its right half. Gentle steam rises, embers glow in the blurred background. Locked-off camera, no cuts, no text, no hands.
```

### Tek klip alternatifi
Kareler arası geçiş zorlarsa, yalnızca `k1.png` ile tek ve uzun bir klip de olur. Kaydet: `1.mp4`.
```
One continuous slow-motion shot, no cuts: a doner kebab rotates on a spit in front of glowing charcoal; a knife shaves thin slices that fall onto a lavash below; tomatoes, onions and parsley rain down; the camera tilts to overhead and the lavash rolls itself into a durum wrap, then kraft paper wraps around it. Steam, embers, dark studio, cinematic lighting. Subject on the right side of the frame, left side dark and empty.
```

### Mobil için (isteğe bağlı)
Aynı üç klibi **9:16** olarak da üretebilirsin. Dikey çekimde konuyu kadrajın **üst yarısına** koy. Dosyaları `m1.mp4`, `m2.mp4`, `m3.mp4` olarak kaydet. Üretmezsen telefonda yatay video kırpılarak gösterilir.

---

## 3. Menü ve bölüm görselleri (Nano Banana)

Dosya adları önemli; site görselleri bu adlarla kendisi bulur.

| Dosya | Oran | Prompt |
|---|---|---|
| `durum.png` | 4:5 | `Hero food photo of a doner durum wrap cut in half on kraft paper, showing juicy doner meat, tomato, sumac onion and parsley inside. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `iskender.png` | 4:5 | `Iskender kebab on a copper plate: thin doner slices over cubed pide bread, glossy tomato sauce, sizzling browned butter being poured over, a dollop of thick yogurt, roasted green pepper and tomato. Dark moody background, warm light, ultra realistic food photography. No text.` |
| `adana.png` | 4:5 | `Two Adana kebab skewers fresh off a charcoal grill resting on lavash, charred tomatoes and long green peppers, sumac onions and parsley. Light smoke, dark moody background, warm ember light, ultra realistic. No text.` |
| `tavuk.png` | 4:5 | `Chicken doner wrap cut open showing golden chicken, fries, pickles and garlic sauce, on parchment paper. Dark moody background, warm light, ultra realistic food photography. No text.` |
| `ocak.png` | 4:3 | `Inside a traditional Turkish ocakbasi kebab restaurant at night: a vertical doner roasting in front of glowing charcoal under a hammered copper hood, warm orange light, smoke, cinematic wide shot, no faces, no text.` |

---

## 3b. Yeni menü ürünleri (Nano Banana)

Dosya adları önemli; site görselleri bu adlarla kendisi bulur. Sitede görünmeleri için ürünün `src/data/site.ts` içindeki `menu` listesine aynı `slug` ile eklenmesi gerekir.

| Dosya | Oran | Prompt |
|---|---|---|
| `kuzu-sis.png` | 4:5 | `Hero food photo of two lamb shish skewers on lavash, juicy charcoal-grilled lamb cubes with charred edges, charred tomatoes, green peppers, sumac onion and parsley. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `tavuk-sis.png` | 4:5 | `Hero food photo of two chicken shish skewers on lavash, golden yogurt-marinated chicken cubes with grill marks, charred tomatoes, green peppers, sumac onion and garlic yogurt. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `urfa.png` | 4:5 | `Hero food photo of two Urfa kebab skewers on lavash, juicy hand-minced lamb fresh off the charcoal grill, charred tomatoes, long green peppers, sumac onion and parsley. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `beyti.png` | 4:5 | `Hero food photo of Beyti kebab on a copper plate, lavash-wrapped minced lamb cut into thick slices, glossy tomato sauce, browned butter, thick yogurt, roasted pepper and tomato. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `patlican.png` | 4:5 | `Hero food photo of an eggplant kebab skewer on lavash, alternating charred eggplant rounds and juicy minced meat patties, charred tomatoes, green peppers, sumac onion and parsley. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `ciger.png` | 4:5 | `Hero food photo of thin lamb liver shish skewers on lavash, small charcoal-grilled liver cubes, sumac onion, parsley, charred green peppers and lemon wedges. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `kanat.png` | 4:5 | `Hero food photo of crispy charcoal-grilled chicken wings on a wooden board, red pepper marinade and charred edges, lemon wedges, sumac onion and parsley. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `pilav-doner.png` | 4:5 | `Hero food photo of doner over rice on a copper plate, thin crispy doner slices on buttery Turkish rice pilaf, roasted green pepper, charred tomato and sumac onion. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `ekmek-doner.png` | 4:5 | `Hero food photo of a doner sandwich in half a loaf of crusty Turkish bread on kraft paper, showing juicy doner meat, tomato, sumac onion and parsley inside. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `porsiyon-doner.png` | 4:5 | `Hero food photo of a doner portion on a copper plate, thin doner slices over cubed pide bread, roasted green peppers, charred tomatoes, sumac onion and parsley. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `lahmacun.png` | 4:5 | `Hero food photo of a thin crispy lahmacun on a wooden board, spiced minced meat topping, parsley, sumac onion and a lemon wedge. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `pide.png` | 4:5 | `Hero food photo of a boat-shaped Turkish pide cut into slices on a wooden board, spiced minced meat, tomato and green pepper, golden buttery crust. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `mercimek.png` | 4:5 | `Hero food photo of red lentil soup in a copper bowl, a swirl of red pepper butter and dried mint, lemon wedges and crusty bread beside it. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `ezme.png` | 4:5 | `Hero food photo of spicy Turkish ezme salad in a small clay bowl, finely chopped tomato, pepper, onion and parsley glossy with pomegranate molasses and olive oil. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `meze.png` | 4:5 | `Hero food photo of a Turkish meze board with small clay bowls of spicy ezme, haydari, smoky eggplant salad, cacik and sumac onion, warm lavash on the side. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `icli-kofte.png` | 4:5 | `Hero food photo of golden crispy icli kofte on a wooden board, one broken open showing the spiced meat and bulgur filling, lemon wedges and parsley. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `kunefe.png` | 4:5 | `Hero food photo of hot kunefe in a small copper pan, crispy golden kadayif, a long stretchy pull of melted cheese, glossy syrup and crushed pistachios. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `katmer.png` | 4:5 | `Hero food photo of Gaziantep katmer cut into squares on a copper tray, paper-thin flaky pastry filled with kaymak clotted cream and green pistachios. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `ayran.png` | 4:5 | `Hero food photo of frothy cold ayran in a hammered copper cup, thick foamy top, condensation droplets, fresh mint leaves beside it. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |
| `salgam.png` | 4:5 | `Hero food photo of a tall glass of deep purple-red salgam juice with ice, condensation on the glass, a pickled carrot slice and a hot pickled pepper beside it. Dark moody charcoal background, warm side light, steam, shallow depth of field, ultra realistic. No text.` |

---

## 4. Dosyaları siteye ekleme

```
koz/
├─ public/raw/      ← 1.mp4, 2.mp4, 3.mp4  (varsa m1.mp4, m2.mp4, m3.mp4)
└─ public/images/   ← durum.png, iskender.png, adana.png, tavuk.png, ocak.png
```

Sonra:
```
npm run video     # klipleri birleştirip public/video/story.mp4 oluşturur
npm run dev       # http://localhost:3000
```

Video eklenince site, kodla çizilen animasyon yerine otomatik olarak videoyu kullanır. Video yoksa ya da yüklenemezse kodlu animasyon yedek olarak kalır.
