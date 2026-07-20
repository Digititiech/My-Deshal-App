# MY DESHAL - Backend Services & ERP Integration

This workspace contains backend scripts, API integration wrappers, webhooks, and Frappe custom app extensions for **MY DESHAL Platform**.

## Architecture & Responsibilities

1. **ERPNext & Frappe Framework Integration**
   - Custom DocTypes definitions and hooks
   - Automated business workflow handlers
   - REST API integration wrappers using `frappe-client`

2. **Custom Python Services & Microservices**
   - Lightweight FastAPI endpoints for specialized integrations
   - Data pipeline & background processing tools

## Directory Structure

```
deshal-backend/
├── app/                  # FastAPI & Python integration services
│   ├── main.py           # Service entrypoint
│   └── api/              # API routers and endpoints
├── frappe_custom/        # Frappe custom scripts & hooks
├── requirements.txt      # Python dependencies
└── README.md             # Workspace documentation
```

## Quick Start

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```
