# {{PROJECT_NAME}}

Generated with **BackQL**.

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Check `.env` file to configure server port and environment settings:
```env
PORT=5000
NODE_ENV=development
```

### 3. Run Development Server
```bash
npm run dev
```

The server will start at `http://localhost:5000`.

## 📁 Project Structure

```text
src/
├── config/        # Environment and DB configuration
├── controllers/   # Route controllers (business logic)
├── middleware/    # Express middleware functions
├── models/        # Database models & schemas
├── routes/        # API endpoint definitions
└── utils/         # Helper functions & utilities
```

## 🔌 Endpoints

- `GET /health` - Health check status
- `GET /api/v1` - Base API router
