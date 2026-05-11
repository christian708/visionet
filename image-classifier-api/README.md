# Image Classification API

A FastAPI backend that accepts an uploaded image and returns the **top-5 predicted classes** using a pre-trained **ResNet-50** model (trained on ImageNet — 1000 classes).

## How to Run

### 1. Install dependencies
```bash
cd image-classifier-api
pip install -r requirements.txt
```

### 2. Start the server
```bash
python -m uvicorn main:app --reload
```

Server runs at: **http://127.0.0.1:8000**  
Interactive API docs: **http://127.0.0.1:8000/docs**

### 3. Open the frontend
Double-click `index.html` in your browser.

---

## POST /predict

**Request:** `multipart/form-data` with a `file` field (image)

**Response:**
```json
{
  "filename": "cat.jpg",
  "image_size": "640x480",
  "model": "ResNet-50 (ImageNet ILSVRC 2012)",
  "top_predictions": [
    { "rank": 1, "label": "tabby_cat", "confidence": 94.32, "confidence_raw": 0.9432 },
    { "rank": 2, "label": "tiger_cat", "confidence": 3.21,  "confidence_raw": 0.0321 },
    ...
  ]
}
```
