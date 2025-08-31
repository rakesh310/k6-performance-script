// walmart_test.js
import http from 'k6/http';
import { check } from 'k6';
import { Rate } from 'k6/metrics';

// Custom metric to track failed requests
export let errorRate = new Rate('errors');

// Sample list of product URLs
const productPages = [
    'https://www.walmart.com/ip/Apple-AirPods-with-Charging-Case/604342441',
    'https://www.walmart.com/ip/Sony-PlayStation-5-Console/363472942',
    'https://www.walmart.com/ip/Samsung-65-Class-4K-UHD-2160p-Smart-LED-TV/546485739',
    'https://www.walmart.com/ip/Dyson-V11-Torque-Drive-Cordless-Vacuum/812180856',
    'https://www.walmart.com/ip/Instant-Pot-Duo-7-in-1-Pressure-Cooker/44358145'
];

export let options = {
    scenarios: {
        constant_request_rate: {
            executor: 'constant-arrival-rate',
            rate: 50,             // 50 requests per second
            timeUnit: '1s',       // per second
            duration: '5m',       // total duration
            preAllocatedVUs: 50,  // number of VUs
            maxVUs: 50,
        },
    },
    thresholds: {
        errors: ['rate<0.1'],
        http_req_duration: ['p(95)<2000'],
    },
};

export default function () {
    // Hit homepage
    let homepageRes = http.get('https://www.walmart.com/');
    check(homepageRes, { 'homepage status is 200': (r) => r.status === 200 }) || errorRate.add(1);

    // Random search query
    const searchQueries = ['laptop', 'headphones', 'tv', 'shoes', 'kitchen'];
    const query = searchQueries[Math.floor(Math.random() * searchQueries.length)];
    let searchRes = http.get(`https://www.walmart.com/search/?query=${query}`);
    check(searchRes, { 'search page status is 200': (r) => r.status === 200 }) || errorRate.add(1);

    // Random product page
    const productUrl = productPages[Math.floor(Math.random() * productPages.length)];
    let productRes = http.get(productUrl);
    check(productRes, { 'product page status is 200': (r) => r.status === 200 }) || errorRate.add(1);
}
