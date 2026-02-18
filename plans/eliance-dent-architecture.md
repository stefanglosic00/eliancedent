# ELIANCE DENT - Website Architecture Plan

## Project Overview

**Project Name:** ELIANCE DENT Dental Clinic Website  
**Language:** Romanian (RO)  
**Design Style:** Luxury Minimal / Editorial  
**Target:** Premium dental clinic website with conversion optimization

---

## Design System

### Color Palette

| Role | Color | Hex Code | Usage |
|------|-------|----------|-------|
| Background Primary | Off-white/Ivory | `#F7F4EF` | Main background |
| Background Secondary | Light Gray | `#F2F0EC` | Section backgrounds |
| Text Primary | Charcoal | `#1C1C1C` | All text content |
| Accent | Dark Green/Petrol | `#0F3D3E` | Buttons, links, icons, underlines |
| White | Pure White | `#FFFFFF` | Cards, form backgrounds |
| Border | Light Border | `#E8E5E0` | Subtle separators |

### Typography

| Element | Font Family | Weight | Size (Desktop) | Size (Mobile) |
|---------|-------------|--------|----------------|---------------|
| H1 | Playfair Display | 500 | 48-56px | 32-40px |
| H2 | Playfair Display | 500 | 36-40px | 28-32px |
| H3 | Playfair Display | 500 | 24-28px | 20-24px |
| Body | Inter / Manrope | 400 | 16-18px | 16px |
| Button | Inter / Manrope | 500 | 14-16px | 14-16px |
| Small | Inter / Manrope | 400 | 13-14px | 13-14px |

**Line Height:** Generous (1.6-1.8 for body text)

### Spacing System

- Base unit: 8px
- Section padding: 80-120px desktop, 60-80px mobile
- Component gaps: 24-48px
- Card padding: 24-32px
- Card border-radius: 16-24px

### Shadows

```css
--shadow-subtle: 0 2px 8px rgba(28, 28, 28, 0.04);
--shadow-card: 0 4px 20px rgba(28, 28, 28, 0.06);
--shadow-hover: 0 8px 30px rgba(28, 28, 28, 0.08);
```

### Animations

- **Fade-in + translate:** 8-12px upward movement
- **Hover lift:** 2-4px upward movement
- **Duration:** 300-500ms
- **Easing:** ease-out or cubic-bezier

---

## Project Structure

```
eliancedent/
|-- index.html              # Homepage
|-- css/
|   |-- styles.css          # Main stylesheet
|   |-- variables.css       # CSS custom properties
|   |-- components.css      # Reusable components
|   |-- responsive.css      # Media queries
|-- js/
|   |-- main.js             # Main JavaScript
|   |-- animations.js       # Scroll animations
|   |-- carousel.js         # Reviews carousel
|-- assets/
|   |-- images/
|   |   |-- placeholders/   # Placeholder images
|   |-- icons/
|   |-- fonts/
|-- pages/
|   |-- servicii.html       # Services page (future)
|   |-- echipa.html         # Team page (future)
|   |-- preturi.html        # Prices page (future)
|   |-- contact.html        # Contact page (future)
```

---

## Component Architecture

### 1. Header Component

```
+------------------------------------------------------------------+
|  Logo        Servicii  Echipa  Pre\u021Buri  Recenzii  Contact    [\u260E] [\u2709] [Programeaz\u0103-te] |
+------------------------------------------------------------------+
```

**Features:**
- Sticky position with backdrop blur
- Transparent on hero, solid on scroll
- Mobile hamburger menu
- Primary CTA: "Programeaz\u0103-te" button
- Secondary: Phone and WhatsApp icons

**Mobile Behavior:**
- Hamburger menu slides in from right
- Logo remains visible
- CTA button visible in header

### 2. Hero Section

**Desktop Layout:** 50/50 split (text left, image right)  
**Mobile Layout:** Image top, text below

