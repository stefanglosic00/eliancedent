# ELIANCE DENT - Website

Website pentru clinica stomatologică ELIANCE DENT.

## Structura proiectului

```
eliancedent/
├── index.html              # Pagina principală
├── css/
│   ├── variables.css       # Variabile CSS (culori, tipografie, spațiere)
│   ├── styles.css          # Stiluri de bază, reset, tipografie
│   ├── components.css      # Stiluri pentru componente
│   └── responsive.css      # Media queries pentru responsive
├── js/
│   ├── main.js             # Funcționalități principale (header, meniu, formular)
│   └── animations.js       # Animații la scroll și carousel
├── assets/
│   ├── images/             # Imagini (de adăugat)
│   │   └── favicon.svg     # Favicon
│   └── icons/              # Iconițe SVG (de adăugat)
└── plans/
    ├── eliance-dent-architecture.md  # Planul de arhitectură
    └── CONTINUATION-GUIDE.md         # Ghid de continuare
```

## Design System

### Culori
- **Background primar:** `#F7F4EF` (off-white/ivory)
- **Background secundar:** `#F2F0EC` (gri deschis)
- **Text primar:** `#1C1C1C` (charcoal)
- **Accent:** `#0F3D3E` (petrol green)
- **Alb:** `#FFFFFF`

### Tipografie
- **Headings:** Playfair Display (serif)
- **Body:** Inter / Manrope (sans-serif)

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1023px
- Laptop: 1024px - 1279px
- Desktop: 1280px+

## Secțiuni implementate

1. ✅ Header (sticky, blur, navigare, CTA)
2. ✅ Hero (layout split, trust pills)
3. ✅ Trust Bar
4. ✅ Servicii (8 carduri)
5. ✅ De ce Eliance Dent (3 blocuri alternante)
6. ✅ Prima vizită
7. ✅ Echipa medicală (4 carduri)
8. ✅ Recenzii (carousel)
9. ✅ Galerie clinică
10. ✅ Prețuri orientative
11. ✅ Contact (formular, informații, hartă)
12. ✅ Footer
13. ✅ Mobile sticky bar

## Funcționalități JavaScript

- Header transparent → solid la scroll
- Meniu mobil cu animație
- Animații fade-in la scroll (IntersectionObserver)
- Carousel recenzii cu touch/swipe
- Validare formular de contact
- Smooth scroll pentru anchor links

## De completat

- [ ] Imagini reale pentru clinică, echipă, galerie
- [ ] Date de contact reale (adresă, program, telefon)
- [ ] Prețuri reale
- [ ] Numele medicilor
- [ ] Integrare Google Maps
- [ ] Pagini secundare (servicii detaliate, echipă completă)

## Cum să rulezi local

1. Deschide `index.html` într-un browser modern
2. Sau folosește un server local:

```bash
# Cu Python
python -m http.server 8000

# Cu Node.js (http-server)
npx http-server

# Cu VS Code Live Server extension
# Click dreapta pe index.html → "Open with Live Server"
```

## Tehnologii

- HTML5 semantic
- CSS3 (Custom Properties, Flexbox, Grid)
- JavaScript ES6+ (Vanilla)
- Google Fonts (Playfair Display, Inter)

## Licență

© ELIANCE DENT. Toate drepturile rezervate.