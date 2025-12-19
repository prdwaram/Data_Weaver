# Design Document

## Overview

The Stock Market vs. Cryptocurrency Price Tracker is a client-side web application that fetches and visualizes real-time data from financial APIs. The application will use vanilla JavaScript for simplicity and Chart.js for visualizations. Data will be fetched from free public APIs (Alpha Vantage for stocks and CoinGecko for cryptocurrencies) and stored in browser memory for historical tracking.

The architecture follows a modular approach with clear separation between data fetching, state management, visualization, and UI components. The application will be fully responsive and handle API limitations gracefully.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     User Interface                       │
│  (HTML/CSS - Controls, Charts, Asset Pair Panels)      │
└────────────────┬────────────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────────────┐
│                  Application Layer                       │
│  - Dashboard Controller                                  │
│  - State Manager                                         │
│  - Event Handlers                                        │
└────────┬───────────────────────────┬────────────────────┘
         │                           │
┌────────▼──────────┐      ┌────────▼──────────────┐
│   Data Services   │      │  Visualization Layer  │
│  - Stock API      │      │  - Chart.js Wrapper   │
│  - Crypto API     │      │  - Chart Updates      │
│  - Rate Limiter   │      └───────────────────────┘
└───────────────────┘
```

### Component Responsibilities

1. **Dashboard Controller**: Orchestrates data fetching, state updates, and UI rendering
2. **State Manager**: Maintains application state including asset pairs, historical data, and UI state
3. **Data Services**: Handle API communication with error handling and rate limiting
4. **Visualization Layer**: Manages Chart.js instances and updates
5. **UI Components**: Render controls, asset pair panels, and status indicators

## Components and Interfaces

### 1. State Manager

```javascript
class StateManager {
  constructor()
  getAssetPairs(): AssetPair[]
  addAssetPair(stock: string, crypto: string): void
  removeAssetPair(id: string): void
  updatePriceData(pairId: string, data: PriceData): void
  getHistoricalData(pairId: string): HistoricalData[]
  pruneOldData(): void
}
```

### 2. Stock API Service

```javascript
class StockAPIService {
  constructor(apiKey: string)
  fetchStockPrice(symbol: string): Promise<StockData>
  validateSymbol(symbol: string): boolean
  isRateLimited(): boolean
}
```

### 3. Crypto API Service

```javascript
class CryptoAPIService {
  fetchCryptoPrice(symbol: string): Promise<CryptoData>
  validateSymbol(symbol: string): boolean
  isRateLimited(): boolean
}
```

### 4. Chart Manager

```javascript
class ChartManager {
  createChart(canvasId: string, config: ChartConfig): Chart
  updateChart(chartId: string, data: ChartData): void
  destroyChart(chartId: string): void
}
```

### 5. Correlation Calculator

```javascript
class CorrelationCalculator {
  calculate(stockPrices: number[], cryptoPrices: number[]): number
  getCorrelationDescription(value: number): string
}
```

### 6. Dashboard Controller

```javascript
class DashboardController {
  constructor(stateManager, stockAPI, cryptoAPI, chartManager)
  initialize(): void
  addAssetPair(stock: string, crypto: string): void
  removeAssetPair(id: string): void
  refreshData(pairId?: string): Promise<void>
  handleError(error: Error): void
}
```

## Data Models

### AssetPair

```javascript
{
  id: string,              // Unique identifier
  stockSymbol: string,     // e.g., "AAPL"
  cryptoSymbol: string,    // e.g., "bitcoin"
  stockData: StockData,
  cryptoData: CryptoData,
  historicalData: HistoricalData[],
  chartId: string,
  lastUpdated: Date,
  isRefreshing: boolean
}
```

### StockData

```javascript
{
  symbol: string,
  price: number,
  change: number,
  changePercent: number,
  timestamp: Date
}
```

### CryptoData

```javascript
{
  symbol: string,
  price: number,
  change: number,
  changePercent: number,
  timestamp: Date
}
```

### HistoricalData

```javascript
{
  timestamp: Date,
  stockPrice: number,
  cryptoPrice: number
}
```

### ChartConfig

```javascript
{
  type: 'line',
  labels: Date[],
  datasets: [{
    label: string,
    data: number[],
    borderColor: string,
    backgroundColor: string
  }]
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Asset data display completeness
*For any* asset data (stock or crypto), when displayed, the rendered output should contain the symbol, price, and change percentage.
**Validates: Requirements 1.3, 1.4**

### Property 2: Error messages identify failed service
*For any* API service that fails, the error message displayed should contain the name of that specific service.
**Validates: Requirements 1.5**

### Property 3: Chart creation for asset data
*For any* valid asset price data array, rendering should create a chart instance for that data.
**Validates: Requirements 2.1, 2.2**

### Property 4: Time scale consistency
*For any* two datasets displayed together, their time axis labels should be identical.
**Validates: Requirements 2.3**

### Property 5: Distinct asset colors
*For any* chart configuration with both stock and crypto data, the colors assigned to stock and crypto datasets should be different.
**Validates: Requirements 2.4**

### Property 6: Chart dimension responsiveness
*For any* viewport size change, chart dimensions should update to match the new container size.
**Validates: Requirements 2.5**

### Property 7: Refresh triggers data fetch
*For any* refresh operation, both stock and crypto API fetch functions should be called.
**Validates: Requirements 3.1**

### Property 8: Loading indicator during refresh
*For any* refresh operation in progress, the loading indicator state should be true.
**Validates: Requirements 3.2**

### Property 9: Visualization updates with new data
*For any* data update, the chart should reflect the new data values.
**Validates: Requirements 3.3**

### Property 10: Refresh idempotence
*For any* refresh operation already in progress, subsequent refresh calls should not create duplicate API requests.
**Validates: Requirements 3.4**

### Property 11: Loading indicator cleared on completion
*For any* completed refresh operation, the loading indicator state should be false.
**Validates: Requirements 3.5**

### Property 12: Symbol input triggers fetch
*For any* valid asset symbol entered, the corresponding API fetch function should be called with that symbol.
**Validates: Requirements 4.1, 4.2**

### Property 13: Invalid symbol validation
*For any* invalid asset symbol input, a validation message should be displayed.
**Validates: Requirements 4.3, 4.4**

### Property 14: Valid input updates display
*For any* valid asset pair submission, all display elements should reflect the new asset pair data.
**Validates: Requirements 4.5**

### Property 15: Correlation calculation with sufficient data
*For any* two price data arrays with at least 2 elements each, a correlation metric should be calculated.
**Validates: Requirements 5.1**

### Property 16: Correlation display includes value and explanation
*For any* calculated correlation, the display should contain both the numerical value and a text explanation.
**Validates: Requirements 5.2**

### Property 17: Correlation sign matches message
*For any* correlation value, the sign (positive/negative) should match the relationship described in the message (move together/opposite directions).
**Validates: Requirements 5.3, 5.4**

### Property 18: Viewport-appropriate layout
*For any* viewport width, the layout should match the expected configuration (vertical for mobile widths < 768px, grid for desktop widths >= 768px).
**Validates: Requirements 6.1, 6.2**

### Property 19: Data preservation during resize
*For any* screen resize operation, all asset pair data should remain unchanged.
**Validates: Requirements 6.3**

### Property 20: Touch event handling
*For any* touch input event, appropriate touch handlers should be invoked.
**Validates: Requirements 6.4**

### Property 21: Stored data includes timestamp
*For any* fetched data point, the stored object should contain a timestamp field.
**Validates: Requirements 7.1**

### Property 22: Chronological data ordering
*For any* array of historical data points, they should be sorted in ascending order by timestamp.
**Validates: Requirements 7.2**

### Property 23: Old data pruning
*For any* historical data array, data points older than 24 hours should be removed.
**Validates: Requirements 7.3**

### Property 24: Timestamp display in historical data
*For any* displayed historical data point, the rendered output should include the timestamp.
**Validates: Requirements 7.4**

### Property 25: Percentage change calculation
*For any* two consecutive data points, the percentage change should be calculated as ((new - old) / old) * 100.
**Validates: Requirements 8.1**

### Property 26: Change indicator styling matches value
*For any* percentage change value, the styling (color and indicator direction) should match the sign: positive = green + up, negative = red + down, zero = neutral.
**Validates: Requirements 8.2, 8.3, 8.4**

### Property 27: Rate limit error messaging
*For any* API rate limit error, a message indicating the rate limit was reached should be displayed.
**Validates: Requirements 9.1**

### Property 28: Refresh disabled when rate limited
*For any* rate limit condition, the refresh button should be in a disabled state.
**Validates: Requirements 9.2**

### Property 29: Refresh re-enabled after rate limit expiry
*For any* expired rate limit period, the refresh button should be in an enabled state.
**Validates: Requirements 9.3**

### Property 30: Request delay enforcement
*For any* sequence of API requests, the time between consecutive requests should be at least the minimum delay threshold.
**Validates: Requirements 9.4**

### Property 31: Low quota warning
*For any* low API quota condition, a warning message should be displayed before making additional requests.
**Validates: Requirements 9.5**

### Property 32: Asset pair addition creates section
*For any* valid asset pair addition, a new tracking section should be created in the UI.
**Validates: Requirements 10.1**

### Property 33: Separate panels for each pair
*For any* number of tracked asset pairs, each pair should have a distinct panel element.
**Validates: Requirements 10.2**

### Property 34: Asset pair removal cleanup
*For any* removed asset pair, its associated data and visualization elements should no longer exist.
**Validates: Requirements 10.3**

### Property 35: Independent refresh cycles
*For any* asset pair refresh operation, other tracked pairs' data should remain unchanged.
**Validates: Requirements 10.4**

### Property 36: Maximum pair limit enforcement
*For any* state with five tracked pairs, attempting to add another pair should be prevented and display a limit message.
**Validates: Requirements 10.5**

## Error Handling

### API Errors

1. **Network Failures**: Display user-friendly error messages and retry logic with exponential backoff
2. **Invalid Responses**: Validate API response structure and handle malformed data gracefully
3. **Rate Limiting**: Track API usage and implement client-side rate limiting with user feedback
4. **Timeout Handling**: Set reasonable timeout values (10 seconds) and provide timeout error messages

### User Input Errors

1. **Invalid Symbols**: Validate stock and crypto symbols against known patterns before API calls
2. **Empty Inputs**: Prevent submission of empty or whitespace-only inputs
3. **Duplicate Pairs**: Check for existing pairs before adding to prevent duplicates

### State Errors

1. **Concurrent Operations**: Use flags to prevent race conditions during refresh operations
2. **Data Corruption**: Validate data structure before storing in state
3. **Storage Limits**: Handle browser storage quota exceeded errors

## Testing Strategy

### Unit Testing

The application will use **Vitest** as the testing framework for unit tests. Unit tests will focus on:

1. **Data Service Functions**: Test API call construction, response parsing, and error handling
2. **State Management**: Test state updates, data storage, and retrieval operations
3. **Calculation Functions**: Test correlation calculations, percentage change calculations
4. **Validation Functions**: Test symbol validation, input sanitization
5. **Edge Cases**: Test empty data arrays, single data points, boundary conditions

Example unit test structure:
```javascript
describe('CorrelationCalculator', () => {
  test('calculates correlation for valid data arrays', () => {
    const calc = new CorrelationCalculator();
    const result = calc.calculate([1, 2, 3], [2, 4, 6]);
    expect(result).toBeCloseTo(1.0);
  });
  
  test('handles empty arrays gracefully', () => {
    const calc = new CorrelationCalculator();
    const result = calc.calculate([], []);
    expect(result).toBe(null);
  });
});
```

### Property-Based Testing

The application will use **fast-check** as the property-based testing library. Property-based tests will verify universal properties across many randomly generated inputs.

**Configuration**:
- Each property test MUST run a minimum of 100 iterations
- Each property test MUST be tagged with a comment referencing the design document property
- Tag format: `// Feature: data-mashup-dashboard, Property {number}: {property_text}`
- Each correctness property MUST be implemented by a SINGLE property-based test

Example property test structure:
```javascript
import fc from 'fast-check';

test('Property 1: Asset data display completeness', () => {
  // Feature: data-mashup-dashboard, Property 1: Asset data display completeness
  fc.assert(
    fc.property(
      fc.record({
        symbol: fc.string({ minLength: 1 }),
        price: fc.float({ min: 0.01 }),
        changePercent: fc.float({ min: -100, max: 1000 })
      }),
      (assetData) => {
        const rendered = renderAssetData(assetData);
        return rendered.includes(assetData.symbol) &&
               rendered.includes(assetData.price.toString()) &&
               rendered.includes(assetData.changePercent.toString());
      }
    ),
    { numRuns: 100 }
  );
});
```

### Integration Testing

Integration tests will verify:
1. End-to-end data flow from API fetch to chart rendering
2. Multi-component interactions (state updates triggering UI updates)
3. User workflows (add pair → fetch data → display → refresh)

### Testing Approach

1. **Implementation-First Development**: Implement features before writing corresponding tests
2. **Complementary Coverage**: Unit tests catch specific bugs, property tests verify general correctness
3. **Early Validation**: Run tests frequently during development to catch issues early
4. **Realistic Data**: Use actual API response structures in test fixtures

## API Integration

### Stock API: Alpha Vantage

- **Endpoint**: `https://www.alphavantage.co/query`
- **Function**: `GLOBAL_QUOTE`
- **Rate Limit**: 5 requests per minute (free tier)
- **Response Structure**:
```json
{
  "Global Quote": {
    "01. symbol": "AAPL",
    "05. price": "150.25",
    "09. change": "2.50",
    "10. change percent": "1.69%"
  }
}
```

### Crypto API: CoinGecko

- **Endpoint**: `https://api.coingecko.com/api/v3/simple/price`
- **Parameters**: `ids`, `vs_currencies`, `include_24hr_change`
- **Rate Limit**: 10-50 requests per minute (free tier)
- **Response Structure**:
```json
{
  "bitcoin": {
    "usd": 45000,
    "usd_24h_change": 2.5
  }
}
```

### Rate Limiting Strategy

1. Track request timestamps for each API
2. Implement minimum delay between requests (12 seconds for Alpha Vantage, 2 seconds for CoinGecko)
3. Display countdown timer when rate limited
4. Queue requests when limit is reached

## UI/UX Design

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│                    Header & Controls                     │
│  [Stock Symbol] [Crypto Symbol] [Add Pair] [Refresh]   │
└─────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────┐
│                    Asset Pair Panel 1                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Stock Info   │  │ Crypto Info  │  │ Correlation  │  │
│  │ AAPL         │  │ Bitcoin      │  │ +0.75        │  │
│  │ $150.25      │  │ $45,000      │  │ Positive     │  │
│  │ +1.69% ↑     │  │ +2.5% ↑      │  │ relationship │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│  ┌─────────────────────────────────────────────────┐   │
│  │           Combined Price Chart                   │   │
│  │  [Line chart showing both assets over time]     │   │
│  └─────────────────────────────────────────────────┘   │
│  [Remove Pair]                                          │
└─────────────────────────────────────────────────────────┘
```

### Responsive Breakpoints

- **Mobile** (< 768px): Single column, stacked panels
- **Tablet** (768px - 1024px): Two columns
- **Desktop** (> 1024px): Three columns or grid layout

### Color Scheme

- **Stock Data**: Blue (#2196F3)
- **Crypto Data**: Orange (#FF9800)
- **Positive Change**: Green (#4CAF50)
- **Negative Change**: Red (#F44336)
- **Neutral**: Gray (#9E9E9E)
- **Background**: Light gray (#F5F5F5)
- **Text**: Dark gray (#333333)

## Performance Considerations

1. **Debouncing**: Debounce user input to prevent excessive API calls
2. **Caching**: Cache API responses for 30 seconds to reduce redundant requests
3. **Lazy Loading**: Only create charts when data is available
4. **Memory Management**: Limit historical data to 24 hours and prune regularly
5. **Chart Updates**: Use Chart.js update methods instead of destroying and recreating

## Security Considerations

1. **API Keys**: Store API keys in configuration, never in code
2. **Input Sanitization**: Sanitize all user inputs before using in API calls
3. **HTTPS**: Use HTTPS for all API requests
4. **CORS**: Handle CORS appropriately for API requests
5. **Rate Limiting**: Implement client-side rate limiting to prevent abuse

## Future Enhancements

1. **Historical Data Persistence**: Use localStorage to persist data across sessions
2. **Custom Time Ranges**: Allow users to select different time ranges for analysis
3. **Export Functionality**: Export data and charts as CSV or images
4. **Alerts**: Set price alerts for specific thresholds
5. **More Asset Types**: Add support for commodities, forex, etc.
