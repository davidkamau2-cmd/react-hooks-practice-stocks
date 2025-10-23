import React, { useState, useEffect } from "react";
import StockContainer from "./StockContainer";
import PortfolioContainer from "./PortfolioContainer";
import SearchBar from "./SearchBar";
import "./App.css";

function App() {
  const [stocks, setStocks] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [filterBy, setFilterBy] = useState("All");

  // Fetch stocks from json-server
  useEffect(() => {
    fetch("http://localhost:3001/stocks")
      .then((res) => res.json())
      .then((data) => setStocks(data))
      .catch((err) => console.error("Error fetching stocks:", err));
  }, []);

  // Add stock to portfolio
  function handleBuy(stock) {
    if (!portfolio.find((item) => item.id === stock.id)) {
      setPortfolio([...portfolio, stock]);
    }
  }

  // Remove stock from portfolio
  function handleSell(stock) {
    setPortfolio(portfolio.filter((item) => item.id !== stock.id));
  }

  // Sort + Filter logic
  const displayedStocks = stocks
    .filter((stock) => filterBy === "All" || stock.type === filterBy)
    .sort((a, b) => {
      if (sortBy === "Alphabetically") return a.ticker.localeCompare(b.ticker);
      if (sortBy === "Price") return a.price - b.price;
      return 0;
    });

  return (
    <div className="App">
      <h1>💹 Flatiron Stock Exchange</h1>

      <SearchBar
        sortBy={sortBy}
        setSortBy={setSortBy}
        filterBy={filterBy}
        setFilterBy={setFilterBy}
      />

      <div className="main-content">
        <StockContainer stocks={displayedStocks} onBuy={handleBuy} />
        <PortfolioContainer portfolio={portfolio} onSell={handleSell} />
      </div>
    </div>
  );
}

export default App;
