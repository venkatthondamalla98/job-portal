# Job Portal Application

A full-stack job portal application built with React and Node.js, featuring role-based access for job seekers and HR personnel. The application runs on a single server serving both frontend and backend.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)
![React](https://img.shields.io/badge/react-18.x-blue)

## 🌟 Features

### For Job Seekers (Users)
- Browse available job postings
- Apply for jobs

### For HR/Recruiters
- Post new job listings
- Manage job postings (edit/delete)
- View applications for posted jobs
- Track applicants

### General Features
- Secure authentication & authorization
- Role-based access control
- Responsive Material-UI design
- RESTful API architecture

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Material-UI (MUI)** - Component library
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize ORM** - Database management
- **JWT** - Authentication
- **bcrypt** - Password hashing

### Database
- PostgreSQL

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher)
- [npm](https://www.npmjs.com/)
- [PostgreSQL](https://www.postgresql.org/)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/venkatthondamalla98/job-portal.git
cd job-portal
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install
```

Create a `.env` file in the `server` directory:

```env
PORT=3000
NODE_ENV=production

# Database Configuration
DB_HOST=localhost
DB_USER=your_db_username
DB_PASSWORD=your_db_password
DB_NAME=job_portal_db
DB_DIALECT=postgres

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
```

### 3. Frontend Setup

```bash
# Navigate to client directory
cd ../client

# Install dependencies
npm install
```

Create environment files:

**`.env.development`** (for development):
```env
VITE_API_URL=http://localhost:3000/api
```

**`.env.production`** (for production):
```env
VITE_API_URL=/
```

### 4. Database Setup

Create the database:

**PostgreSQL:**
```bash
psql -U postgres
CREATE DATABASE job_portal_db;
\q
```

The application will automatically create tables on first run using Sequelize.

### 5. Build Frontend

```bash
# From client directory
npm run build

# Copy build files to server
cp -r dist ../server/
```

### 6. Start the Application

```bash
# Navigate to server directory
cd ../server

# Start the server
npm start
# or for development with auto-reload
npm run dev
```

🎉 **Application is now running!**  
Open your browser and visit: **http://localhost:3000**

## 📁 Project Structure

```
job-portal/
├── server/                    # Backend application
│   ├── src/
│   │   ├── routes/
│   │   │   ├── authRoutes.js     # Authentication routes
│   │   │   ├── userRoutes.js     # User/job seeker routes
│   │   │   └── hrRoutes.js       # HR/recruiter routes
│   │   ├── controllers/          # Route controllers
│   │   ├── models/               # Sequelize models
│   │   ├── middleware/           # Custom middleware (auth, etc.)
│   │   ├── database/
│   │   │   └── config/
│   │   │       └── dbConfig.js   # Database configuration
│   │   └── index.js              # Server entry point
│   ├── dist/                     # Built frontend (after build)
│   ├── .env                      # Environment variables
│   └── package.json
│
├── client/                    # Frontend application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ...
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Authentication context
│   │   ├── pages/                # Page components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.development
│   ├── .env.production
│   └── package.json
│
└── README.md
```

## 🔌 API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| POST | `/api/auth/logout` | Logout user | Private |
| GET | `/api/auth/me` | Get current user | Private |

### User Routes (`/api/user`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/user/jobs` | Get all job postings | Private (User) |
| GET | `/api/user/jobs/:id` | Get single job | Private (User) |
| POST | `/api/user/apply/:jobId` | Apply for a job | Private (User) |
| GET | `/api/user/applications` | Get user's applications | Private (User) |

### HR Routes (`/api/hr`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/hr/jobs` | Create job posting | Private (HR) |
| GET | `/api/hr/jobs` | Get HR's job postings | Private (HR) |
| GET | `/api/hr/jobs/:id` | Get single job | Private (HR) |
| PUT | `/api/hr/jobs/:id` | Update job posting | Private (HR) |
| DELETE | `/api/hr/jobs/:id` | Delete job posting | Private (HR) |
| GET | `/api/hr/applications/:jobId` | Get job applications | Private (HR) |

## 🔧 Development Mode

For development, you can run frontend and backend separately:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

Frontend will run on `http://localhost:5173`  
Backend API on `http://localhost:3000`

## 📦 Deployment

### Deploy to Production Server

1. **Build the frontend:**
```bash
cd client
npm run build
cp -r dist ../server/
```

2. **Set environment variables:**
```bash
export NODE_ENV=production
export PORT=3000
export DB_HOST=your_production_db_host
export DB_USER=your_production_db_user
export DB_PASSWORD=your_production_db_password
export DB_NAME=your_production_db_name
export JWT_SECRET=your_production_jwt_secret
```

3. **Start the server:**
```bash
cd server
npm start
```

### Client (.env.development / .env.production)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `/` (production) or `http://localhost:3000/api` (dev) |


## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Venkat Thondamalla**

- GitHub: [@venkatthondamalla98](https://github.com/venkatthondamalla98)
- LinkedIn: [@https://www.linkedin.com/in/venkateswarlu-thondamalla-b88973219/](#)

## 🙏 Acknowledgments

- [React Documentation](https://react.dev/)
- [Express.js](https://expressjs.com/)
- [Material-UI](https://mui.com/)
- [Sequelize](https://sequelize.org/)
- [Vite](https://vitejs.dev/)

⭐ Star this repository if you find it helpful!