```
+-----------------------------------+---------------------------+
|                                   |                           |
|  Stomatologie modern\u0103,          |     [Clinic/Team          |
|  cu plan clar de tratament.       |      Photo]               |
|                                   |                           |
|  Consulta\u021Bii atente,            |                           |
|  recomand\u0103ri transparente       |                           |
|                                   |                           |
|  [Programeaz\u0103-te] [Vezi servicii]|                           |
|                                   |                           |
|  \u2713 Plan de tratament pe \u00EEn\u021Beles   |                           |
|  \u2713 Tehnologie modern\u0103         |                           |
|  \u2713 Aten\u021Bie la confort           |                           |
+-----------------------------------+---------------------------+
```

### 3. Trust Bar

```
+------------------------------------------------------------------+
|  Pe scurt                                                        |
|  [\u2713] Echip\u0103 multidisciplinar\u0103  [\u2713] Diagnostic rapid  [\u2713] Protocoale de igien\u0103  |
|  [\u2713] Op\u021Biuni explicate clar    [\u2713] Program\u0103ri rapide                          |
+------------------------------------------------------------------+
```

### 4. Services Grid

**Layout:** 2 columns mobile, 4 columns desktop (8 cards total)

```
+---------------------------+---------------------------+
| Implantologie             | Ortodon\u021Bie               |
| Solu\u021Bii fixe...         | Aliniere corect\u0103...      |
| [Detalii]                 | [Detalii]                 |
+---------------------------+---------------------------+
| Endodon\u021Bie               | Estetic\u0103 dentar\u0103        |
| Tratamente de canal...    | Rezultate naturale...     |
| [Detalii]                 | [Detalii]                 |
+---------------------------+---------------------------+
| Igienizare & Profilaxie   | Protetic\u0103 dentar\u0103        |
| Cur\u0103\u021Bare profesional\u0103...  | Coroane, pun\u021Bi...         |
| [Detalii]                 | [Detalii]                 |
+---------------------------+---------------------------+
| Chirurgie dentar\u0103         | Pedodon\u021Bie               |
| Interven\u021Bii \u00EEn siguran\u021B\u0103...| \u00CEngrijire bl\u00E2nd\u0103...     |
| [Detalii]                 | [Detalii]                 |
+---------------------------+---------------------------+
```

### 5. Why Eliance Dent Section

**Layout:** 3 alternating blocks (image-text / text-image)

```
Block 1:
+---------------------------+---------------------------+
| [Photo]                   | \u00CE\u021Bi explic\u0103m clar op\u021Biunile|
|                           | Text...                   |
|                           | \u2022 Plan pe pa\u0219i          |
|                           | \u2022 Recomand\u0103ri transparente|
|                           | \u2022 Alegi informat        |
+---------------------------+---------------------------+

Block 2:
+---------------------------+---------------------------+
| Confort, pe tot parcursul | [Photo]                   |
| Text...                   |                           |
| \u2022 Explic\u0103m ce urmeaz\u0103    |                           |
| \u2022 Control al disconfortului|                         |
| \u2022 R\u0103bdare \u0219i grij\u0103      |                           |
+---------------------------+---------------------------+

Block 3:
+---------------------------+---------------------------+
| [Photo]                   | Tehnologie care ajut\u0103...  |
|                           | Text...                   |
|                           | \u2022 Precizie \u00EEn lucru     |
|                           | \u2022 Planificare mai bun\u0103 |
|                           | \u2022 Rezultate naturale    |
+---------------------------+---------------------------+

[Programeaz\u0103 o consulta\u021Bie]
```

### 6. First Visit Section

```
+------------------------------------------------------------------+
|  Prima vizit\u0103: simplu, f\u0103r\u0103 stres                               |
|                                                                   |
|  1. Ne spui ce te deranjeaz\u0103 \u0219i ce \u00EE\u021Bi dore\u0219ti s\u0103 ob\u021Bii          |
|  2. Evalu\u0103m \u0219i, dac\u0103 e cazul, recomand\u0103m investiga\u021Bii          |
|  3. Prime\u0219ti un plan clar: pa\u0219i, op\u021Biuni \u0219i estimare             |
|                                                                   |
|  Durat\u0103 orientativ\u0103: 30-45 min                                |
|  Dac\u0103 ai radiografii recente, le po\u021Bi aduce.                  |
|                                                                   |
|  [Programeaz\u0103-te]                                               |
+------------------------------------------------------------------+
```

