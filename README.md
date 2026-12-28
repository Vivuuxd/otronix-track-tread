# Otronix Track Tread

Build a multi-page website for "Otronix International LLC" (brand: Otronix), the US arm of Movil Rubtech India LLP. It supplies rubber track pads and anti-vibration products for heavy machinery to US customers.



## Business details

- Tagline: Reliability. Innovation. Specialization.

- Positioning: "We are close to our customers." A new manufacturing approach focused on value, meaning customer satisfaction through quality and service.

- Industries served (show as an icon grid): Road & Construction, Earth Moving, Generator Set, Plastic, Pump, Hydraulic, Machine Tools, Pharmaceutical, Material Handling Equipment.

- Products:

  1. Rubber Track Pad: for asphalt/concrete pavers and excavators.

  2. Compector Pad: anti-vibration pads for heavy machines.

  3. Paver Tyres: for pavers, trolleys and milling machines.

  4. Crusher Mounts: for cone crushers, jaw crushers, vibrating screens, stone crushers, etc.

- Contact:

  - USA office: 5900 Balcones Drive STE 100, Austin, TX 78731

  - Email: [confirm the Otronix email]

  - Parent company: Movil Rubtech India LLP, Ahmedabad, Gujarat, India. Inquiries phone +91 9824939599, info@movilrubtechindiallp.com

  - Factory: Plot no. 2-3, Aaditya Industrial Estate Phase-4, Vatva GIDC, Ahmedabad 382445

- Add a "Coming soon to USA" badge in the hero and a "Manufactured by Movil Rubtech India LLP" note in the About page and footer.

- Logo: a text wordmark "Otronix" in bold, with a blue (#1f5bff) accent on the "O".



## Tech

React + TypeScript + Tailwind CSS + shadcn/ui, framer-motion, lucide-react, react-router. Use the shadcn structure with components in /components/ui.



## Pages (separate routes, each with its own full content)

1. Home (/): hero with tagline, 4 featured products, industries grid, why Otronix, CTA "Request a quote"

2. About Us (/about): story, the Otronix and Movil Rubtech relationship, values (Reliability, Innovation, Specialization), factory info

3. Products (/products): 4 product cards with image, application, key features and a "Request quote" button

4. Contact (/contact): inquiry form (name, company, email, phone, product interest, message), USA and India details, map placeholder

Add a simple footer on every page with "© Otronix International LLC".



## Theme (shadcn/ui dark theme)

- Background #05070d, Card #0a0e18, Secondary #141a28, Muted #121827, Border #1d2535

- Primary #1f5bff (white text on it), Accent #2257d6, Destructive #c52b2b

- Text #f5f7fb, muted text #9aa6bd

- Radius 0.75rem; clean modern sans-serif; bold headings, lighter subtitle, small body copy

- Buttons: Primary, Secondary, Outline, Ghost, Destructive. Badges in the same variants.

- Always dark mode. Define these as CSS variables in globals.css, mapped to the shadcn tokens.



## Hero background

Use this on the Home hero (and a softer version on other page headers):

background: radial-gradient(125% 125% at 50% 10%, #000 40%, #1f5bff 100%)

Implement as a Hero component in /components/ui/tailwind-css-background-snippet.tsx that accepts children, with the gradient absolutely positioned behind the content (-z-10).



## Navigation: macOS-style floating dock

Fixed at bottom center on every page, translucent dark background with backdrop blur and a #1d2535 border. Four round icon buttons with blue (#1f5bff) lucide icons: Home (Home), About Us (Info), Products (Package), Contact (Mail). Each links to its route, and the active page's icon gets a subtle blue glow.

Behavior: icons magnify as the mouse approaches (spring animation). Hovering or focusing an icon shows a tooltip label above it with the page name (e.g. "Home"). On touch devices, show the label on tap.

Use this exact component, saved as /components/ui/dock.tsx:



[PASTE YOUR dock.tsx CODE HERE]



Build the dock from it like this (use react-router Links instead of plain href):

<DockItem className="aspect-square rounded-full bg-[#141a28]"><DockLabel>{title}</DockLabel><DockIcon>{icon}</DockIcon></DockItem>

Add bottom padding to page content so the dock never covers it.



## Quality

Fully responsive (mobile first), smooth page and scroll animations, accessible (aria labels, focus states), use Unsplash stock images of heavy machinery, road paving, excavators and industrial rubber, and use lucide icons for the industries. Set the page title to "Otronix | Rubber Track Pads & Anti-Vibration Solutions".

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/69cebff8-6233-4068-a201-792dd469840b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
