## healthcare-ml-app

A small, production-ready-style MVP that demonstrates a healthcare symptom assistant:

- **Frontend**: React (Vite) + TailwindCSS + React Router + Axios
- **Backend**: Node.js + Express + MongoDB + JWT authentication + PDFKit
- **ML Service**: Python FastAPI + scikit-learn (TF‑IDF + Multinomial Naive Bayes)

### Folder structure

- `frontend/` – React client
- `backend/` – Node/Express API
- `ml-service/` – FastAPI ML microservice

### Sample MongoDB schemas

- **User** (`backend/models/User.js`)
  - `name: string`
  - `email: string (unique, lower-cased)`
  - `passwordHash: string (bcrypt)`
  - `disclaimerAccepted: boolean`
  - `createdAt/updatedAt: Date`
- **SymptomCheck** (`backend/models/SymptomCheck.js`)
  - `userId: ObjectId -> User`
  - `symptomText: string`
  - `condition: string`
  - `confidence: number (0–1)`
  - `advice: string`
  - `createdAt/updatedAt: Date`

### Environment variables

Create a real `.env` file in `backend/` based on:

```bash
cp backend/.env.example backend/.env
```

Then edit:

- **MONGO_URI** – e.g. `mongodb://localhost:27017/healthcare_ml_app`
- **JWT_SECRET** – long, random string
- **PORT** – backend HTTP port (default `5000`)
- **CLIENT_URL** – Vite dev server URL (default `http://localhost:5173`)
- **ML_SERVICE_URL** – ML service predict endpoint (default `http://localhost:8000/predict`)

Do **not** commit real `.env` files or secrets.

### Installation

#### 1) Backend (Node + Express)

```bash
cd backend
npm install
cp .env.example .env
# edit .env with your secrets and connection string
npm run dev
```

The backend will listen on `http://localhost:5000`.

#### 2) ML service (FastAPI + scikit-learn)

Use a Python 3.10+ virtual environment:

```bash
cd ml-service
python -m venv .venv
source .venv/bin/activate  # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r requirements.txt

uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The ML API will be available at `http://localhost:8000/predict`.

#### 3) Frontend (React + Vite + Tailwind)

```bash
cd frontend
npm install
npm run dev -- --host
```

By default the app runs on `http://localhost:5173`.

To configure the backend URL in the frontend, create `frontend/.env` (for Vite):

```bash
VITE_API_BASE_URL=http://localhost:5000/api
```

### Running the complete stack

Start each service in its own terminal:

1. **ML service** (`ml-service/`): `uvicorn main:app --reload --port 8000`
2. **Backend** (`backend/`): `npm run dev`
3. **Frontend** (`frontend/`): `npm run dev`

Then open `http://localhost:5173` in your browser.

### Core API endpoints

- `POST /api/auth/register`
  - Body: `{ "name", "email", "password", "disclaimerAccepted": true }`
  - Returns: `token` (JWT) and `user`
- `POST /api/auth/login`
  - Body: `{ "email", "password" }`
  - Returns: `token` and `user`
- `POST /api/symptoms/check` (protected)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ "text": "symptoms description" }`
  - Forwards text to FastAPI ML service and stores a `SymptomCheck` document.
- `GET /api/symptoms/history` (protected)
  - Returns the current user’s symptom checks ordered by `createdAt desc`.
- `GET /api/symptoms/report/:id` (protected)
  - Streams a PDF report with patient name, symptoms, prediction, confidence, advice, and a strong medical disclaimer.

### Security notes

- Secrets are read only from environment variables (`.env` for local dev).
- CORS is enabled with `CLIENT_URL` restriction and can be further locked down.
- Passwords are never stored in plain text (bcrypt hashing).
- JWT tokens are required for all protected routes.
- Basic input validation is performed for authentication and symptom text length.

