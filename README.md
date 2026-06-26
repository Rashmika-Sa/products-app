
Readme · MD
# Products App

App Video link - `https://drive.google.com/file/d/1jXVuNCU3lWlcN2_sBrnwbb0BhXLj5771/view?usp=sharing`
A React application that fetches and displays a product listing from the DummyJSON API, built with Vite.

 
## Overview
 
This project was built as a practical assessment task. It demonstrates core React concepts including data fetching with the Fetch API, async state management, and conditional rendering across three UI states: loading, error, and success.
 
## Tech Stack
 
- React 18
- Vite
- JavaScript (ES6+)
- DummyJSON API
## Features
 
- Fetches live product data from `https://dummyjson.com/products`
- Three distinct UI states: loading, error, and success
- Displays product thumbnail and title for each item
- Clean component structure using hooks
## Getting Started
 
### Prerequisites
 
- Node.js v18 or higher
- npm
### Installation
 
1. Clone the repository
```bash
git clone https://github.com/Rashmika-Sa/products-app.git
cd products-app
```
 
2. Install dependencies
```bash
npm install
```
 
3. Start the development server
```bash
npm run dev
```
 
4. Open your browser and go to `http://localhost:5173`
## Project Structure
 
```
products-app/
├── public/
├── src/
│   ├── App.jsx        # Main component with fetch logic and UI states
│   └── main.jsx       # React entry point
├── index.html
├── package.json
└── vite.config.js
```
 
## How It Works
 
On mount, the `useEffect` hook triggers a fetch request to the DummyJSON products endpoint. While the request is in progress, a loading indicator is shown. If the request succeeds, the product list is rendered. If it fails, an error message is displayed instead.
 
A simulated delay is applied after a successful fetch to make the loading state visible during development.
 
## API Reference
 
**Endpoint:** `GET https://dummyjson.com/products`
 
Returns a list of 30 products. Each product object includes fields such as `id`, `title`, `thumbnail`, `price`, `category`, and more.
 
Full documentation: [https://dummyjson.com/docs/products](https://dummyjson.com/docs/products)
 