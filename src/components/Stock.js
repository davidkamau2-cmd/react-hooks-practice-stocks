import React from "react";

function Stock({ stock, onClick }) {
  return (
    <div className="stock-card" onClick={() => onClick(stock)}>
      <h3>
        {stock.name} ({stock.ticker})
      </h3>
      <p>Type: {stock.type}</p>
      <p>Price: ${stock.price}</p>
    </div>
  );
}

export default Stock;
