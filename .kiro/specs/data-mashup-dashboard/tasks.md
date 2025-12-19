# Implementation Plan

- [ ] 1. Set up project structure and dependencies
  - Create HTML structure with semantic elements for dashboard layout
  - Link Chart.js library via CDN for visualizations
  - Set up CSS file with responsive grid system and color scheme
  - Configure basic JavaScript module structure
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 6.1, 6.2_

- [ ] 2. Implement State Manager
  - [ ] 2.1 Create StateManager class with asset pair storage
    - Write StateManager constructor and internal state structure
    - Implement addAssetPair method to add new asset pairs with unique IDs
    - Implement removeAssetPair method to delete pairs by ID
    - Implement getAssetPairs method to retrieve all tracked pairs
    - _Requirements: 10.1, 10.3_

  - [ ]* 2.2 Write property test for asset pair management
    - **Property 32: Asset pair addition creates section**
    - **Validates: Requirements 10.1**

  - [ ] 2.3 Implement historical data storage and retrieval
    - Write updatePriceData method to store price data with timestamps
    - Implement getHistoricalData method to retrieve data for a specific pair
    - Write pruneOldData method to remove data older than 24 hours
    - _Requirements: 7.1, 7.2, 7.3_

  - [ ]* 2.4 Write property test for data storage
    - **Property 21: Stored data includes timestamp**
    - **Validates: Requirements 7.1**

  - [ ]* 2.5 Write property test for chronological ordering
    - **Property 22: Chronological data ordering**
    - **Validates: Requirements 7.2**

  - [ ]* 2.6 Write property test for old data pruning
    - **Property 23: Old data pruning**
    - **Validates: Requirements 7.3**

- [ ] 3. Implement API Services
  - [ ] 3.1 Create StockAPIService class
    - Write constructor with API key configuration
    - Implement fetchStockPrice method with Alpha Vantage API integration
    - Add response parsing to extract symbol, price, change, and changePercent
    - Implement validateSymbol method for stock symbol validation
    - Add error handling for network failures and invalid responses
    - _Requirements: 1.1, 4.1, 4.3_

  - [ ]* 3.2 Write property test for stock symbol validation
    - **Property 13: Invalid symbol validation**
    - **Validates: Requirements 4.3**

  - [ ] 3.3 Create CryptoAPIService class
    - Write constructor for CoinGecko API configuration
    - Implement fetchCryptoPrice method with CoinGecko API integration
    - Add response parsing to extract price and 24h change data
    - Implement validateSymbol method for crypto symbol validation
    - Add error handling for API failures
    - _Requirements: 1.2, 4.2, 4.4_

  - [ ]* 3.4 Write property test for crypto symbol validation
    - **Property 13: Invalid symbol validation**
    - **Validates: Requirements 4.4**

  - [ ] 3.5 Implement rate limiting logic
    - Create RateLimiter class to track request timestamps
    - Implement isRateLimited method to check if requests are allowed
    - Add getTimeUntilNextRequest method for countdown display
    - Write request delay enforcement (12s for stocks, 2s for crypto)
    - _Requirements: 9.1, 9.2, 9.3, 9.4_

  - [ ]* 3.6 Write property test for rate limit enforcement
    - **Property 30: Request delay enforcement**
    - **Validates: Requirements 9.4**

  - [ ]* 3.7 Write unit tests for API services
    - Test API response parsing with mock data
    - Test error handling for various failure scenarios
    - Test rate limiter state transitions
    - _Requirements: 1.1, 1.2, 9.1_

- [ ] 4. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 5. Implement Correlation Calculator
  - [ ] 5.1 Create CorrelationCalculator class
    - Write calculate method implementing Pearson correlation coefficient
    - Implement getCorrelationDescription method to generate explanatory text
    - Add validation for minimum data requirements (at least 2 points)
    - Handle edge cases (empty arrays, single values, insufficient data)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [ ]* 5.2 Write property test for correlation calculation
    - **Property 15: Correlation calculation with sufficient data**
    - **Validates: Requirements 5.1**

  - [ ]* 5.3 Write property test for correlation display
    - **Property 16: Correlation display includes value and explanation**
    - **Validates: Requirements 5.2**

  - [ ]* 5.4 Write property test for correlation sign matching
    - **Property 17: Correlation sign matches message**
    - **Validates: Requirements 5.3, 5.4**

  - [ ]* 5.5 Write unit tests for correlation edge cases
    - Test with perfectly correlated data (result should be 1.0)
    - Test with perfectly anti-correlated data (result should be -1.0)
    - Test with insufficient data (should return null or appropriate message)
    - _Requirements: 5.1, 5.5_

