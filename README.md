# FYP Management System - Team Chat

A real-time, professional team chat application designed as a core module for a Final Year Project (FYP) Management System. It enables teams to coordinate, share updates, and communicate in a seamless workspace environment.

## Current Progress & Features

Currently, the project is under active development and we have successfully implemented the following foundational features:

* **Real-time Database Integration:** Integrated Firebase Firestore for robust, real-time message streaming (`onSnapshot`) and writing (`addDoc`).
* **Authentication Setup:** Google Sign-in has been fully integrated using Firebase Auth. The app dynamically protects the workspace, enforcing a login gateway for unauthorized users.
* **Modern UI Architecture:** 
  * Rebuilt the entire presentation layer with a sleek, minimalist, and tech-inspired design.
  * Message bubbles are styled contextually to distinguish between the current logged-in user and other team members.
  * Auto-scrolling ensures users always see the latest messages instantly.
* **Responsive Layout:** Centralized card-based chat container ensuring focus and readability on all screen sizes.

## Tech Stack
* React 18
* Vite
* Firebase (Firestore & Auth)
* Custom Styled Components

## Next Steps
We are continuing to build out this system. Upcoming features may include richer text capabilities, direct messaging, and integration with broader project management tools.
