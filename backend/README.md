# NexPeak Backend

The server-side application for NexPeak, handling user authentication, order processing, and portfolio management.

## ⚙️ Setup & Installation

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Environment Variables:**
    Create a `.env` file in the `backend` folder and add:
    ```env
    PORT=3000
    MONGO_URL=your_mongodb_connection_string
    SESSION_SECRET=your_secret_key_here
    ```

3.  **Start Server:**
    ```bash
    npm start
    ```

## 🔌 API Endpoints

### Authentication
* `POST /signup` - Register a new user (creates session).
* `POST /login` - Log in existing user.
* `GET /logout` - End session.

### Trading Data
* `GET /allHoldings` - Retrieve current stock holdings.
* `GET /allPositions` - Retrieve current day's positions.

### Orders
* `POST /newOrder` - Places a Buy/Sell order.
    * *Smart Logic:* Automatically updates average price (for Buys) or removes quantity (for Sells) in the Holdings database.

## 🗄️ Database Models
* **Users**: Stores username, email, and hashed passwords.
* **Holdings**: Long-term stock investments.
* **Positions**: Intraday trades.
* **Orders**: History of all buy/sell transactions.