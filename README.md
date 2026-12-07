# 🌸 PetalWish

### Cards That Connect 💌

PetalWish is a beautiful and interactive **greeting card and invitation-making website** designed to help users create personalized cards for birthdays, weddings, baby showers, parties, and other special occasions.

The website provides a collection of professionally designed templates that users can explore, customize, save as favorites, and use to create memorable digital invitations and greeting cards.

---

## ✨ Features

* 🎨 **Design Studio** — Create and customize greeting cards and invitations.
* 💍 **Wedding Templates** — Wedding invitations, engagement cards, save-the-date cards, RSVP cards, and thank-you cards.
* 🎂 **Birthday Templates** — Birthday invitations, kids' birthdays, adult birthdays, milestone birthdays, and birthday cards.
* 👶 **Baby & Kids** — Baby shower, gender reveal, first birthday, baptism, and baby announcement templates.
* 🎉 **Party Templates** — Party invitations, graduation, anniversary, celebrations, and holiday parties.
* 🔍 **Template Search** — Search through available card templates.
* ❤️ **Favorites** — Save preferred templates for quick access.
* 👤 **User Profile** — Login/profile interface with options for My Designs, Favorites, and Invitations & RSVPs.
* 📱 **Responsive Design** — Designed to work across desktop and mobile screen sizes.
* 🖼️ **Template Gallery** — Browse different card designs and categories.
* 📤 **Upload Your Own** — Option to work with your own design/content.
* ✨ **Interactive Homepage** — Category sections, trending templates, animations, and interactive card previews.

---

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| **React 19** | Frontend UI built from reusable components and hooks |
| **Vite + Babel** | Dev server and build; `@vitejs/plugin-react` uses Babel to turn JSX into JavaScript |
| **React Router DOM 7** | Page routing in the browser (`/explore`, `/dashboard`, `/editor/...`) |
| **CSS3** | Styling, layouts, animations and responsive design (`client/src/styles`) |
| **Node.js + Express 5** | REST API, and serves the built React app |
| **MongoDB Atlas + Mongoose** | Database for users, templates, designs, favorites, payments, uploads |
| **JWT + bcrypt** | Login and protected routes |
| **Multer** | Image uploads (editor photos, avatars, thumbnails) |
| **Google Fonts** | Typography |

---

## 📁 Project Structure

```text
PetalWish/
├── client/                    React frontend (Vite)
│   ├── index.html             The single HTML page React renders into (#root)
│   ├── public/assets/         Images
│   ├── scripts/babel-demo.js  Shows Babel converting JSX → JavaScript (npm run babel:demo)
│   └── src/
│       ├── main.jsx           Entry point: <BrowserRouter> + <App />
│       ├── App.jsx            Context providers and all <Routes>
│       ├── api/client.js      fetch client for the Express API
│       ├── context/           Context API: Auth, Templates, Favorites, Designs, UI, Toast
│       ├── hooks/             Custom hooks: useCardEditor, useOpenEditor
│       ├── components/        layout, templates, canvas, editor, modals, home, common
│       ├── pages/             Home, Explore, Dashboard (+ nested pages), RSVP, Editor, 404
│       ├── data/              Built-in templates and menu data
│       ├── utils/             Formatting, storage, SVG shapes, PNG export
│       └── styles/            style.css (original design) + react.css
├── server/                    Express + MongoDB API (see server/README.md)
├── run_server.bat             One-click start on Windows
└── README.md
```

---

## 🚀 Getting Started

Make sure **Node.js** (version 20 or newer) is installed.

### Option A: one click (Windows)

```bash
run_server.bat
```

On first run it installs the server packages, builds the React app into `client/dist`, then starts the server and opens http://localhost:5000. If `server/.env` exists it uses the MongoDB Atlas database configured there; otherwise it uses a temporary in-memory database.

After changing frontend code, rebuild with `npm run build` in `client/` (or delete `client/dist` and run the batch file again).

### Option B: development mode (live reload)

```bash
# terminal 1: the API
cd server
npm install
cp .env.example .env   # add your MongoDB Atlas URI and a JWT secret
npm run dev            # or: npm run dev:memory (no database needed)

# terminal 2: the React app
cd client
npm install
npm run dev            # http://localhost:5173 (forwards /api to port 5000)
```

See [server/README.md](server/README.md) for the full API reference and the MongoDB Atlas setup.

Demo accounts for testing: `elena@example.com`, `julian@example.com` and `sarah@example.com`, all with the password `petalwish2026`. The demo buttons in the login window use them.

---

## 📚 React Syllabus Map

Where each topic appears in the code (all paths under `client/`):

