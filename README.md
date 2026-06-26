# Real-Time Chat System

A modern, real-time chat application where users can seamlessly engage and communicate. The platform uses Google Authentication for quick onboarding and provides unique IDs for each user, allowing people to connect by searching for others via their unique ID or email address.

## Current Progress & Features

The project is currently in its foundational stage with the following core features implemented:

* **Google Authentication:** Secure and quick login process using Firebase Auth.
* **Real-time Database:** Integrated Firebase Firestore for robust, instant message streaming (`onSnapshot`) and writing (`addDoc`).
* **Modern UI Architecture:** 
  * A sleek, minimalist design built with custom React components.
  * Contextual message bubbles distinguishing between the logged-in user and others.
  * Auto-scrolling to keep the newest messages in view.

## Planned Updates
As we continue building out the system, upcoming features will include:
* **User ID Assignment:** Assigning a main, unique ID to each authenticated user.
* **Search & Connect:** Functionality to search for other users by their unique ID or email address.
* **Direct Messaging:** Creating private chat rooms between users to message each other easily.

## Tech Stack
* React 18
* Vite
* Firebase (Firestore & Auth)
