# Expense Tracker

A full-stack Expense Tracker web application built using:

- React.js (Frontend)
- FastAPI (Backend)
- PostgreSQL (Database)
- SQLAlchemy ORM

## Features

- Add expenses
- Update expenses
- Delete expenses
- Search expenses
- Category-wise expense summary
- Total expense calculation
- PostgreSQL database integration
- REST API using FastAPI

---

# Tech Stack

## Frontend
- React.js
- Axios
- CSS

## Backend
- FastAPI
- SQLAlchemy
- Pydantic

## Database
- PostgreSQL

---

# Project Structure

```bash
backend/
│
├── main.py
├── models.py
├── schemas.py
├── database.py
├── requirements.txt
└── .env

expense-tracker/
│
├── src/
├── public/
├── package.json
└── App.css
````

---

# Backend Setup

## Create virtual environment

```bash
python -m venv venv
```

## Activate virtual environment

### Windows

```bash
venv\\Scripts\\activate
```

### Mac/Linux

```bash
source venv/bin/activate
```

## Install dependencies

```bash
pip install -r requirements.txt
```

## Run FastAPI server

```bash
uvicorn main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

Swagger Docs:

```bash
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

Go inside frontend folder:

```bash
cd expense-tracker
```

Install dependencies:

```bash
npm install
```

Run React app:

```bash
npm start
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# API Endpoints

## Expenses

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| GET    | /expenses      | Get all expenses  |
| GET    | /expenses/{id} | Get expense by ID |
| POST   | /expenses      | Create expense    |
| PUT    | /expenses/{id} | Update expense    |
| DELETE | /expenses/{id} | Delete expense    |

## Summary

| Method | Endpoint          | Description                  |
| ------ | ----------------- | ---------------------------- |
| GET    | /expenses/summary | Category-wise expense totals |

---

# Learning Highlights

This project helped in understanding:

* CRUD Operations
* REST APIs
* SQLAlchemy ORM
* FastAPI Dependency Injection
* React State Management
* Axios API Calls
* PostgreSQL Integration
* Backend + Frontend Communication

---

# Future Improvements

* Pie charts
* Monthly analytics
* Authentication
* Budget limits
* Expense categories
* Export to CSV/PDF

---

# Author

Thrishank Shetty

