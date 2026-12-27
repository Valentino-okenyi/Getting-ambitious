# Getting-ambitious
See for yourself.

## Storefront

A mobile-friendly shop for small businesses. Customers browse products, fill a cart and send the order to the seller on WhatsApp. It uses plain HTML, CSS and JavaScript, with no dependencies or build step. The shop and products included are sample data.

### Features
- Product search, category filters and price sorting
- Cart with quantities, saved in the browser
- Delivery options with fees
- Checkout form that writes the WhatsApp order message
- Tests for the cart and order logic

### Run it
    npm start      # then open http://localhost:8000
    npm test       # needs Node 18 or newer

`npm start` uses Python 3. Opening `index.html` directly will not work, because browsers block JavaScript modules from local files.

### Make it your own
Edit `js/config.js`:
- `STORE`: shop name, tagline and WhatsApp number (digits with country code)
- `DELIVERY`: delivery options and fees
- `PRODUCTS`: your products, priced in whole naira

### Put it online
On GitHub, go to **Settings > Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.

### Project layout
    index.html          page structure
    css/styles.css      styling
    js/config.js        shop settings and products
    js/cart.js          cart, filter and order logic
    js/app.js           connects the logic to the page
    tests/cart.test.js  tests

### Limits
There is no backend or online payment. Prices are calculated in the browser, so the seller should check each order's total before taking payment.

### Ideas for later
- Product photos
- Admin page and database for products
- Online payment with server-side price checks
