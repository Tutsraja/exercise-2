```markdown
# Responsive Shopping Cart Web Application (Bootstrap 5)

A responsive, mobile-first multi-page **Shopping Cart Web Application** built with **HTML5**, **CSS3**, **Bootstrap 5.3.3**, and **vanilla JavaScript** using `localStorage`. It converts the standard CSS shopping cart application into a Bootstrap-powered layout featuring **Registration**, **Login**, a **Product Catalog**, and a **Shopping Cart** with checkout functionality.

---

## Features

- **User Registration (`register.html`)**: Centered Bootstrap card layout with styled form controls (`form-control`) to register name, email, and password in `localStorage`.
- **User Login (`index.html`)**: Authenticates users against registered `localStorage` credentials and redirects to the product catalog on success.
- **Responsive Navbar (`catalog.html`)**: Collapsible dark Bootstrap navigation bar (`navbar-expand-lg`) with links to Home, My Cart, and a Logout button.
- **Product Catalog (`catalog.html`)**: Displays products (`Laptop`, `Mobile`, `Headphones`, `Smart Watch`) using Bootstrap **Cards** and the **12-column Grid System** (`col-12 col-sm-6 col-lg-3`) with prices in Rupees (`₹`).
- **Shopping Cart (`cart.html`)**: Automatically renders added items from `localStorage` with flexbox alignment (`d-flex justify-content-between`), calculates the total amount, allows removing individual items, and supports checkout.
- **Zero-Build Setup**: Loads Bootstrap 5.3.3 CSS and JS Bundle via CDN—no Node.js or build tools required.

---

## Tech Stack

- **HTML5** – Multi-page semantic structure and forms
- **Bootstrap 5.3.3** – Responsive grid system, navbar, cards, forms, buttons, and utility classes (via jsDelivr CDN)
- **CSS3** – Minimal custom overrides (`style.css`)
- **JavaScript (ES6 & Web Storage API)** – Registration, login, cart state management, and checkout (`script.js`)

---

## Project Structure

```text
ShoppingCartBootstrap/
├── index.html      # Login page
├── register.html   # User registration page
├── catalog.html    # Product catalog page (Bootstrap Navbar, Grid & Cards)
├── cart.html       # Shopping cart & checkout page
├── style.css       # Additional custom CSS styling
├── script.js       # Registration, login, cart & checkout logic
└── README.md       # Project documentation

```

---

## Getting Started

1. **Clone the repository**
```bash
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
cd ShoppingCartBootstrap

```


2. **Open in browser**
* Open `register.html` in Google Chrome (or use the **Live Server** extension in Visual Studio Code).
* Register a new user with your name, email, and password.
* Log in using `index.html`.
* Browse the **Product Catalog**, add items to your cart, and open **My Cart** to manage items or place an order.
* Resize the browser window to test the responsive Bootstrap grid and collapsible navbar.



---

## License

This project is open for educational and personal use.

```

```