### 7. Medical Team Section

**Layout:** 4 cards in grid

```
+---------------------------+---------------------------+
| [Doctor Photo]            | [Doctor Photo]            |
| Dr. [Nume]                | Dr. [Nume]                |
| Implantologie             | Ortodon\u021Bie               |
+---------------------------+---------------------------+
| [Doctor Photo]            | [Doctor Photo]            |
| Dr. [Nume]                | Dr. [Nume]                |
| Endodon\u021Bie               | Estetic\u0103 dentar\u0103        |
+---------------------------+---------------------------+

[Vezi echipa complet\u0103]
```

### 8. Reviews Carousel

```
+------------------------------------------------------------------+
|  Ce spun pacien\u021Bii                                               |
|                                                                   |
|  [\u2190]  "Mi s-a explicat totul clar, f\u0103r\u0103 presiune..."  [\u2192]        |
|                                                                   |
|  \u25CF \u25CB \u25CB \u25CB \u25CB \u25CB                                            |
|                                                                   |
|  [Vezi toate recenziile]                                          |
+------------------------------------------------------------------+
```

### 9. Clinic Gallery

```
+-----------------------------------+---------------------------+
|                                   | [Small]  [Small]          |
|        [Main Photo]               |                           |
|                                   | [Small]  [Small]          |
+-----------------------------------+---------------------------+

[Vezi clinica & tehnologia]
```

### 10. Prices Teaser

```
+------------------------------------------------------------------+
|  Pre\u021Buri orientative                                            |
|  \u00CE\u021Bi oferim estimare dup\u0103 consulta\u021Bie, \u00EEn func\u021Bie de caz \u0219i op\u021Biuni.    |
|                                                                   |
|  +-------------------+-------------------+                       |
|  | Igienizare        | Albire            |                       |
|  | de la ___         | de la ___         |                       |
|  +-------------------+-------------------+                       |
|  | Aparat dentar     | Implant           |                       |
|  | de la ___         | de la ___         |                       |
|  +-------------------+-------------------+                       |
|                                                                   |
|  [Vezi lista de pre\u021Buri]                                         |
+------------------------------------------------------------------+
```

### 11. Contact Section

```
+-----------------------------------+---------------------------+
|  Contact                          | [Map Embed]               |
|                                   |                           |
|  Adres\u0103: [completeaz\u0103]          |                           |
|  Program: [completeaz\u0103]          |                           |
|  Telefon: [completeaz\u0103]          |                           |
|  Email: [completeaz\u0103]            |                           |
|                                   |                           |
|  [Programeaz\u0103-te] [Sun\u0103] [WhatsApp]|                           |
|                                   |                           |
|  Formular:                        |                           |
|  Nume: [__________]               |                           |
|  Telefon: [__________]            |                           |
|  Mesaj: [__________]              |                           |
|  [Trimite]                        |                           |
+-----------------------------------+---------------------------+
```

### 12. Footer

```
+------------------------------------------------------------------+
|  Eliance Dent                                                    |
|                                                                   |
|  Servicii | Echipa | Pre\u021Buri | Recenzii | Contact                       |
|                                                                   |
|  Politic\u0103 GDPR | Cookies | Termeni                                  |
|                                                                   |
|  \u00A9 Eliance Dent. Toate drepturile rezervate.                        |
+------------------------------------------------------------------+
```

### 13. Mobile Sticky Bar (Bottom)

**Visible on mobile only:**

```
+------------------------------------------------------------------+
|  [\u260E] Sun\u0103  |  [\u2709] WhatsApp  |  [Programeaz\u0103-te]                    |
+------------------------------------------------------------------+
```

---

## Responsive Breakpoints

