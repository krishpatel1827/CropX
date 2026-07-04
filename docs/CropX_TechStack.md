# CropX -- Technology Stack

## Overview

CropX is built using a modern, scalable technology stack based on
industry best practices. The architecture follows a decoupled
frontend-backend approach with AI services integrated into the backend.

------------------------------------------------------------------------

# Architecture

``` text
React (Frontend)
        │
   Axios (REST API)
        │
Django REST Framework
        │
 ┌──────┼─────────────┐
 │      │             │
PostgreSQL      TensorFlow AI
 │              OpenCV
 │
Cloudinary (Images)

External Services
-----------------
• Weather API
• Razorpay
• Email Service
• WhatsApp API (Future)
```

------------------------------------------------------------------------

# Frontend

  Technology        Purpose
  ----------------- -----------------------------
  React.js          User Interface
  Vite              Fast development & bundling
  Redux Toolkit     Global state management
  React Router      Routing
  Axios             API communication
  Material UI       UI Components
  React Hook Form   Form handling
  React Icons       Icons

------------------------------------------------------------------------

# Backend

  Technology              Purpose
  ----------------------- ---------------------
  Python                  Core language
  Django                  Backend Framework
  Django REST Framework   REST APIs
  SimpleJWT               JWT Authentication
  Pillow                  Image processing
  Django ORM              Database operations

------------------------------------------------------------------------

# Database

  Technology   Purpose
  ------------ -----------------------------
  PostgreSQL   Primary relational database

------------------------------------------------------------------------

# Artificial Intelligence

  Technology     Purpose
  -------------- -----------------------------------
  TensorFlow     Deep learning framework
  Keras          Neural network API
  OpenCV         Image preprocessing
  Scikit-Learn   Recommendation models & utilities
  NumPy          Numerical computation
  Pandas         Data processing

------------------------------------------------------------------------

# Machine Learning Models

## Disease Detection

-   CNN (Transfer Learning)
-   MobileNetV2 / EfficientNet (Recommended)

## Government Scheme Recommendation

-   Random Forest
-   Decision Tree

## Crop Recommendation (Future)

-   Random Forest
-   XGBoost

## Market Price Prediction (Future)

-   LSTM Time-Series Model

------------------------------------------------------------------------

# APIs & External Services

  Service                    Purpose
  -------------------------- -----------------------------
  OpenWeather API            Weather forecasts
  Razorpay                   Online payments
  Cloudinary                 Image storage
  Email SMTP                 Email notifications
  WhatsApp Cloud API         Notifications (Future)
  Firebase Cloud Messaging   Push notifications (Future)

------------------------------------------------------------------------

# Authentication

-   JWT Authentication
-   Refresh Tokens
-   Role-Based Access Control (RBAC)

Roles: - Farmer - Buyer - Agriculture Expert - Admin

------------------------------------------------------------------------

# Development Tools

  Tool      Purpose
  --------- ---------------------------
  VS Code   Code editor
  Git       Version control
  GitHub    Source code hosting
  Postman   API testing
  Docker    Containerization (Future)
  Figma     UI/UX Design

------------------------------------------------------------------------

# Deployment

  Component   Platform
  ----------- ------------------------
  Frontend    Vercel
  Backend     Render
  Database    Neon PostgreSQL
  Images      Cloudinary
  Domain      Custom Domain (Future)

------------------------------------------------------------------------

# Project Structure

``` text
CropX/
│
├── frontend/
├── backend/
├── ml/
├── docs/
├── assets/
└── README.md
```

------------------------------------------------------------------------

# Why This Stack?

-   **React + Vite** for a fast and responsive frontend.
-   **Django + DRF** for secure, scalable REST APIs.
-   **PostgreSQL** for reliable relational data management.
-   **TensorFlow + OpenCV** for AI-powered crop disease detection.
-   **Redux Toolkit** for predictable application state.
-   **Cloudinary** for efficient image storage and delivery.
-   **Vercel + Render + Neon** provide an affordable deployment pipeline
    suitable for student projects and scalable for future growth.
