# 🚗 Car Rental Application – Customer Portal (Frontend)

## 📌 Overview

The **Customer Portal** is the **end-user facing frontend** of the Car Rental Application.
It is designed to provide a smooth and reliable **car browsing, booking, and payment experience** for customers.

This portal is built with a **modern frontend stack (React, Redux, Tailwind CSS)** to ensure:

* **Fast and responsive UI** across devices
* **State consistency** with Redux
* **Seamless communication** with the backend API
* **AI-powered recommendations** to improve decision-making

The **Customer Portal** is completely **separate from the Owner Portal**, following **RBAC (Role-Based Access Control)** principles. Customers only interact with features relevant to them, ensuring **security and clarity**.

---

## ✨ Features

### 🔐 Authentication & Security

* **Customer Signup/Login** with form validation and error handling
* **Secure authentication flow** with JWT tokens (stored in local storage)
* **Protected Routes** – Customers must be logged in to book cars or view booking details
* **Auto-logout** when token expires for improved security

---

### 🚙 Car Browsing & Discovery

* **All Cars Page**

  * Responsive grid displaying all cars with images, pricing, and availability
  * Integrated with backend for real-time car data
* **Car Details Page**

  * Shows full specifications: maker, model, type, transmission, fuel type, seats, description, and location
  * Displays price per day, availability, and images
* **Search by Location**

  * Customers can filter cars based on location/city
* **AI Recommendations**

  * Suggests relevant/similar cars on the car detail page using AI APIs from backend

---

### 📑 Rentals & Bookings

* **Book a Car**

  * Select car, confirm details, and proceed with booking
  * Real-time validation of car availability
* **Payment Options**

  * **Online Payment** using Razorpay with backend verification for security
  * **Offline Payment (Pay Later)** option available at pickup time
* **Booking History**

  * Customers can view all **active bookings** and **past rentals** with details like status, dates, and payment type

---

### 🤖 AI Integration (via Backend APIs)

* **Car Recommendations**

  * When viewing a car, AI suggests similar models or alternatives
  * Helps customers make smarter rental decisions
* **Smart Suggestions**

  * AI enhances the browsing experience by improving personalization

---

## 🎨 UI/UX Highlights

* **Tailwind CSS** ensures a **modern, clean, and responsive design**
* **Reusable components** for cards, forms, and modals
* **Responsive layout** – Optimized for mobile, tablet, and desktop
* **Interactive feedback** with loaders, error messages, and success notifications

---

## 🛠 Tech Stack

* **React.js** – For building dynamic UI with components
* **Redux Toolkit** – To manage authentication state, cars list, and bookings consistently
* **Tailwind CSS** – Utility-first styling for a modern and responsive design
* **Axios** – For API communication with backend services
* **React Router DOM** – For navigation between pages (Home, Browse, Car Detail, Bookings, Profile)

---

## 🚀 Summary

The **Customer Portal frontend** is built to offer a **complete rental experience** to customers with:

* **Secure authentication**
* **Comprehensive car browsing**
* **Seamless booking & payments** (online/offline)
* **AI-powered recommendations**
* **Responsive UI across devices**

This separation of customer and owner portals ensures **clarity, scalability, and security** in the overall Car Rental Application ecosystem.

---
