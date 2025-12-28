# NexPeak Dashboard

The core trading interface where users view stocks, analyze charts, and place orders.

## 📊 Features
* **Watchlist**: Real-time list of tracked stocks.
* **Holdings & Positions**: Visual representation of current portfolio and P&L.
* **Buy/Sell Window**: Popup interface to place orders with dynamic margin calculation.
* **Charts**: Doughnut charts and Bar graphs (using Chart.js) for portfolio visualization.

## 📦 Installation

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run Development Server:**
    ```bash
    npm run dev
    ```

## 🔗 Integration Note
This dashboard is designed to work in tandem with the Frontend. In a production environment, the components from this folder are typically merged into the main Frontend application to share the Authentication session seamlessly.