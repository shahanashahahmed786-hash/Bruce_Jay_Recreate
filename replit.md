# Bruce Jay Real Estate Website

## Overview

This is a static real estate website for Bruce Jay Real Estate featuring modern 3D visual effects and animations. The site serves as a comprehensive platform for real estate buyers, sellers, and renters, offering property listings, company information, and contact services. The website emphasizes visual appeal through advanced CSS 3D transformations and interactive elements to create an engaging user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology Stack**: Pure HTML5, CSS3, and vanilla JavaScript
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox layouts
- **Component-Based Structure**: Modular CSS architecture with separate files for main styles, 3D effects, and components
- **Page Structure**: Multi-page static site with consistent navigation and shared styling

### Visual Design System
- **3D Effects Engine**: Custom CSS-based 3D transformations using `transform-style: preserve-3d`
- **Animation Framework**: JavaScript classes for managing carousel animations, property sliders, and hover effects
- **Component Library**: Reusable UI components including property cards, navigation dropdowns, and form elements
- **Performance Optimization**: Debounced event handlers and optimized animation triggers

### Navigation and User Experience
- **Fixed Navigation**: Sticky header with backdrop blur effects and scroll-based state changes
- **Dropdown Menus**: Multi-level navigation with 3D dropdown effects for different property categories
- **Page Categories**: Dedicated pages for Buyers, Sellers, Rentals, Management, Divisions, About, and Contact
- **Interactive Elements**: Carousel sliders, property search functionality, and animated transitions

### Content Management
- **Static Content**: All content is hardcoded in HTML files for simplicity and fast loading
- **Property Data**: JavaScript-based property search system with sample data structure
- **Form Handling**: Contact forms with Google reCAPTCHA integration (requires backend processing)
- **Asset Organization**: Structured directory layout with dedicated folders for styles and scripts

## External Dependencies

### CDN Resources
- **Font Awesome 6.0.0**: Icon library for UI elements and navigation
- **Google reCAPTCHA**: Form security and spam protection service

### Third-Party Services
- **Google reCAPTCHA API**: Integrated in contact and search forms for security
- **Custom Fonts**: System fonts with fallback support for cross-platform compatibility

### Browser Requirements
- **Modern Browser Support**: Requires browsers with CSS3 3D transform support
- **Performance Dependencies**: Hardware acceleration recommended for smooth 3D animations
- **JavaScript**: Essential for interactive features, carousels, and form handling

### Future Integration Points
- **Backend API**: Structure prepared for property data integration from MLS or custom database
- **Database**: Ready for property listings, user accounts, and lead management systems
- **Analytics**: Prepared for Google Analytics or similar tracking integration