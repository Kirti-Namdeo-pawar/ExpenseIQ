💰 Smart Expense Tracker

Smart Expense Tracker is a modern personal finance management web application built with Angular 19 and Firebase that helps users track expenses, analyze spending behavior, and gain insights into their financial habits through interactive visualizations.

The application allows users to record, categorize, and analyze expenses while maintaining secure authentication and real-time cloud data storage.

🚀 Live Demo

🔗 Add your deployed Firebase Hosting URL here

https://your-project-name.web.app
🧠 Project Overview

Managing personal finances can be difficult without proper insights. This application provides a simple yet powerful interface where users can:

Record daily expenses

Categorize spending

Analyze payment methods

Visualize financial patterns

Understand spending behavior

The system leverages Firebase's serverless architecture, eliminating the need for traditional backend servers while ensuring scalability, security, and real-time data synchronization.

✨ Key Features
🧾 Expense Management

Add, edit, and delete expense records

Categorize expenses (Food, Travel, Shopping, etc.)

Track spending history

📊 Data Visualization

Interactive Bar Charts

Insightful Pie Charts

Payment method analytics

🧠 Spending Behavior Insights

Detect spending patterns

Analyze category distribution

Provide behavioral spending insights

🔐 Secure Authentication

User login and registration using Firebase Authentication

Secure session management

User-specific expense data

☁️ Cloud Data Storage

Real-time database using Cloud Firestore

Secure access via Firestore Security Rules

🌐 Fast Deployment

Hosted on Firebase Hosting

Optimized for performance and scalability

🏗️ System Architecture
<img width="1397" height="636" alt="image" src="https://github.com/user-attachments/assets/8eee1d3d-8c56-44ae-a26e-10477340ad10" />

The application follows a serverless architecture where the Angular frontend directly interacts with Firebase services.

User Browser
      │
      ▼
Firebase Hosting
      │
      ▼
Angular 19 Web Application
      │
      ├── Expense Processing Layer
      │     ├─ Expense Categorization
      │     ├─ Payment Method Analysis
      │     └─ Spending Behavior Insights
      │
      ├── Data Visualization Layer
      │     ├─ Bar Charts
      │     ├─ Pie Charts
      │     └─ Payment Insights
      │
      ▼
Firebase Services
      ├─ Firebase Authentication
      ├─ Cloud Firestore Database
      └─ Firebase Hosting


      
🛠️ Tech Stack
Frontend

Angular 19

TypeScript

HTML5

CSS3

Backend (Serverless)

Firebase Authentication

Cloud Firestore

Firebase Hosting

Visualization

Chart libraries for data visualization (Bar Charts & Pie Charts)

📂 Project Structure
smart-expense-tracker
│
├── src
│   ├── app
│   │   ├── components
│   │   │   ├── dashboard
│   │   │   ├── expense-form
│   │   │   ├── expense-list
│   │   │   └── charts
│   │   │
│   │   ├── services
│   │   │   ├── expense.service.ts
│   │   │   ├── auth.service.ts
│   │   │   └── analytics.service.ts
│   │   │
│   │   ├── models
│   │   │   └── expense.model.ts
│   │   │
│   │   └── app.module.ts
│   │
│   └── environments
│
├── firebase.json
├── angular.json
└── package.json
🔑 Core Functional Modules
Expense Service

Handles CRUD operations for expense records.

Responsibilities:

Add new expenses

Retrieve expense data

Update expense entries

Delete records

Authentication Service

Manages user login and authentication through Firebase.

Responsibilities:

User registration

Login authentication

Session management

Logout functionality

Analytics Engine

Processes expense data to generate insights.

Responsibilities:

Category analysis

Payment method statistics

Visualization data generation

🔒 Security Considerations

The application implements several security measures:

Firebase Authentication for secure user identity management

Firestore Security Rules to restrict users to their own data

HTTPS encrypted communication

Serverless architecture reducing attack surfaces

⚡ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/smart-expense-tracker.git
2️⃣ Navigate to Project Folder
cd smart-expense-tracker
3️⃣ Install Dependencies
npm install
4️⃣ Run the Application
ng serve

Application will run on:

http://localhost:4200
☁️ Firebase Configuration

Create a Firebase project and enable:

Firebase Authentication

Cloud Firestore

Firebase Hosting

Add Firebase configuration inside:

src/environments/environment.ts

Example:

export const environment = {
  firebase: {
    apiKey: "YOUR_API_KEY",
    authDomain: "PROJECT_ID.firebaseapp.com",
    projectId: "PROJECT_ID",
    storageBucket: "PROJECT_ID.appspot.com",
    messagingSenderId: "XXXX",
    appId: "XXXX"
  }
};
🚀 Deployment

To deploy using Firebase Hosting:

Install Firebase CLI
npm install -g firebase-tools
Login to Firebase
firebase login
Deploy
firebase deploy
📊 Future Improvements

AI-based spending predictions

Budget planning features

Monthly financial reports

Export expenses to PDF/CSV

Mobile application support

🤝 Contributing

Contributions are welcome!

Fork the repository

Create a new branch

Submit a pull request
