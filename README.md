# ZDetective Portfolio Site

A modern, dark-themed personal portfolio and branding platform for Kazi Zunaed — a creative developer, designer, and digital activist.

## Features

- **Responsive Web Design**: Modern, mobile-first portfolio built with HTML, CSS, and vanilla JavaScript
- **Magnetic Interactive Effects**: Custom data-magnetic attributes for smooth, engaging hover animations
- **Instagram Integration**: Live profile showcase with follower stats and messaging capabilities
- **Project Showcase**: Portfolio section highlighting creative direction, activism work, and web presence
- **Python Backend API**: Lightweight SQLite-backed server for handling profile data, project listings, and contact form submissions
- **Smooth Navigation**: Internal link routing with smooth scrolling behavior
- **Dark Aesthetic**: Custom CSS variables and glassmorphism design patterns with gradient backgrounds

## File Structure

- `index.html` - Main portfolio page (entry point)
- `zdetective.html` - Alternative portfolio template with inline styles
- `zdetective.css` - Complete styling with dark theme and animations
- `zdetective.py` - Python HTTP server with API endpoints for profiles, projects, and contacts
- `zdetective.sql` - Database schema for profile and project data
- `Script.JS` - Client-side interactivity (smooth scrolling, navigation toggling)

## Key Sections

1. **Hero** - Bold intro with CTA buttons and stats
2. **Instagram Spotlight** - Live profile card with follower counts
3. **About** - Personal mission and skill highlights
4. **Skills** - Design, development, creative, and strategy capabilities
5. **Projects** - Portfolio pieces with links and descriptions
6. **Experience/Focus** - Timeline of core competencies
7. **Contact** - Call-to-action with social links

## Technology Stack

- **Frontend**: HTML5, CSS3 (glassmorphism + animations), Vanilla JavaScript
- **Backend**: Python 3 with SQLite
- **Hosting**: Vercel (frontend), local Python server option
- **Icons**: Font Awesome 6.7.2
- **Fonts**: Google Fonts (Inter)

## API Endpoints

- `GET /api/profile` - Fetch profile data
- `GET /api/projects` - Fetch project listings
- `POST /api/contact` - Submit contact form
- `POST /api/profile-stats` - Update follower/following counts

## Design Highlights

- Frosted glass effect with backdrop blur
- Animated floating cards on scroll
- Pulsing profile avatar rings
- Radial gradient overlays for depth
- Smooth transitions and cubic-bezier easing
- Dark mode with accent colors (cyan, blue, teal)