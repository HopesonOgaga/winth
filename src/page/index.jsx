import React, { useEffect, useState } from "react";

export default function Index() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
    )
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setError(err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="min-h-screen bg-gray-900 text-white p-4">
      {/* header */}
      <header className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <p className="text-2xl font-bold text-green-400">Winth</p>
        <p className="text-lg font-semibold text-center">
          Crypto Sentiment Dashboard
        </p>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-600 rounded hover:bg-gray-700">
            Dark
          </button>
          <button
            className="px-4 py-2 border border-gray-600 rounded bg-green-500 hover:bg-green-600"
            onClick={() => window.location.reload()}
          >
            ⟳
          </button>
        </div>
      </header>

      {/* last updated */}
      <p className="text-gray-400 mb-4 text-sm">
        Last updated: {new Date().toLocaleTimeString()}
      </p>

      {/* coin list */}
      <div>
        {loading && <p className="text-center">Loading...</p>}
        {error && <p className="text-center text-red-500">Error fetching data</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.map((coin) => (
              <div
                key={coin.id}
                className="bg-gray-800 p-4 rounded-lg shadow hover:shadow-lg transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={coin.image}
                    alt={coin.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{coin.name}</p>
                    <p className="text-gray-400 text-sm">{coin.symbol.toUpperCase()}</p>
                  </div>
                </div>

                <p className="text-lg font-bold">
                  ${coin.current_price.toLocaleString()}
                </p>
                <p
                  className={`text-sm font-medium ${
                    coin.price_change_percentage_24h >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {coin.price_change_percentage_24h.toFixed(2)}%
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
