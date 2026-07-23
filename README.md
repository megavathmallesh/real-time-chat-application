# Heyraa - Real-Time Chat Application

![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen.svg?style=for-the-badge) 

A full-stack real-time chat and video calling application built with the MERN stack and GetStream. 

🌐 **Live URL**: [https://heyraa-real-time-chat.onrender.com](https://heyraa-real-time-chat.onrender.com)

## 🚀 Features

- **Real-time Messaging**: Powered by GetStream Chat, ensuring instant message delivery.
- **Video Calling**: High-quality video and audio calls using GetStream Video React SDK.
- **User Authentication**: Secure signup and login with JWT and bcrypt.
- **Responsive UI**: Beautiful, mobile-friendly interface built with TailwindCSS and DaisyUI.
- **Global State Management**: Fast and scalable state management with Zustand.
- **RESTful API**: Robust backend API using Node.js, Express, and MongoDB.

## 🛠️ Tech Stack

**Frontend:**
- React (Vite)
- Tailwind CSS & DaisyUI
- Zustand (State Management)
- React Query (Data Fetching)
- React Router (Routing)
- Stream Chat React SDK
- Stream Video React SDK
- Axios & Lucide React

**Backend:**
- Node.js & Express
- MongoDB & Mongoose
- Stream Chat Server SDK
- JSON Web Tokens (JWT) & bcryptjs (Auth)
- CORS & Cookie-Parser

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-github-repo-url>
   cd Heyraa
   ```

2. **Install dependencies**
   Install both frontend and backend dependencies. You can use the built-in scripts:
   ```bash
   npm install --prefix backend
   npm install --prefix frontend
   ```

3. **Environment Variables**
   Create a `.env` file in the `backend` directory and add the following variables:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   STREAM_API_KEY=your_stream_api_key
   STREAM_API_SECRET=your_stream_api_secret
   ```
   *(Add any additional variables your project requires)*

4. **Run the application locally**
   - Start the backend server:
     ```bash
     cd backend
     npm run dev
     ```
   - Start the frontend development server:
     ```bash
     cd frontend
     npm run dev
     ```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the ISC License.
