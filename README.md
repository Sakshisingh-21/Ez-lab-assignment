# Vernan Films - Contact Page

A modern, responsive single-page web application built with Next.js and Tailwind CSS for Vernan Films. This project features a beautiful contact form with API integration, form validation, and a clean UI design.

## 🚀 Live Demo

[Deploy your application and add the link here]

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Integration](#api-integration)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Testing with Postman](#testing-with-postman)

## ✨ Features

- **Responsive Design**: Fully responsive layout that works seamlessly on mobile, tablet, and desktop devices
- **Contact Form**: Functional contact form with real-time validation
- **API Integration**: Connected to backend API for form submission
- **Form Validation**: 
  - Empty form submission prevention
  - Email format validation
  - Phone number validation (minimum 10 digits)
  - Real-time error messages
- **UX Enhancements**:
  - Loading states during form submission
  - Success/error message display
  - Automatic form reset after successful submission
  - Disabled inputs during submission
  - Auto-dismissing success messages
- **Modern UI**: Clean design with custom Mandala decorations and smooth animations
- **Mobile Menu**: Fully functional mobile navigation menu

## 🛠 Tech Stack

- **Framework**: Next.js 16.0.0
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **UI Components**: Custom components built with Radix UI primitives

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (version 18 or higher)
- pnpm (recommended) or npm or yarn

To install pnpm globally:

```bash
npm install -g pnpm
```

## 🔧 Installation

1. **Clone the repository**

```bash
git clone <your-repository-url>
cd code
```

2. **Install dependencies**

```bash
pnpm install
```

Or using npm:

```bash
npm install
```

3. **Environment Setup** (Optional)

If you want to use environment variables for the API endpoint, create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Then edit `.env.local` with your configuration.

## 🚀 Running the Application

### Development Mode

To run the application in development mode with hot-reload:

```bash
pnpm dev
```

Or using npm:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

To create an optimized production build:

```bash
pnpm build
pnpm start
```

Or using npm:

```bash
npm run build
npm start
```

## 🔌 API Integration

The contact form integrates with the following API endpoint:

- **Endpoint**: `https://vernanbackend.ezlab.in/api/contact-us/`
- **Method**: POST
- **Content-Type**: application/json

### Request Format

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "This is a test message"
}
```

### Success Response (200)

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "This is a test message",
  "created_at": "2025-11-09T10:00:00.000000Z",
  "updated_at": "2025-11-09T10:00:00.000000Z"
}
```

## 📁 Project Structure

```
code/
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Home page
├── components/
│   ├── ui/                   # Reusable UI components
│   ├── contact-form.tsx      # Contact form component with validation
│   ├── header.tsx            # Header with navigation
│   └── mandala-decoration.tsx # Decorative SVG component
├── lib/
│   └── utils.ts              # Utility functions
├── public/                   # Static assets
├── package.json              # Project dependencies
├── tsconfig.json             # TypeScript configuration
├── next.config.mjs           # Next.js configuration
└── README.md                 # This file
```
