# Auth Guide

**OAuth setup, without the guesswork.**

Auth Guide helps independent developers understand and configure OAuth integrations through structured setup guides, use-case-based permissions, interactive checklists, and troubleshooting resources.

## Overview

Setting up OAuth for a third-party application can be confusing. Developers often need to navigate multiple documentation pages to understand authentication flows, configure redirect URLs, select permissions, and troubleshoot errors.

Auth Guide brings these steps together in one place.

## Features

- **Application directory:** Browse supported application integrations.
- **Search and category filters:** Find applications by name or category.
- **Step-by-step setup guides:** Follow structured OAuth configuration instructions.
- **Use-case-based permissions:** Explore recommended permissions based on the intended integration.
- **Interactive setup checklist:** Track completed configuration steps.
- **Troubleshooting:** Find solutions to common OAuth errors.
- **Official documentation:** Access relevant provider documentation.
- **AI guide generation:** Request a guide for an application that is not currently listed.

## Supported Applications

The current application directory includes:

| Application | Category |
|---|---|
| Gmail | Communication |
| Slack | Communication |
| GitHub | Developer tools |
| Notion | Productivity |
| Jira | Developer tools |

## Technology Stack

- **Framework:** Next.js
- **Language:** TypeScript
- **Frontend:** React
- **Styling:** Tailwind CSS
- **AI integration:** Google Gemini API
- **Development environment:** Node.js and npm

## Getting Started

### Prerequisites

- Node.js
- npm
- Google Gemini API key (required for AI guide generation)

### Installation

Clone the repository:

```bash
git clone https://github.com/archabajpai-ui/auth-guide.git
```

Navigate to the project directory:

```bash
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

Replace the placeholder with your own Gemini API key.

**Important:** Never commit `.env.local` or expose API keys in the repository.

### Run Locally

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:3000

### Production Build

To create a production build:

```bash
npm run build
```

## Project Structure

    auth-guide/
    ├── src/
    │   ├── app/
    │   │   ├── api/
    │   │   │   └── generate/
    │   │   │       └── route.ts
    │   │   ├── apps/
    │   │   │   └── [slug]/
    │   │   │       └── page.tsx
    │   │   ├── generate/
    │   │   │   └── page.tsx
    │   │   ├── layout.tsx
    │   │   ├── page.tsx
    │   │   └── globals.css
    │   └── data/
    │       └── guides/
    │           ├── gmail.ts
    │           ├── slack.ts
    │           ├── github.ts
    │           ├── notion.ts
    │           └── jira.ts
    ├── public/
    ├── package.json
    └── README.md

## AI-Powered Guide Generation

Auth Guide integrates the Google Gemini API to investigate applications and generate structured OAuth setup guides.

The intended generation workflow includes:

1. Accepting an application name and developer use case.
2. Investigating the application's official documentation.
3. Validating whether the application can be identified.
4. Generating a structured setup guide.
5. Presenting configuration steps, permissions, troubleshooting information, and sources.

AI generation depends on Gemini API availability and usage quotas. Generated instructions should be checked against official provider documentation before implementation.

## Project Status

The current version includes five application guides, an application directory, interactive setup checklists, use-case-based permission recommendations, troubleshooting resources, and an AI-powered guide generation workflow.

This project is a work in progress. OAuth setup instructions and permission recommendations should be independently verified against current official documentation before being treated as production-ready.

## Future Improvements

- Expand the application directory.
- Improve source verification and guide freshness tracking.
- Add persistent checklist progress.
- Improve AI generation reliability and error handling.
- Expand provider-specific troubleshooting coverage.

---

Built as a developer-focused project to make OAuth configuration easier to understand and follow.
