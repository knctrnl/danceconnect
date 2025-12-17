# DanceConnect 💃🕺

A comprehensive ballroom dance platform with AI-powered song matching, partner connections, and lesson management.

## 🎯 Overview

DanceConnect helps ballroom dancers find the perfect songs for their dance styles using AI-powered tempo and rhythm analysis. The platform also connects dancers with partners and provides tools for instructors and studios to manage lessons.

## ✨ Features

### Phase 1 (Current)
- **AI-Powered Song Search**: Select a dance style and get song recommendations based on tempo analysis
- **MusicBrainz Integration**: Real song data from the MusicBrainz database
- **User Authentication**: Sign up, login, and personalized dashboard
- **10 Dance Styles Supported**:
  - Waltz (84-90 BPM)
  - Foxtrot (112-120 BPM)
  - Tango (120-132 BPM)
  - Quickstep (192-208 BPM)
  - Viennese Waltz (168-180 BPM)
  - Samba (96-104 BPM)
  - Cha Cha Cha (112-128 BPM)
  - Rumba (96-104 BPM)
  - Paso Doble (112-120 BPM)
  - Jive (152-176 BPM)

### Future Phases
- **Partner Matching**: Find dance partners locally or when traveling
- **Lesson Management**: For instructors and studios
- **Calendar Integration**: Schedule and manage lessons
- **Venue Management**: Multi-venue support for instructors

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Music Data**: MusicBrainz API + AcousticBrainz
- **Deployment**: Vercel

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/danceconnect.git
   cd danceconnect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file** (optional)
   ```bash
   cp .env.example .env.local
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
danceconnect/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Home page
│   │   ├── layout.tsx         # Root layout
│   │   ├── globals.css        # Global styles
│   │   ├── search/
│   │   │   └── page.tsx       # Song search page
│   │   ├── login/
│   │   │   └── page.tsx       # Authentication page
│   │   └── dashboard/
│   │       └── page.tsx       # User dashboard
│   └── lib/
│       └── musicbrainz.ts     # Music API integration
├── public/                     # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🔄 Development Workflow

We follow a Git branching strategy:

- `main` - Production-ready code
- `develop` - Integration branch
- `feature/*` - New features
- `bugfix/*` - Bug fixes

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎨 UI Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with features overview |
| `/search` | AI-powered song search by dance style |
| `/login` | User authentication (sign up/sign in) |
| `/dashboard` | Personalized user dashboard |

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting a PR.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [MusicBrainz](https://musicbrainz.org/) for music metadata
- [AcousticBrainz](https://acousticbrainz.org/) for audio analysis data
- [Next.js](https://nextjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for styling

---

Made with ❤️ for the ballroom dance community
