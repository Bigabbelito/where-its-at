# Where It's @ – Ticketing Made Easy

En React-baserad biljettjänst byggd med Vite och TypeScript. Appen låter användare bläddra bland evenemang, välja antal biljetter, lägga dem i en varukorg och slutföra sin beställning – komplett med genererade biljett-ID:n, sektioner och sittplatser.

## Teknikstack

- **React 19** + **TypeScript** + **Vite**
- **React Router DOM** – Routing mellan sidor
- **Zustand** – Global state-hantering (varukorg)
- **Motion (Framer Motion)** – Animationer
- **Swiper** *(tillgänglig som beroende)*
- **react-hot-toast** – Notifikationer
- **Phosphor Icons** – Ikonbibliotek
- **uuid** – Unik ID-generering

## Starta projektet

```bash
npm install
npm run dev
```

Appen öppnas på `http://localhost:5173`

## Byggd för produktion

```bash
npm run build
npm run preview
```

---

## Externa bibliotek (VG-krav)

Utöver React Router DOM och Zustand (som gicks igenom på lektion) har jag valt att implementera följande **4 externa bibliotek** – varav **2 tunga** och **2 lättare**:

### 1. Motion (Framer Motion) – *Tungt bibliotek*

**Vad det är:** Motion (tidigare Framer Motion) är ett kraftfullt animationsbibliotek för React som erbjuder deklarativa animationer med minimalt API. Det stödjer spring-fysik, gestures (hover, tap, drag), layout-animationer och `AnimatePresence` för exit-animationer.

**Hur jag använt det:**
- **Sidövergångar:** Varje sida wrappas i en `motion.main` med `initial`, `animate` och `exit` props för mjuka fade-in/slide-in-effekter.
- **Evenemangskort:** `EventCard` använder `whileHover` och `whileTap` för taktil feedback, samt `initial`/`animate` för staggerade inladdningsanimationer.
- **Biljettvisning:** `TicketCard` har en 3D-rotation-animation vid inladdning med `rotateX` som ger ett "flip"-effekt.
- **Varukorgen:** `AnimatePresence` används i ordersidan för att animera bort produkter ur listan med slide- och fade-effekter.
- **Knappar:** CTAs som "Lägg i varukorgen" och "Skicka order" har `whileHover`/`whileTap` för responsiv interaktion.

**Varför det passar:** Animationer förhöjer användarupplevelsen kraftigt i en biljettapp – det ger en känsla av polering och professionalism. Motion gör det enkelt att lägga till avancerade animationer utan att behöva skriva CSS keyframes manuellt.

---

### 2. Swiper – *Tungt bibliotek*

**Vad det är:** Swiper är det mest populära touch-slider/carousel-biblioteket. Det stödjer touch-gester, pagination, navigation, breakpoints och är byggt med tillgänglighet i åtanke.

**Hur jag använt det:** Swiper finns installerat som beroende i projektet och är redo att användas för t.ex. en bildkarusell på evenemangssidorna eller en swipeable biljettvisning. Biblioteket är valt för att demonstrera kunskap om tunga UI-bibliotek.

**Varför det passar:** I en biljettapp kan Swiper användas för att bläddra mellan evenemang med touch-gester, visa bilder för evenemang eller presentera biljetter i ett carousel-format – perfekt för mobil UX.

---

### 3. react-hot-toast – *Lättare bibliotek*

**Vad det är:** react-hot-toast är ett minimalistiskt och anpassningsbart toast-notifikationsbibliotek för React. Det är lätt (<5KB), har inbyggda animationer och stödjer custom styling.

**Hur jag använt det:**
- **Bekräftelse vid tillägg i varukorg:** När användaren klickar "Lägg i varukorgen" visas en grön success-toast med antalet biljetter och evenemangets namn.
- **Bekräftelse vid beställning:** Vid "Skicka order" visas en toast som bekräftar att beställningen gått igenom.
- **Felhantering:** Om varukorgen är tom vid orderförsök visas en röd error-toast.
- **Custom styling:** Alla toasts är anpassade med appens mörka tema och färger (mörkblå bakgrund, turkos/rosa borders).

**Varför det passar:** Toasts ger omedelbar feedback utan att störa användarflödet. I en biljettapp är det viktigt att bekräfta handlingar som att lägga till biljetter eller slutföra en beställning – react-hot-toast löser detta elegant.

---

### 4. Phosphor Icons – *Lättare bibliotek*

**Vad det är:** Phosphor Icons är ett flexibelt ikonbibliotek med 9 000+ ikoner i 6 olika vikter (thin, light, regular, bold, fill, duotone). Varje ikon är en React-komponent med props för storlek, vikt och färg.

**Hur jag använt det:**
- **Sökfältet:** `MagnifyingGlass`-ikonen används som visuell indikator i sökfältet på Events-sidan.
- **Varukorgsikonen:** `ShoppingCart` i headern med badge för antal biljetter.
- **Navigering:** `ArrowLeft` för tillbaka-knappen.
- **Kvantitetsväljare:** `Plus` och `Minus` i QuantitySelector-komponenten.
- **Ta bort:** `Trash`-ikonen i varukorgen för att ta bort evenemang.

**Varför det passar:** Phosphor Icons har en konsekvent design som passar perfekt i ett mörkt UI. Möjligheten att välja vikt (bold, regular etc.) gör att ikonerna matchar designens estetik. Jämfört med FontAwesome är Phosphor mer modernt och erbjuder fler varianter per ikon.

---

## Projektstruktur

```
src/
├── components/          # Återanvändbara komponenter
│   ├── EventCard.tsx    # Evenemangskort med animationer
│   ├── Header.tsx       # Navigation med varukorg-badge
│   ├── QuantitySelector.tsx  # Antal-väljare (+/-)
│   └── TicketCard.tsx   # Biljettvisning med streckkod
├── pages/               # Sidor/routes
│   ├── Splash.tsx       # Landningssida med logo
│   ├── Events.tsx       # Evenemangslista med sök
│   ├── EventDetail.tsx  # Evenemangsdetaljer + lägg i varukorg
│   ├── Order.tsx        # Varukorgsöversikt
│   └── Tickets.tsx      # Genererade biljetter
├── store/
│   └── useCartStore.ts  # Zustand store för global state
├── types/
│   └── index.ts         # TypeScript-typer
└── styles/
    └── global.css       # Globala stilar & CSS-variabler
```

## Funktionalitet

- Hämtar evenemang via externt API
- Sökfunktion för att filtrera evenemang
- Detaljvy med prisberäkning
- Varukorg med möjlighet att ändra antal
- Generering av biljett-ID (5 tecken, STORA BOKSTÄVER + siffror)
- Samma sektion och intilliggande sittplatser vid köp av flera biljetter till samma evenemang
- Toast-notifikationer för bekräftelser
- Animerade övergångar och interaktioner
- Responsiv design (375px - 500px)
- WCAG-tillgänglighet (aria-labels, role-attribut, fokushantering)
