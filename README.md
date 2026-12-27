# Socially

The front end of a small social network, built as a team project for the Quera bootcamp. This is a work in progress.

## What works

- Home feed with posts, likes and comments (sample data, kept in component state)
- Reusable `Button` and `Modal` components

Notifications, the profile page, and the edit-profile and delete-post dialogs exist as components but are not connected to a page yet. An Axios client for the API is set up in `src/api`, and the feed does not use it yet.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4, Axios, ESLint

## Run it locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`, `npm run preview`.

## Team

Built by Negar Feghhi, Fatemeh, Nahid and Mohammadreza Kashani. We worked on feature branches and merged through pull requests.

My part: project setup, the reusable modal and edit-profile dialog, notifications, and the API client.
