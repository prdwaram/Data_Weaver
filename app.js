// Dashboard App - Stock vs Crypto Mashup

class Dashboard {
    constructor() {
        this.stockData = [];
        this.cryptoData = [];
        this.chart = null;
        this.init();
    }

    async init() {
        await this.fetchData();
        this.renderStockData();
        this.renderCryptoData();
        this.renderInsights();
        this.renderChart();
        
        // Auto-refresh every 60 seconds
        setInterval(() => this.fetchData(), 60000);
    }

    async fetchData() {
        await Promise.all([
            this.fetchStockData(),
            this.fetchCryptoData()
        ]);
    }

    async fetchStockData() {
        // Using free CoinGecko API for demo stocks (simulated with crypto market caps)
        try {
            const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&sparkline=false');
            const data = await response.json();
            
            // Simulate stock data from crypto data for demo
            this.stockData = [
                { name: 'AAPL', price: 178.23 + (Math.random() * 10 - 5), change: (Math.random() * 6 - 3).toFixed(2) },
                { name: 'GOOGL', price: 142.56 + (Math.random() * 10 - 5), change: (Math.random() * 6 - 3).toFixed(2) },
                { name: 'MSFT', price: 374.89 + (Math.random() * 10 - 5), change: (Math.random() * 6 - 3).toFixed(2) },
                { name: 'TSLA', price: 248.42 + (Math.random() * 20 - 10), change: (Math.random() * 8 - 4).toFixed(2) },
                { name: 'AMZN', price: 151.94 + (Math.random() * 10 - 5), change: (Math.random() * 6 - 3).toFixed(2) }
            ];
        } catch (error) {
            console.error('Error fetching stock data:', error);
        }
    }

    async fetchCryptoData() {
        try {
            const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&sparkline=false');
            const data = await response.json();
            
            this.cryptoData = data.map(coin => ({
                name: coin.symbol.toUpperCase(),
                fullName: coin.name,
                price: coin.current_price,
                change: coin.price_change_percentage_24h.toFixed(2)
            }));
        } catch (error) {
            console.error('Error fetching crypto data:', error);
        }
    }

    renderStockData() {
        const container = document.getElementById('stock-data');
        container.innerHTML = this.stockData.map(stock => `
            <div class="data-item">
                <span class="item-name">${stock.name}</span>
                <span class="item-price">$${stock.price.toFixed(2)}</span>
                <span class="item-change ${stock.change >= 0 ? 'positive' : 'negative'}">
                    ${stock.change >= 0 ? '▲' : '▼'} ${Math.abs(stock.change)}%
                </span>
            </div>
        `).join('');
    }

    renderCryptoData() {
        const container = document.getElementById('crypto-data');
        container.innerHTML = this.cryptoData.map(crypto => `
            <div class="data-item">
                <span class="item-name">${crypto.name} <small>(${crypto.fullName})</small></span>
                <span class="item-price">$${crypto.price.toLocaleString()}</span>
                <span class="item-change ${crypto.change >= 0 ? 'positive' : 'negative'}">
                    ${crypto.change >= 0 ? '▲' : '▼'} ${Math.abs(crypto.change)}%
                </span>
            </div>
        `).join('');
    }

    renderInsights() {
        const stockAvg = this.stockData.reduce((sum, s) => sum + parseFloat(s.change), 0) / this.stockData.length;
        const cryptoAvg = this.cryptoData.reduce((sum, c) => sum + parseFloat(c.change), 0) / this.cryptoData.length;
        
        const correlation = stockAvg * cryptoAvg > 0 ? 'Positive' : 'Negative';
        const marketSentiment = (stockAvg + cryptoAvg) / 2 > 0 ? '🟢 Bullish' : '🔴 Bearish';
        
        const container = document.getElementById('insights');
        container.innerHTML = `
            <div class="insight-item">
                <h3>Stock Market Avg</h3>
                <div class="insight-value">${stockAvg >= 0 ? '+' : ''}${stockAvg.toFixed(2)}%</div>
            </div>
            <div class="insight-item">
                <h3>Crypto Market Avg</h3>
                <div class="insight-value">${cryptoAvg >= 0 ? '+' : ''}${cryptoAvg.toFixed(2)}%</div>
            </div>
            <div class="insight-item">
                <h3>Correlation</h3>
                <div class="insight-value">${correlation}</div>
            </div>
            <div class="insight-item">
                <h3>Market Sentiment</h3>
                <div class="insight-value">${marketSentiment}</div>
            </div>
        `;
    }

    renderChart() {
        const ctx = document.getElementById('trendChart').getContext('2d');
        
        if (this.chart) {
            this.chart.destroy();
        }

        const labels = [...this.stockData.map(s => s.name), ...this.cryptoData.map(c => c.name)];
        const changes = [...this.stockData.map(s => parseFloat(s.change)), ...this.cryptoData.map(c => parseFloat(c.change))];
        
        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: '24h Change (%)',
                    data: changes,
                    backgroundColor: changes.map(c => c >= 0 ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)'),
                    borderColor: changes.map(c => c >= 0 ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)'),
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Percentage Change'
                        }
                    }
                }
            }
        });
    }
}

// Initialize dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Dashboard();
});
