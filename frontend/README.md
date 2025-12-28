# NexPeak Frontend

The public-facing website for NexPeak. It includes the Landing Page, About Us, Pricing, Support, and the Authentication portal.

## 🚀 Features
* **Responsive Landing Page**: Built with React and Bootstrap.
* **Authentication**: Login and Signup forms integrated with the Backend API.
* **Flash Messages**: Uses `react-toastify` for success/error notifications.
* **Routing**: React Router DOM for navigation between pages.

## 📦 Installation

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run Development Server:**
    ```bash
    npm run dev
    ```

## 🔧 Configuration
* **API Connection**: Connects to Backend on `http://localhost:3000`.
* **CORS**: Sends credentials (cookies) with requests to maintain user sessions.