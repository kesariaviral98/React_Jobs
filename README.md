# React Jobs

A job listing application built with React, Vite, React Router, and Tailwind CSS. The app lets users browse job listings, view job details, and create, edit, or delete jobs from a local JSON-backed dataset during development.

## Features

- Browse all available jobs
- View individual job details
- Add a new job listing
- Edit an existing job listing
- Delete a job listing
- Toast notifications for create, update, and delete actions
- Local development API handled through the Vite dev server

## Tech Stack

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- React Toastify
- React Icons

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm

### Installation

```bash
npm install
```

### Run the project

```bash
npm run dev
```

The app will start with the Vite development server. The local jobs data is stored in `src/jobs.json`.

## Available Scripts

- `npm run dev` starts the Vite development server
- `npm run build` creates a production build
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint

## Project Structure

```text
src/
  api/           API helpers
  components/    Reusable UI components
  layouts/       Shared layout wrappers
  loaders/       Route loaders
  pages/         Route-level pages
  jobs.json      Local jobs dataset
```

## GitHub Setup Without Affecting GitLab

Your current `origin` remote can stay pointed at GitLab. Add GitHub as a second remote instead.

### 1. Create a new empty GitHub repository

Create the repo on GitHub without adding a README, `.gitignore`, or license if this project already exists locally.

### 2. Add GitHub as a new remote

```bash
git remote add github git@github.com:YOUR_USERNAME/YOUR_REPOSITORY.git
```

Verify both remotes:

```bash
git remote -v
```

You should keep:

- `origin` -> GitLab
- `github` -> GitHub

### 3. Commit your changes

```bash
git add .
git commit -m "Prepare project for GitHub"
```

### 4. Push to GitHub

```bash
git push -u github HEAD
```

### 5. Continue using both remotes

Push to GitLab:

```bash
git push origin HEAD
```

Push to GitHub:

```bash
git push github HEAD
```

## Notes

- If you want, you can later rename remotes, but you do not need to change anything to support both platforms.
- The project can be published to GitHub safely without changing the existing GitLab remote.
