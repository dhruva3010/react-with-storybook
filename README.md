# Basic React + Storybook Project

A basic React application with Storybook integration, featuring reusable components and comprehensive stories.

## Features

- **React 18** with Vite for fast development
- **Storybook 8** for component development and documentation
- **Basic Components**: Button, Card, Header with multiple variants
- **CSS Styling** with modern design patterns
- **Interactive Stories** with controls and actions

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Install dependencies:

```bash
npm install
```

### Development

#### Run the React Application

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

#### Run Storybook

```bash
npm run storybook
```

Storybook will be available at `http://localhost:6006`

### Build

#### Build React App

```bash
npm run build
```

#### Build Storybook

```bash
npm run build-storybook
```

## Components

### Button

A versatile button component with multiple variants and sizes.

**Props:**
- `variant`: 'primary' | 'secondary' | 'danger'
- `size`: 'small' | 'medium' | 'large'
- `disabled`: boolean
- `onClick`: function
- `children`: React.ReactNode

### Card

A flexible card component for organizing content.

**Props:**
- `title`: string
- `content`: string
- `footer`: React.ReactNode
- `variant`: 'default' | 'highlighted' | 'success' | 'warning' | 'danger'
- `children`: React.ReactNode

### Header

A header component with customizable heading levels.

**Props:**
- `title`: string
- `subtitle`: string
- `level`: 1 | 2 | 3 | 4 | 5 | 6
- `centered`: boolean

## Project Structure

```
src/
├── components/
│   ├── Button.jsx
│   ├── Button.css
│   ├── Button.stories.js
│   ├── Card.jsx
│   ├── Card.css
│   ├── Card.stories.js
│   ├── Header.jsx
│   ├── Header.css
│   └── Header.stories.js
├── App.jsx
├── main.jsx
└── index.css
.storybook/
├── main.js
└── preview.js
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run storybook` - Start Storybook
- `npm run build-storybook` - Build Storybook for production

## Technologies Used

- **React**: UI library
- **Vite**: Build tool and dev server
- **Storybook**: Component development environment
- **CSS**: Styling with modern CSS features
