import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import axios from "axios";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  // // New state to store user's holdings
  // const [userHoldings, setUserHoldings] = useState([]);
  
  // // Fetch holdings when the window opens
  // useEffect(() => {
  //   axios.get("http://localhost:3000/allHoldings").then((res) => {
  //     setUserHoldings(res.data);
  //   });
  // }, []);

  const handleBuyClick = () => {
    axios.post("http://localhost:3000/newOrder", {
      name: uid,
      qty: stockQuantity,
      price: stockPrice,
      mode: "BUY",
    });
    GeneralContext.closeBuyWindow();
  };
  // const handleSellClick = () => {
  //   // 1. Find the stock in user's holdings
  //   const currentHolding = userHoldings.find((holding) => holding.name === uid);

  //   // 2. Logic: If stock not found OR quantity to sell > quantity owned
  //   if (!currentHolding || currentHolding.qty < stockQuantity) {
  //     alert("You do not have enough holdings to sell this stock!");
  //     return; // Stop execution
  //   }

  //   // 3. If validation passes, send the Sell order
  //   axios.post("http://localhost:3000/newOrder", {
  //     name: uid,
  //     qty: stockQuantity,
  //     price: stockPrice,
  //     mode: "SELL",
  //   });

  //   GeneralContext.closeBuyWindow();
  // };

  const handleCancelClick = () => {
    GeneralContext.closeBuyWindow();
    GeneralContext.closeSellWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <Link className="btn btn-blue" onClick={handleBuyClick}>
            Buy
          </Link>
          {/*
          <Link className="btn btn-red" onClick={handleSellClick}>
            Sell
          </Link> */}
          <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
