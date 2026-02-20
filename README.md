# My Weather App

A React weather application built with Vite, TypeScript, and Tailwind CSS. Displays current weather data for a given city using the [Weatherstack API](https://weatherstack.com/).

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A free Weatherstack API key

## Getting Your API Key

1. Go to [https://weatherstack.com/signup](https://weatherstack.com/signup)
2. Create a free account
3. After signing in, your API access key will be displayed on the dashboard
4. Copy the key — you'll need it in the next step

## Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/msizar/my-weather-app.git
   cd my-weather-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create a `.env` file** in the project root

   ```bash
   touch .env
   ```

4. **Add your Weatherstack API key** to the `.env` file

   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

   Replace `your_api_key_here` with the key you copied from the Weatherstack dashboard.

> **Note:** The `.env` file is excluded from version control via `.gitignore`. Never commit your API key.

## Running the App

```bash
npm run dev
```

The app will start at [http://localhost:5173](http://localhost:5173).

## Available Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start the development server   |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Preview the production build   |
| `npm run lint`    | Run ESLint                     |
| `npm test`        | Run tests with Vitest          |

## Tech Stack

- **React 19** — UI library
- **Vite** — Build tool and dev server
- **TypeScript** — Type safety
- **Tailwind CSS v4** — Utility-first styling
- **Vitest** — Unit testing
- **Framer Motion** — Animations
- **Weatherstack API** — Weather data provider
