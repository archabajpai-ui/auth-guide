# Auth Guide
### OAuth setup, without the guesswork.

**Live experience:** https://auth-guidee.vercel.app/  
**Source code:** https://github.com/archabajpai-ui/auth-guide

## Overview

Auth Guide helps independent developers understand and complete OAuth setup for third-party applications.

Instead of searching through lengthy documentation and figuring out configuration requirements themselves, developers can follow structured, application-specific setup guides or generate a guide for an application that is not yet listed.

## Features

- **Application directory:** Browse and search OAuth setup guides.
- **Application-specific instructions:** Follow structured setup steps, prerequisites, permissions and troubleshooting guidance.
- **Use-case-based guidance:** Select a use case to see relevant permissions and scopes.
- **Interactive checklist:** Track progress through the OAuth setup process.
- **AI-powered guide generation:** Request a setup guide for an application that is not currently in the directory.
- **Documentation references:** Access official documentation links for further verification.

## Supported Applications

The current directory includes five applications:

| Application | Category |
|---|---|
| Gmail | Communication |
| Slack | Communication |
| GitHub | Developer tools |
| Notion | Productivity |
| Jira | Developer tools |

The directory is designed to be expandable as additional application guides are researched and added.

## Key Product Decisions

### 1. Prioritising depth over breadth

Rather than creating 100 shallow or generic guides, I chose to build five application-specific guides with structured instructions and relevant permissions. This prioritises usefulness and accuracy over directory size.

### 2. Use-case-based personalisation

OAuth requirements can vary depending on what a developer wants to build. Users can select their intended use case to receive more relevant permission and scope recommendations.

### 3. AI-assisted guide generation

For applications outside the existing directory, users can request a new guide. The generation flow uses AI and web research to produce structured setup instructions.

### 4. Trust and transparency

AI-generated instructions are labelled as unverified. Official documentation links are provided so developers can validate permissions and implementation details before using them.

### 5. Guided setup experience

The checklist and contextual troubleshooting help developers follow the setup process and identify common configuration issues.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Google Gemini API
- Google Search grounding for AI-assisted research
- Vercel for deployment

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- Google Gemini API key (required for AI guide generation)

### Installation

Clone the repository:

```bash
git clone https://github.com/archabajpai-ui/auth-guide.git
cd auth-guide
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your Gemini API key.

**Important:** Keep your API key private. Never commit `.env.local` or expose the key in client-side code.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

## Project Structure

```text
auth-guide/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate/
│   │   │       └── route.ts
│   │   ├── apps/
│   │   │   └── [slug]/
│   │   ├── generate/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── data/
│       └── guides/
│           ├── gmail.ts
│           ├── slack.ts
│           ├── github.ts
│           ├── notion.ts
│           └── jira.ts
├── .gitignore
├── package.json
└── README.md
```

## Limitations

- The directory currently contains five application guides, not the full set of 100 applications.
- AI-generated guides are not independently verified. Developers should validate instructions, permissions and scopes against official documentation.
- AI guide generation depends on Gemini API availability, quotas and configured API credentials.
- Checklist progress is maintained in the current browser session and is not persisted across refreshes.
- OAuth provider requirements can change, so documentation links and guide instructions may require periodic review.

## Future Improvements

- Expand the application directory with more deeply researched guides.
- Improve validation and freshness checks for generated instructions.
- Add persistent checklist progress.
- Expand troubleshooting coverage based on real developer feedback.

---

Built as a developer-focused project to make OAuth configuration easier to understand and follow.
