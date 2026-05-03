# Personal Portfolio Website Specification

## 1. Project Overview

- **Project Name**: Modern Personal Portfolio
- **Type**: Single Page React Web Application
- **Core Functionality**: Showcase personal brand, skills, experience, and projects with immersive glassmorphism design
- **Target Users**: Potential clients, recruiters, and employers

## 2. Tech Stack

- React 18 (Vite)
- Tailwind CSS v3
- Framer Motion
- Lucide React Icons

## 3. UI/UX Specification

### Color Palette

- **Primary Background**: Deep purple gradient `#0f0a19` to `#1a1029`
- **Accent Colors**:
  - Purple: `#9333ea` (primary)
  - Pink: `#ec4899` (secondary)
  - Cyan: `#06b6d4` (highlight)
- **Glass Cards**: `rgba(255, 255, 255, 0.05)` with `backdrop-blur-xl`
- **Text Primary**: `#ffffff`
- **Text Secondary**: `rgba(255, 255, 255, 0.7)`
- **Border Glow**: `rgba(147, 51, 234, 0.3)`

### Typography

- **Font Family**: "Outfit" (Google Fonts) - Modern geometric sans-serif
- **Headings**:
  - H1: 4rem (64px) bold
  - H2: 2.5rem (40px) semibold
  - H3: 1.5rem (24px) medium
- **Body**: 1rem (16px) regular
- **Small**: 0.875rem (14px)

### Layout Structure

- **Max Width**: 1280px centered
- **Sections**: Full viewport height with min-height
- **Spacing**: 24px between sections
- **Container Padding**: 24px mobile, 48px desktop

### Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 4. Component Specifications

### 4.1 Navigation (Floating Sidebar)

- **Position**: Fixed left side, vertically centered
- **Style**: Glassmorphism pill shape
- **Items**: Home, About, Experience, Projects, Contact
- **Active State**: Purple glow background
- **Hover**: Scale 1.05 with purple glow
- **Behavior**: Smooth scroll to section on click
- **Mobile**: Hidden, hamburger menu instead

### 4.2 Hero Section

- **Layout**: Split - Left text, Right animated orb
- **Content**:
  - Name: "YOUR NAME" (H1, gradient text)
  - Title: "Full Stack Developer" (H2, white)
  - Subtitle: Brief tagline
  - CTA Button: "Hire Me" (gradient background, glow)
  - Social Links: GitHub, LinkedIn, Twitter, Email
- **Animated Orb**:
  - Floating animation (Y axis oscillation)
  - Gradient: Purple to pink
  - Multiple rotating rings
  - Glowing effect
- **Background**: Floating geometric shapes

### 4.3 About Section

- **Layout**: Two columns - Text + Skills Grid
- **Skills Grid**: 4x3 grid of skill cards
- **Skill Card Style**: Glassmorphism with icon
- **Skills**: React, Node.js, TypeScript, Python, PostgreSQL, MongoDB, AWS, Docker, Git, Tailwind, Framer Motion, GraphQL

### 4.4 Experience Section

- **Layout**: Vertical timeline
- **Timeline Style**: Purple gradient line with dots
- **Job Card**: Glassmorphism with date, company, role, description
- **Jobs**:
  1. Senior Full Stack Developer @ Tech Company (2022-Present)
  2. Full Stack Developer @ Startup (2020-2022)
  3. Frontend Developer @ Agency (2018-2020)

### 4.5 Projects Section

- **Layout**: 3-column grid (mobile: 1 column)
- **Project Card**:
  - Image placeholder (gradient background)
  - Title, description
  - Tech stack tags
  - Links: Live Demo, GitHub
- **Projects**:
  1. E-Commerce Platform
  2. AI-Powered Dashboard
  3. Real-Time Chat App

### 4.6 Contact Section

- **Layout**: Two columns - Form + Info
- **Form Fields**: Name, Email, Message
- **Submit Button**: Gradient with loading state
- **Social Links**: Same as hero section

### 4.7 Footer

- **Content**: Copyright, Built with React badge
- **Style**: Minimal, centered

### 4.8 Scroll to Top Button

- **Position**: Fixed bottom-right
- **Style**: Circle, glassmorphism
- **Icon**: Arrow up
- **Behavior**: Appears after scrolling 300px

## 5. Animations Specification

### Page Load

- **Stagger**: 0.1s delay between elements
- **Type**: Fade up + scale
- **Duration**: 0.6s per element
- **Easing**: easeOut

### Scroll Reveal

- **Trigger**: When element enters viewport
- **Type**: Fade up
- **Duration**: 0.6s
- **Once**: true

### Hover Effects

- **Cards**: Scale 1.02, border glow
- **Buttons**: Scale 1.05, glow intensity
- **Links**: Color shift to purple

### Floating Animation

- **Orb**: Y axis 20px, 3s duration, infinite
- **Shapes**: Various floating motions

### Gradient Pulse

- **Background**: Animated gradient angle
- **Duration**: 10s, infinite

## 6. Acceptance Criteria

### Visual

- [ ] Dark purple gradient background displays correctly
- [ ] Glassmorphism cards have proper blur effect
- [ ] All text is readable (proper contrast)
- [ ] Animations are smooth (60fps)
- [ ] Responsive on all breakpoints

### Functionality

- [ ] Navigation smooth scrolls to sections
- [ ] Active section is highlighted in nav
- [ ] Form validation works
- [ ] Scroll to top button appears/hides correctly
- [ ] Hover effects trigger on all interactive elements

### Performance

- [ ] Page loads in under 3 seconds
- [ ] No console errors
- [ ] Smooth scrolling

## 7. File Structure

```
my-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx
│   ├── index.css
│   ├── App.jsx
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Experience.jsx
│       ├── Projects.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       └── ScrollToTop.jsx
```
