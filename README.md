# Product Inventory Manager (MERN)

A modern full-stack web application designed for managing a product inventory. Built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with a responsive and premium design.

---

## 🚀 Features

- **Full CRUD Functionality**: Create, read, update, and delete products seamlessly.
- **Dynamic Stats Dashboard**: Real-time cards displaying total products, average price, and in-stock ratio.
- **Search & Filters**: Search products by title/description and filter by categories (Electronics, Accessories, Audio, Furniture, General).
- **Data Seeding**: A quick option to populate the database with starter sample data.
- **Modern & Responsive UI**: Styled with clean CSS, rich gradients, hover animations, glassmorphism-inspired components, and toast notifications.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite), CSS3, Lucide Icons.
- **Backend**: Node.js, Express.js, Mongoose.
- **Database**: MongoDB (Local or Atlas).

---

## 💻 Getting Started

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (Local instance or MongoDB Atlas URI)

---

### Setup Instructions

#### 1. Clone the Repository
```bash
git clone https://github.com/darsh-1216/mern-crud-inventory.git
cd mern-crud-inventory
```

#### 2. Backend Setup
Navigate to the backend directory, install the required packages, configure the environment variables, and start the server:

```bash
# Go to backend folder
cd backend

# Install dependencies
npm install

# Create a .env file and add the following:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_simple_task

# Start the backend server
node server.js
```
The server will start running at `http://localhost:5000`.

#### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, install packages, and start the Vite dev server:

```bash
# Go to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React development server
npm run dev
```
The application will be running locally at the URL shown in the console (usually `http://localhost:5173`).

---

## 📂 Project Structure

```text
mern-crud-inventory/
├── backend/
│   ├── .env               # Port and DB connection string (ignored by git)
│   ├── .env.example       # Example environment variables
│   ├── .gitignore         # Backend git ignore
│   ├── package.json       # Backend configuration and packages
│   └── server.js          # Express app server, DB schema, and endpoints
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProductCard.jsx   # Individual product card UI component
│   │   ├── App.jsx        # Main application layout, state, and form
│   │   ├── index.css      # Core responsive styles & color system
│   │   └── main.jsx       # Entry point
│   ├── index.html         # HTML Document structure
│   ├── package.json       # React configuration and packages
│   └── vite.config.js     # Vite configuration file
├── .gitignore             # Git ignore definitions
└── README.md              # This file
```

---

## 🚀 Deployment

### Deploy to Render (Free)

This project is configured for easy deployment on Render using MongoDB Atlas.

#### 1. Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new cluster (free tier)
3. Create a database user with username and password
4. Whitelist all IP addresses (0.0.0.0/0) for simplicity
5. Get your connection string from the "Connect" button
6. Replace `<password>` with your actual password in the connection string

#### 2. Deploy Backend on Render

1. Push your code to GitHub
2. Go to [Render](https://render.com) and create a free account
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Add Environment Variables:
   - `NODE_ENV`: `production`
   - `PORT`: `5000`
   - `MONGO_URI`: Your MongoDB Atlas connection string
7. Click "Deploy Web Service"

#### 3. Build Frontend

The backend is configured to build and serve the frontend automatically. The build script in `backend/package.json` will:
- Navigate to the frontend directory
- Install frontend dependencies
- Build the React app for production

The built frontend will be served from the backend's `/` route in production.

#### 4. Access Your App

Once deployed, your app will be available at `https://your-app-name.onrender.com`

---

## 🔧 Environment Variables

Create a `.env` file in the `backend` directory with:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/mern_inventory?retryWrites=true&w=majority
```

For local development, you can use a local MongoDB instance:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_simple_task
```

