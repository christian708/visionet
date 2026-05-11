# Event-Driven Programming — Image Classification API

A standalone FastAPI backend that accepts an uploaded image and returns **top-5 predicted class labels** using a pre-trained **ResNet-50** model (ImageNet — 1000 classes).

---

## How to Run

### 1. Install dependencies
```bash
cd eventdp-api
pip install -r requirements.txt
```

### 2. Start the server
```bash
python -m uvicorn main:app --reload
```

Server runs at: **http://127.0.0.1:8000**  
Interactive API docs: **http://127.0.0.1:8000/docs**

---

## API Endpoints

### `GET /`
Health check — confirms the API is running.

**Response:**
```json
{
  "status": "running",
  "project": "Event-Driven Programming — Image Classification API",
  "model": "ResNet-50 (ImageNet, 1000 classes)",
  "usage": "POST /predict with an image file (multipart/form-data)",
  "docs": "http://127.0.0.1:8000/docs"
}
```

---

### `POST /predict`
Upload an image and receive the top-5 predicted class labels.

**Request:**
- `multipart/form-data` with a `file` field (image)

**Response:**
```json
{
  "filename": "dog.jpg",
  "image_size": "800x600",
  "model_used": "ResNet-50 (ImageNet ILSVRC 2012 — 1000 classes)",
  "top_predictions": [
    {
      "rank": 1,
      "label": "golden_retriever",
      "confidence_pct": 91.45,
      "confidence_raw": 0.9145
    },
    {
      "rank": 2,
      "label": "Labrador_retriever",
      "confidence_pct": 5.32,
      "confidence_raw": 0.0532
    },
    ...
  ]
}
```

---

## Testing the API

### Option 1: Swagger UI (easiest)
1. Go to **http://127.0.0.1:8000/docs**
2. Click on `POST /predict`
3. Click **Try it out**
4. Upload an image file
5. Click **Execute**

### Option 2: cURL
```bash
curl -X POST "http://127.0.0.1:8000/predict" \
  -F "file=@path/to/your/image.jpg"
```

### Option 3: Python requests
```python
import requests

url = "http://127.0.0.1:8000/predict"
files = {"file": open("dog.jpg", "rb")}
response = requests.post(url, files=files)
print(response.json())
```

---

## Project Structure
```
eventdp-api/
├── main.py              ← FastAPI app with POST /predict
├── requirements.txt     ← Python dependencies
├── imagenet_classes.txt ← Auto-downloaded on first run
└── README.md
```

---

## Model Details
- **Architecture:** ResNet-50 (50-layer deep residual network)
- **Training Dataset:** ImageNet ILSVRC 2012 (1.2M images, 1000 classes)
- **Framework:** PyTorch + TorchVision
- **Input Size:** 224×224 RGB
- **Output:** Top-5 class labels with softmax probabilities