- [ ] 6. Implement Chart Manager
  - [ ] 6.1 Create ChartManager class with Chart.js integration
    - Write createChart method to initialize Chart.js instances
    - Implement updateChart method to update existing charts with new data
    - Add destroyChart method for cleanup when removing pairs
    - Configure chart options (colors, responsive settings, time scales)
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

  - [ ]* 6.2 Write property test for chart creation
    - **Property 3: Chart creation for asset data**
    - **Validates: Requirements 2.1, 2.2**

  - [ ]* 6.3 Write property test for distinct colors
    - **Property 5: Distinct asset colors**
    - **Validates: Requirements 2.4**

  - [ ]* 6.4 Write property test for time scale consistency
    - **Property 4: Time scale consistency**
    - **Validates: Requirements 2.3**

  - [ ]* 6.5 Write unit tests for chart operations
    - Test chart creation with valid data
    - Test chart updates with new data points
    - Test chart destruction and cleanup
    - _Requirements: 2.1, 2.2, 3.3_

- [ ] 7. Implement UI rendering functions
  - [ ] 7.1 Create asset pair panel rendering
    - Write renderAssetPair function to create panel HTML structure
    - Implement renderStockInfo to display stock data with formatting
    - Implement renderCryptoInfo to display crypto data with formatting
    - Add renderCorrelation to display correlation value and explanation
    - _Requirements: 1.3, 1.4, 5.2_

  - [ ]* 7.2 Write property test for asset data display
    - **Property 1: Asset data display completeness**
    - **Validates: Requirements 1.3, 1.4**

  - [ ]* 7.3 Write property test for timestamp display
    - **Property 24: Timestamp display in historical data**
    - **Validates: Requirements 7.4**

  - [ ] 7.4 Implement percentage change indicators
    - Write renderChangeIndicator function with color and arrow logic
    - Implement calculatePercentageChange utility function
    - Add styling classes for positive (green/up), negative (red/down), zero (neutral)
    - Handle edge case when no previous data exists
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [ ]* 7.5 Write property test for percentage change calculation
    - **Property 25: Percentage change calculation**
    - **Validates: Requirements 8.1**

  - [ ]* 7.6 Write property test for change indicator styling
    - **Property 26: Change indicator styling matches value**
    - **Validates: Requirements 8.2, 8.3, 8.4**

  - [ ] 7.7 Create error message display functions
    - Write renderError function to display user-friendly error messages
    - Implement renderValidationMessage for input validation errors
    - Add renderRateLimitMessage with countdown timer
    - _Requirements: 1.5, 4.3, 4.4, 9.1_

  - [ ]* 7.8 Write property test for error message identification
    - **Property 2: Error messages identify failed service**
    - **Validates: Requirements 1.5**

- [ ] 8. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 9. Implement Dashboard Controller
  - [ ] 9.1 Create DashboardController class
    - Write constructor to initialize all services and state manager
    - Implement initialize method to set up event listeners and load initial state
    - Add handleAddAssetPair method to process new pair additions
    - Add handleRemoveAssetPair method to process pair removals
    - _Requirements: 1.1, 1.2, 10.1, 10.3_

  - [ ]* 9.2 Write property test for pair addition
    - **Property 32: Asset pair addition creates section**
    - **Validates: Requirements 10.1**

  - [ ]* 9.3 Write property test for pair removal
    - **Property 34: Asset pair removal cleanup**
    - **Validates: Requirements 10.3**

  - [ ] 9.4 Implement refresh functionality
    - Write refreshData method to fetch updated data for one or all pairs
    - Add loading state management (show/hide loading indicators)
    - Implement duplicate request prevention with isRefreshing flag
    - Add error handling and user feedback for failed refreshes
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

  - [ ]* 9.5 Write property test for refresh triggers fetch
    - **Property 7: Refresh triggers data fetch**
    - **Validates: Requirements 3.1**

  - [ ]* 9.6 Write property test for loading indicator
    - **Property 8: Loading indicator during refresh**
    - **Validates: Requirements 3.2**

  - [ ]* 9.7 Write property test for refresh idempotence
    - **Property 10: Refresh idempotence**
    - **Validates: Requirements 3.4**

  - [ ]* 9.8 Write property test for loading cleared on completion
    - **Property 11: Loading indicator cleared on completion**
    - **Validates: Requirements 3.5**

  - [ ] 9.9 Implement data update and visualization refresh
    - Write updateVisualization method to refresh charts with new data
    - Add updateAllDisplays method to refresh all UI elements
    - Implement automatic data pruning after each update
    - _Requirements: 3.3, 7.3_

  - [ ]* 9.10 Write property test for visualization updates
    - **Property 9: Visualization updates with new data**
    - **Validates: Requirements 3.3**

  - [ ] 9.11 Implement maximum pair limit enforcement
    - Add validation in handleAddAssetPair to check pair count
    - Display limit message when attempting to exceed 5 pairs
    - Disable add button when at maximum capacity
    - _Requirements: 10.5_

  - [ ]* 9.12 Write property test for maximum pair limit
    - **Property 36: Maximum pair limit enforcement**
    - **Validates: Requirements 10.5**

  - [ ]* 9.13 Write property test for independent refresh cycles
    - **Property 35: Independent refresh cycles**
    - **Validates: Requirements 10.4**

