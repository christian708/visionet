"""
Task 1: FastAPI Application Setup
===================================
VisioNet — Image Classification API

Project Structure:
    backend/
    ├── main.py              ← Task 1: App entry point (this file)
    ├── schemas.py           ← Request/response data models
    ├── preprocessing.py     ← Task 3: Image handling & preprocessing
    ├── requirements.txt     ← Dependencies
    └── model/
        ├── __init__.py
        ├── classifier.py    ← Task 2: Model loading
        └── imagenet_classes.txt  ← Auto-downloaded on first run

Run:
    python -m uvicorn main:app --reload

Swagger UI:
    http://127.0.0.1:8000/docs
"""

import torch
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# Task 2: Import the loaded model and class labels
from model.classifier import MODEL, CLASSES

# Task 3: Import the image preprocessing function
from preprocessing import prepare_image

# Schemas
from schemas import PredictResponse, PredictionItem


# ─────────────────────────────────────────────────────────────────────────────
# Task 1a: Initialize the FastAPI application
# ─────────────────────────────────────────────────────────────────────────────

app = FastAPI(
    title="VisioNet — Image Classification API",
    description=(
        "Upload any image and VisioNet identifies what's in it.\n\n"
        "**Model:** MobileNetV3-Small pre-trained on ImageNet (1000 classes)\n\n"
        "**Endpoint:** `POST /predict` — upload an image, get top-5 predictions."
    ),
    version="1.0.0",
)

# Allow all origins (for future frontend integration)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─────────────────────────────────────────────────────────────────────────────
# Task 1b: Health check route
# ─────────────────────────────────────────────────────────────────────────────

@app.get("/", tags=["Health"])
def root():
    """Confirms the VisioNet API is running."""
    return {
        "status":  "running",
        "project": "VisioNet — Image Classification API",
        "model":   "MobileNetV3-Small (ImageNet, 1000 classes)",
        "usage":   "POST /predict with an image file",
        "docs":    "http://127.0.0.1:8000/docs",
    }


# ─────────────────────────────────────────────────────────────────────────────
# Task 4: Create the Prediction Endpoint
# ─────────────────────────────────────────────────────────────────────────────

@app.post("/predict", response_model=PredictResponse, tags=["Prediction"])
async def predict(file: UploadFile = File(...)):
    """
    ## POST /predict

    Upload an image file and receive the **top-5 predicted class labels**.

    ### Request
    - **file**: image file (JPG, PNG, WEBP, or BMP)

    ### Response
    Returns a JSON object with:
    - `filename` — original file name
    - `image_size` — width x height of the uploaded image
    - `model_used` — name of the ML model
    - `top_predictions` — list of top-5 results:
        - `rank` — position (1 = most confident)
        - `label` — predicted class name
        - `confidence_pct` — confidence percentage (e.g. 91.45)
        - `confidence_raw` — raw softmax score (e.g. 0.9145)
    """

    # Task 4a: Validate uploaded file type
    ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp", "image/bmp"}
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Unsupported file type: '{file.content_type}'. "
                "Please upload a JPG, PNG, WEBP, or BMP image."
            ),
        )

    # Task 4b: Read raw bytes from the uploaded file
    raw_bytes = await file.read()

    # Task 3 (called here): Preprocess the image into a model-ready tensor
    input_batch, image_size = prepare_image(raw_bytes)

    # Task 4c: Run inference through the model (no gradient needed)
    with torch.no_grad():
        logits = MODEL(input_batch)          # shape: [1, 1000]

    # Task 4d: Convert raw logits to probabilities via softmax
    probabilities = torch.nn.functional.softmax(logits[0], dim=0)

    # Task 4e: Extract top-5 predictions
    top5_probs, top5_indices = torch.topk(probabilities, k=5)

    predictions = [
        PredictionItem(
            rank=rank,
            label=CLASSES[idx.item()],
            confidence_pct=round(prob.item() * 100, 2),
            confidence_raw=round(prob.item(), 6),
        )
        for rank, (prob, idx) in enumerate(zip(top5_probs, top5_indices), start=1)
    ]

    # Task 4f: Return the prediction response
    return PredictResponse(
        filename=file.filename,
        image_size=image_size,
        model_used="MobileNetV3-Small (ImageNet ILSVRC 2012 — 1000 classes)",
        top_predictions=predictions,
    )
