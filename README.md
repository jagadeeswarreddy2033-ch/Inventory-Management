# StockFlow: Beginner-Friendly MERN Stack Inventory Management System

A simple, clean, and highly visual Inventory Management System built using the MERN stack. Designed specifically for college mini-projects, it focuses on beginner-friendly, well-commented code, pure custom CSS, and standard React hooks (`useState` and `useEffect`) without the overhead of Redux, TypeScript, Docker, Tailwind CSS, or JWT authentication.

---

##  Project Folder Structure

```
inventory-management-system/
│
├── backend/
│   ├── models/
│   │   └── Product.js          # Mongoose Schema for Product
│   ├── routes/
│   │   └── productRoutes.js   # Express CRUD router
│   ├── server.js               # Express application and DB connection
│   ├── package.json            # Node backend configuration
│   └── .env                    # Port & MongoDB URI environment variables
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx      # Navigation header with low stock badges
    │   │   ├── ProductForm.jsx # Add / Edit product form (with validation)
    │   │   └── ProductList.jsx # Products table with dynamic searching
    │   ├── pages/
    │   │   └── Home.jsx        # Parent dashboard page managing state & API
    │   ├── css/
    │   │   └── style.css       # Clean, modern custom styling
    │   ├── App.jsx             # Main router and layout orchestrator
    │   └── main.jsx            # React app entry point
    ├── index.html              # Base HTML file (Inter Font loaded)
    ├── package.json            # React frontend configuration
    └── vite.config.js          # Vite compilation settings
```

---

##  Features
1. **Dashboard Stats**: Real-time summary cards displaying Total Products, Total Inventory Value ($), Total Stock Quantity, and count of Low Stock items.
2. **Add Product**: Simple card-based entry form with robust client-side validation (non-empty fields, non-negative numbers).
3. **View All Products**: Modern table listing products with categories, price formatting, and automatic timestamps.
4. **Edit Product**: Inline edit button that pre-fills the form, scroll-focuses on mobile, and updates records directly.
5. **Delete Product**: Quick-action delete button with browser confirmation dialog.
6. **Search Box**: Instant filter that matches products by name as you type.
7. **Low Stock Warnings**: Automatically marks products with quantity < 5 with a custom alert badge on the row, plus a live counter badge in the navbar.
8. **Toast Notifications**: Automatic 4-second success and error banners for all actions.

---

##  Required npm Packages

### Backend Dependencies:
* `express`: Fast minimalist web framework for API routing.
* `mongoose`: MongoDB object modeling tool.
* `cors`: Cross-Origin Resource Sharing middleware.
* `dotenv`: Environment variable loader.
* `nodemon` *(Dev Dependency)*: Automatic server reload tool.

### Frontend Dependencies:
* `react` & `react-dom`: Standard user interface build blocks.
* `axios`: HTTP client for calling APIs.
* `react-router-dom`: Standard single page navigation wrapper.
* `vite` & `@vitejs/plugin-react` *(Dev Dependencies)*: Ultra-fast build toolchain.

---

##  Installation & Setup Steps

### Prerequisites:
* Ensure **Node.js** (v16+) is installed on your computer.
* Ensure **MongoDB Server** is running locally (`mongodb://localhost:27017`) or have a **MongoDB Atlas URI** ready.

### Step 1: Clone or Copy the Files
Create the directory structure exactly as shown in the folder diagram and copy each file's code into its respective location.

### Step 2: Configure the Backend Environment
Create a file named `.env` in the `backend/` directory and input the variables:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/inventory_db
```

### Step 3: Install Backend Dependencies
Open your terminal, navigate to the `backend` folder, and install the modules:
```bash
cd backend
npm install
```

### Step 4: Install Frontend Dependencies
Open a second terminal, navigate to the `frontend` folder, and install the modules:
```bash
cd frontend
npm install
```

---

##  Running the Application

### 1. Start the Backend Server
From the `backend` directory, run:
```bash
npm run dev
```
*Expected Output:*
> `Successfully connected to MongoDB database`
> `Server is running on port 5000`
> `API URL: http://localhost:5000/products`

### 2. Start the Frontend React App
From the `frontend` directory, run:
```bash
npm run dev
```
*Expected Output:*
> `  VITE v5.2.0  ready in 200 ms`
> `  ➜  Local:   http://localhost:5173/`

### 3. Open in Browser
Visit **`http://localhost:5173/`** to interact with the application.

---

##  Sample MongoDB Document
When you insert a product, MongoDB creates a document in the `products` collection. Here is a sample representation:

```json
{
  "_id": "6696720fbc892a001a1bcdef",
  "name": "Bluetooth Headphones",
  "category": "Electronics",
  "price": 89.99,
  "quantity": 12,
  "createdAt": "2026-07-16T10:04:12.435Z",
  "updatedAt": "2026-07-16T10:05:01.121Z",
  "__v": 0
}
```
If the quantity decreases below `5`, the status in the frontend changes to ** Low Stock (X)**.