- [ ] 10. Implement responsive layout
  - [ ] 10.1 Create responsive CSS with media queries
    - Write mobile styles (< 768px) with vertical stacking
    - Write tablet styles (768px - 1024px) with two-column layout
    - Write desktop styles (> 1024px) with grid layout
    - Add flexbox/grid for flexible panel arrangement
    - _Requirements: 6.1, 6.2, 6.3_

  - [ ]* 10.2 Write property test for viewport-appropriate layout
    - **Property 18: Viewport-appropriate layout**
    - **Validates: Requirements 6.1, 6.2**

  - [ ]* 10.3 Write property test for data preservation during resize
    - **Property 19: Data preservation during resize**
    - **Validates: Requirements 6.3**

  - [ ] 10.4 Implement touch-friendly controls
    - Add touch event listeners for mobile interactions
    - Increase button sizes for touch targets (minimum 44x44px)
    - Add touch feedback with CSS active states
    - _Requirements: 6.4_

  - [ ]* 10.5 Write property test for touch event handling
    - **Property 20: Touch event handling**
    - **Validates: Requirements 6.4**

  - [ ] 10.6 Implement chart responsiveness
    - Add window resize listener to update chart dimensions
    - Configure Chart.js responsive options
    - Test chart rendering at various viewport sizes
    - _Requirements: 2.5_

  - [ ]* 10.7 Write property test for chart dimension responsiveness
    - **Property 6: Chart dimension responsiveness**
    - **Validates: Requirements 2.5**

- [ ] 11. Implement input validation and form handling
  - [ ] 11.1 Create input validation functions
    - Write validateStockSymbol with regex pattern matching
    - Write validateCryptoSymbol with known crypto ID validation
    - Add sanitizeInput to prevent injection attacks
    - Implement real-time validation feedback
    - _Requirements: 4.3, 4.4_

  - [ ]* 11.2 Write property test for symbol input triggers fetch
    - **Property 12: Symbol input triggers fetch**
    - **Validates: Requirements 4.1, 4.2**

  - [ ]* 11.3 Write property test for valid input updates display
    - **Property 14: Valid input updates display**
    - **Validates: Requirements 4.5**

  - [ ] 11.2 Create form submission handler
    - Write handleFormSubmit to process add pair form
    - Add validation before submission
    - Clear form inputs after successful submission
    - Display validation errors inline
    - _Requirements: 4.1, 4.2, 4.5_

- [ ] 12. Implement rate limit UI feedback
  - [ ] 12.1 Create rate limit display components
    - Write renderRateLimitStatus to show current API quota
    - Implement countdown timer for rate limit expiry
    - Add visual indicators (disabled buttons, warning messages)
    - _Requirements: 9.1, 9.2, 9.3, 9.5_

  - [ ]* 12.2 Write property test for rate limit error messaging
    - **Property 27: Rate limit error messaging**
    - **Validates: Requirements 9.1**

  - [ ]* 12.3 Write property test for refresh disabled when rate limited
    - **Property 28: Refresh disabled when rate limited**
    - **Validates: Requirements 9.2**

  - [ ]* 12.4 Write property test for refresh re-enabled after expiry
    - **Property 29: Refresh re-enabled after rate limit expiry**
    - **Validates: Requirements 9.3**

  - [ ]* 12.5 Write property test for low quota warning
    - **Property 31: Low quota warning**
    - **Validates: Requirements 9.5**

- [ ] 13. Implement multi-panel management
  - [ ] 13.1 Create panel container management
    - Write addPanelToContainer to append new asset pair panels
    - Implement removePanelFromContainer for cleanup
    - Add panel reordering or sorting functionality
    - _Requirements: 10.1, 10.2, 10.3_

  - [ ]* 13.2 Write property test for separate panels
    - **Property 33: Separate panels for each pair**
    - **Validates: Requirements 10.2**

  - [ ] 13.2 Wire up remove buttons for each panel
    - Add click handlers to remove buttons
    - Confirm removal with user (optional)
    - Clean up associated charts and data
    - _Requirements: 10.3_

- [ ] 14. Final integration and polish
  - [ ] 14.1 Wire all components together in main app.js
    - Initialize DashboardController on page load
    - Set up global error handlers
    - Add loading state for initial data fetch
    - Test complete user workflows
    - _Requirements: 1.1, 1.2_

  - [ ] 14.2 Add CSS styling and visual polish
    - Apply color scheme (blue for stocks, orange for crypto)
    - Add hover effects and transitions
    - Ensure consistent spacing and typography
    - Add loading spinners and animations
    - _Requirements: 2.4, 8.2, 8.3, 8.4_

  - [ ] 14.3 Test cross-browser compatibility
    - Test in Chrome, Firefox, Safari, Edge
    - Fix any browser-specific issues
    - Ensure Chart.js renders correctly in all browsers
    - _Requirements: 6.1, 6.2_

  - [ ]* 14.4 Write integration tests for complete workflows
    - Test add pair → fetch data → display → refresh workflow
    - Test multiple pairs with independent refresh cycles
    - Test error scenarios and recovery
    - _Requirements: 1.1, 1.2, 3.1, 10.4_

- [ ] 15. Final Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
