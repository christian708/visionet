# SentiSense — AI Sentiment Analyzer

A web application that uses a pre-trained Machine Learning model (DistilBERT) to analyze the sentiment of any text input.

**Stack:**
- **Backend:** FastAPI + HuggingFace Transformers (DistilBERT)
- **Frontend:** HTML + CSS + Vanilla JavaScript
- **ML Model:** `distilbert-base-uncased-finetuned-sst-2-english` (pre-trained, no training needed)

---

## Project Structure

```
├── backend/
│   ├── main.py            # FastAPI app with /predict endpoint
│   └── requirements.txt   # Python dependencies
├── frontend/
│   └── index.html         # Frontend UI
└── README.md
```

---

## How to Run

### 1. Set Up the Backend

Make sure you have **Python 3.9+** installed.

```bash
# Navigate to the backend folder
cd backend

# (Recommended) Create a virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Start the FastAPI Server

```bash
# From the backend/ folder
uvicorn main:app --reload
```

The server will start at: **http://127.0.0.1:8000**

> **Note:** The first run will download the DistilBERT model (~250MB). This only happens once.

You can verify it's running by visiting: http://127.0.0.1:8000

### 3. Open the Frontend

Simply open `frontend/index.html` in your browser — no server needed for the frontend.

```
Double-click frontend/index.html
```

---

## Usage

1. Type or paste any text into the input box
2. Click **Analyze Sentiment** (or press `Ctrl+Enter`)
3. The result shows:
   - **Label:** POSITIVE 😊 / NEGATIVE 😞 / NEUTRAL 😐
   - **Confidence score** with a visual bar

You can also click the example chips to try pre-loaded sentences.

---

## API Reference

### `POST /predict`

**Request body:**
```json
{
  "text": "I love this product!"
}
```

**Response:**
```json
{
  "label": "POSITIVE",
  "score": 0.9998,
  "text": "I love this product!"
}
```

---

## ML Model

- **Model:** [distilbert-base-uncased-finetuned-sst-2-english](https://huggingface.co/distilbert-base-uncased-finetuned-sst-2-english)
- **Task:** Binary sentiment classification (POSITIVE / NEGATIVE)
- **Source:** HuggingFace Model Hub (downloaded automatically on first run)