| Breakpoint | Width | Description |
|------------|-------|-------------|
| Mobile S | 320px | Small phones |
| Mobile M | 375px | Standard phones |
| Mobile L | 425px | Large phones |
| Tablet | 768px | Tablets |
| Laptop | 1024px | Small laptops |
| Desktop | 1280px | Standard desktop |
| Desktop L | 1440px | Large desktop |
| Desktop XL | 1920px | Extra large |

---

## Technical Implementation

### CSS Architecture

1. **variables.css** - CSS custom properties for colors, typography, spacing
2. **styles.css** - Base styles, reset, typography
3. **components.css** - Reusable component styles
4. **responsive.css** - Media queries for all breakpoints

### JavaScript Features

1. **Header scroll behavior** - Transparent to solid on scroll
2. **Mobile menu toggle** - Hamburger menu functionality
3. **Scroll animations** - Fade-in elements on scroll (IntersectionObserver)
4. **Reviews carousel** - Touch-enabled carousel
5. **Form validation** - Client-side validation for contact form

### Performance Optimizations

- Lazy loading for images
- Optimized fonts (subset for Romanian characters)
- Minimal JavaScript
- CSS animations over JS animations
- Responsive images with srcset

### SEO Considerations

- Semantic HTML5 structure
- Meta descriptions in Romanian
- Open Graph tags
- Structured data (LocalBusiness schema)
- Romanian language attribute

---

## Content Summary

### All Text Content (Romanian)

**Hero:**
- H1: "Stomatologie modern\u0103, cu plan clar de tratament."
- Subtitle: "Consulta\u021Bii atente, recomand\u0103ri transparente \u0219i solu\u021Bii g\u00E2ndite pentru confortul t\u0103u."
- Trust pills: "Plan de tratament pe \u00EEn\u021Beles", "Tehnologie modern\u0103", "Aten\u021Bie la confort"

**Trust Bar:**
- "Echip\u0103 multidisciplinar\u0103", "Diagnostic rapid, c\u00E2nd e nevoie", "Protocoale de igien\u0103 \u0219i sterilizare", "Op\u021Biuni de tratament explicate clar", "Program\u0103ri rapide (telefon / online)"

**Services:**
- 8 services with descriptions (Implantologie, Ortodon\u021Bie, Endodon\u021Bie, Estetic\u0103 dentar\u0103, Igienizare & Profilaxie, Protetic\u0103 dentar\u0103, Chirurgie dentar\u0103, Pedodon\u021Bie)

**Why Eliance Dent:**
- 3 blocks with titles, descriptions, and bullet points

**First Visit:**
- 3 numbered steps + duration info

**Team:**
- 4 doctor placeholders with specializations

**Reviews:**
- 6 review quotes

**Prices:**
- 4 price categories with "de la ___" placeholders

**Contact:**
- Form with Name, Phone, Message fields

---

## Implementation Phases

### Phase 1: Foundation
- Project setup and file structure
- CSS variables and base styles
- Typography implementation

### Phase 2: Core Components
- Header with navigation
- Hero section
- Trust bar
- Services grid

### Phase 3: Content Sections
- Why Eliance Dent blocks
- First visit section
- Team section
- Reviews carousel

### Phase 4: Supporting Sections
- Clinic gallery
- Prices teaser
- Contact section with form
- Footer

### Phase 5: Polish
- Mobile sticky bar
- Animations and transitions
- Responsive testing
- Performance optimization

---

## File Checklist

### HTML Files
- [ ] `index.html` - Main homepage

### CSS Files
- [ ] `css/variables.css` - CSS custom properties
- [ ] `css/styles.css` - Base styles
- [ ] `css/components.css` - Component styles
- [ ] `css/responsive.css` - Media queries

### JavaScript Files
- [ ] `js/main.js` - Main functionality
- [ ] `js/animations.js` - Scroll animations

### Assets
- [ ] Placeholder images for clinic/team
- [ ] Icon set (SVG)
- [ ] Font files or CDN links

---

## Next Steps

1. **Approve this plan** - Review and confirm the architecture
2. **Switch to Code mode** - Begin implementation
3. **Create base files** - Set up project structure
4. **Implement components** - Build each section progressively
5. **Test and refine** - Ensure responsive design works correctly