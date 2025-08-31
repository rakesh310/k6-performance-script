# Walmart k6 Performance Test

This repository contains a k6 performance testing script for Walmart.com. The script simulates user traffic including visiting the homepage, performing searches, and browsing product pages.

## Files
- `walmart_test.js`: k6 script with scenario configuration.

## Requirements
- [k6](https://k6.io/docs/getting-started/installation/) installed on your system.

## Running the Test
1. Open a terminal in the project directory.
2. Run the script using k6:

```bash
k6 run walmart_test.js
```

The test is configured to:
- Run for 5 minutes
- Generate 50 requests per second (RPS)
- Use 50 virtual users (VUs)

## Metrics and Thresholds
- Tracks errors (`errors` metric) for failed requests.
- 95% of HTTP requests should complete under 2000ms.
- Test fails if more than 10% of requests fail.

## Customization
- Modify `productPages` array to add more product URLs.
- Modify `searchQueries` array to test different search terms.
- Adjust `options` to change load, duration, or VUs.

## License
This project is for educational and testing purposes.