| Topic | Where to look |
| --- | --- |
| **Intro to React & Babel** | `src/main.jsx` mounts `<App />` with `createRoot`. Every `.jsx` file is JSX that Babel compiles (`vite.config.js` → `@vitejs/plugin-react`). `npm run babel:demo` prints a JSX snippet before and after Babel. |
| **Advantages: components & reusability** | `TemplateCard`, `TemplateGrid` and `CardThumbnail` are used on Home, Explore and Favorites. `CanvasElement` draws card elements in thumbnails, the preview and the editor. `Modal` wraps every pop-up. `Icons.jsx` takes a `size` prop. |
| **Advantages: Virtual DOM & performance** | The editor re-renders the canvas from state on every drag move and React updates only the changed styles. `useMemo` in the contexts and `ExplorePage` avoids needless work. `key` props on every list. |
| **useState** | Everywhere: form fields (`AuthModal`, `ShareModal`, `MagicInviteModal`), open/closed state (`FaqItem`, `PaperCard`, menus), editor state (`hooks/useCardEditor.js`). |
| **useEffect** | Loading data when the user changes (`context/*Context.jsx`), saving RSVPs to localStorage (`pages/RsvpPage.jsx`), keyboard shortcuts with cleanup (`pages/EditorPage.jsx`), loading the card when the URL changes, `ScrollToTop`, `ResizeObserver` in `CardThumbnail`. |
| **Forms & SyntheticEvent** | Controlled forms with `value` + `onChange`: `AuthModal` (sign in/up), `InvitationModal` (one state object, one `handleChange` using `event.target.name`), `MagicInviteModal` (textarea + select), `ShareModal`, editor `PropertiesPanel`. `event.preventDefault()` on submit, `event.stopPropagation()` in `FavoriteButton` and the layers list, pointer events in `EditorCanvas`. |
| **Props & props drilling** | `ExplorePage` → `TemplateGrid` → `TemplateCard` → `FavoriteButton` passes `favorites` and `onToggleFavorite` down through each level (becoming `isFavorite`/`onToggle` at the button) (commented in the files). The editor passes the `editor` object to `EditorCanvas`, `EditorSubpanel` and `PropertiesPanel`. |
| **Context API & useContext** | `src/context/`: `AuthContext` (logged-in user), `TemplatesContext`, `FavoritesContext`, `DesignsContext`, `UIContext` (which pop-up is open), `ToastContext`. Providers are nested in `App.jsx`. Each file exports a hook such as `useAuth()` that calls `useContext`. |
| **React Router DOM** | `App.jsx`: `<Routes>`, a shared `Layout` with `<Outlet>`, nested dashboard routes (`/dashboard`, `/dashboard/favorites`), URL params (`/editor/:source/:id` → `useParams`), a `*` 404 route. `<Link>`/`<NavLink>` in the navbar and dashboard, `useNavigate` (with router `state` for Magic Invite), `useSearchParams` for Explore filters and search, `useLocation`, `useMatch`. |

---

## 🎯 How It Works

1. **Explore Templates**
   Browse available greeting cards and invitation designs.

2. **Choose a Category**
   Select from categories such as Wedding, Birthday, Baby & Kids, or Party.

3. **Search Templates**
   Use the search functionality to quickly find a suitable design.

4. **Preview a Template**
   View the design before selecting it.

5. **Customize Your Design**
   Open the Design Studio to personalize your card.

6. **Save Favorites**
   Save designs that you may want to use later.

7. **Create & Share**
   Create a personalized card for your special occasion.

---

## 🎨 Main Categories

### 💒 Wedding

* Wedding Invitations
* Save the Date
* Engagement
* Bridal Shower
* Bachelor/Bachelorette
* Wedding Announcements
* RSVP
* Thank You

### 🎂 Birthday

* Birthday Invitations
* Kids Birthday
* Adult Birthday
* Birthday Cards
* Milestone Birthdays

### 👶 Baby & Kids

* Baby Shower
* First Birthday
* Baptism
* Baby Announcement
* Kids

### 🎉 Party

* Party Invitations
* Graduation
* Anniversary
* Celebration
* Holiday Party

---

## 💡 Why PetalWish?

PetalWish makes creating invitations and greeting cards **simple, creative, and accessible**. Instead of designing a card from scratch, users can start with an existing template and personalize it according to their event.

The goal is to combine **beautiful designs with an easy-to-use interface** so users can focus on celebrating their special moments.

---


## 🔮 Future Enhancements

Possible future improvements include:

* 🔐 Real user authentication
* ☁️ Cloud storage for user designs
* 💾 Persistent saving of customized cards
* 📧 Email invitations
* 🔗 Shareable invitation links
* 📱 Progressive Web App (PWA) support
* 🖨️ High-quality card export
* 📄 PDF download
* 🎨 More customization options
* 🗄️ Backend/database integration
* 💳 Premium templates and payment integration

---

## 📄 License

This project is intended for educational and project-development purposes.

---

## 🌷 Project Vision

> **PetalWish — Turn your special moments into beautiful memories. 💌**

Made with ❤️ for celebrations, connections, and unforgettable moments.
