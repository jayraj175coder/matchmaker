# The Date Crew Matchmaker Dashboard

This project was built as part of the Full Stack Developer Internship assignment for The Date Crew.

The application is a matchmaking CRM dashboard that helps matchmakers manage customer profiles, view detailed biodata, track customer progress, record notes, and find suitable matches using a custom compatibility algorithm. The system also integrates AI-generated compatibility explanations to assist matchmakers in making informed recommendations.

## Live Demo

https://matchmaker-puce.vercel.app/

## GitHub Repository

https://github.com/jayraj175coder/matchmaker

## Login Credentials

Email: [matchmaker@tdc.com](mailto:matchmaker@tdc.com)

Password: password123

## Features

### Authentication

* Login screen for matchmakers
* Protected routes
* Session persistence

### Dashboard

* Customer listing dashboard
* Search and filtering
* Status tracking
* Customer overview statistics
* Responsive layout

### Customer Profile

Each customer profile contains:

* Personal information
* Contact details
* Education details
* Career information
* Family background
* Lifestyle preferences
* Partner preferences
* Additional matchmaking attributes

### Matchmaking System

* Gender-specific matching logic
* Compatibility scoring
* Top match recommendations
* Match explanations
* Send Match workflow

### AI Integration

* AI-generated compatibility explanations
* Personalized introduction generation
* Fallback responses when OpenAI is unavailable

### CRM Features

* Notes management
* Activity timeline
* Status updates
* Match history tracking

## Tech Stack

### Frontend

* Next.js 15
* TypeScript
* Tailwind CSS
* Framer Motion

### State Management

* Zustand

### Backend

* Next.js API Routes

### AI

* OpenAI API

### Data Storage

* JSON dataset
* Local Storage persistence

## Setup

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment Variables

Create a `.env.local` file:

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4o-mini
```

The application works without an OpenAI API key by using locally generated fallback responses.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run generate:profiles
```

## Project Structure

```text
src/
├── app/
├── components/
├── features/
├── services/
├── ai/
├── data/
├── lib/
└── types/
```

## Matching Logic

The matchmaking engine uses different scoring strategies based on customer gender.

For male customers, the algorithm considers:

* Age compatibility
* Height compatibility
* Income compatibility
* Children preferences
* Religion compatibility
* Lifestyle compatibility

For female customers, the algorithm considers:

* Career compatibility
* Education compatibility
* Family values
* Relocation preferences
* Children preferences
* Lifestyle compatibility

Each recommended match includes:

* Compatibility score
* Match category
* Key compatibility reasons
* AI-generated explanation

## AI Usage

AI is used to improve the matchmaking experience by generating compatibility insights and personalized introductions. These explanations help matchmakers better understand why a profile has been recommended.

When an OpenAI API key is available, responses are generated using the OpenAI API. If the API is unavailable, the system automatically falls back to locally generated explanations.

## Assumptions

* Customer profiles are assumed to be verified.
* Match recommendations are intended to assist matchmakers rather than replace human judgment.
* Dummy profiles are used for demonstration purposes.
* Compatibility scores are based on predefined business rules and profile attributes.

## Deployment

The application is deployed on Vercel and can be accessed using the live link provided above.

## Author

Jayraj Sanas

Email: [jayrajsanas175@gmail.com](mailto:jayrajsanas175@gmail.com)

GitHub: https://github.com/jayraj175coder
