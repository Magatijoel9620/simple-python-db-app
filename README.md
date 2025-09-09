# 🐍 Simple Python + React App with Postgres

A full-stack application built with **Flask (Python)** as the backend, **React + Vite + Tailwind** as the frontend, and **PostgreSQL** as the database.  
This project is containerized with Docker and ready for Kubernetes deployment.

---

## 📂 Project Structure

simple-python-db-app/
│── app/ # Flask backend
│ ├── init.py # create_app() with routes + DB init
│ ├── models.py # SQLAlchemy models (User, Item, etc.)
│ ├── db.py # SQLAlchemy instance
│ └── routes.py (optional) # additional route definitions
│
│── run.py # Entry point for Flask
│── requirements.txt # Python dependencies
│
├── frontend/ # React + Vite + Tailwind frontend
│ ├── public/ # Static assets
│ ├── src/
│ │ ├── App.jsx # Main UI (Items + Users)
│ │ ├── index.css # Tailwind/global styles
│ │ ├── main.jsx # React root
│ │ └── components/ # Reusable UI components
│ ├── package.json # Frontend dependencies
│ ├── vite.config.js # Vite dev config
│ └── tailwind.config.js # Tailwind setup
│
├── docker-compose.yml # Run backend + frontend + DB together
├── Dockerfile # Backend Dockerfile
├── k8s/ # Kubernetes manifests (backend, frontend, db)
└── README.md # This file


---

## 🚀 Features
- **Backend (Flask + SQLAlchemy)**  
  - REST API endpoints for **Users** and **Items**  
  - PostgreSQL or SQLite fallback  
  - JSON responses for easy frontend integration  

- **Frontend (React + Tailwind)**  
  - Modern UI with Tailwind CSS  
  - Manage **Users** and **Items** via API  
  - Dark/light mode ready  

- **Database (Postgres)**  
  - Local DB or via Docker Compose  
  - Auto table creation on startup  

- **Deployment**  
  - Dockerized backend & frontend  
  - Ready-to-use Kubernetes manifests  

---

## ⚙️ Setup Instructions

### 1️⃣ Backend (Flask)

```bash
# Create virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Export database URL (Postgres example)
export DATABASE_URL=postgresql://postgres:example@localhost:5432/appdb

# Run the backend
python run.py

Flask will run at 👉 http://localhost:5000
2️⃣ Frontend (React + Vite)

cd frontend

# Install dependencies
npm install

# Run dev server
npm run dev

Frontend will run at 👉 http://localhost:5173
3️⃣ Run with Docker Compose (Backend + DB)

docker-compose up --build

    Backend → http://localhost:5000

    Postgres → localhost:5432

4️⃣ Kubernetes Deployment

Inside k8s/ you’ll find manifests for:

    backend-deployment.yaml

    frontend-deployment.yaml

    postgres-deployment.yaml

    services for networking

Apply them:

kubectl apply -f k8s/

📡 API Endpoints
Items

    GET /items → List all items

    POST /items → Add new item { "name": "Book", "description": "Novel" }

Users

    GET /users → List all users

    POST /users → Add new user { "name": "Alice" }

🖥️ Production Build (Serve React via Flask)

To serve frontend via Flask (instead of two servers):

cd frontend
npm run build

Copy the build output to Flask:

frontend/dist → app/static/

Then update Flask to serve index.html for /.
✅ Next Steps

    Add authentication (JWT/Flask-Login)

    Improve UI with reusable React components

    CI/CD with GitHub Actions

    Deploy to cloud (AWS/GCP/Render)

👨‍💻 Author

Built with ❤️ by Magati Joel