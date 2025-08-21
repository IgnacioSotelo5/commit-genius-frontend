# 🚀 Commit Genius

Generate smart, AI-powered commit messages from your git diffs.

## Features

- **Smart Analysis**: Paste your git diff and get intelligent commit message suggestions
- **Multiple Options**: Get 3 different commit message variations to choose from
- **One-Click Copy**: Copy any commit message to clipboard with a single click
- **Dark/Light Theme**: Automatic theme detection based on system preferences
- **Clean UI**: Modern, responsive interface built with React and Tailwind CSS

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/IgnacioSotelo5/commit-genius.git
cd commit-genius
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```
Edit `.env` and set your API URL:
```
VITE_API_URL=http://localhost:3000
```

4. Start the development server:
```bash
pnpm dev
```

## Usage

1. Copy your git diff (e.g., `git diff --staged`)
2. Paste it into the text area
3. Click the arrow button or press Enter
4. Choose from the generated commit messages
5. Click the clipboard icon to copy your preferred message

## API Requirements

This frontend requires a backend API that accepts POST requests to `/generate-commit` with the following format:

```json
{
  "diff": "your git diff content here"
}
```

Expected response:
```json
{
  "commits": [
    {
      "title": "feat: add user authentication",
      "description": "Implement JWT-based authentication with login and signup endpoints"
    }
  ]
}
```

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see [LICENSE](LICENSE) file for details.