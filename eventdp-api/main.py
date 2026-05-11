"""
Event-Driven Programming — FastAPI Image Classification
========================================================
A standalone FastAPI server that exposes a POST /predict endpoint.
Upload any image and the pre-trained ResNet-50 model (ImageNet)
will return the top-5 predicted class labels with confidence scores.

Run:
    python -m uvicorn main:app --reload

Docs:
    http://127.0.0.1:8000/docs
"""

import io
import urllib.request
from pathlib import Path
from typing import List

import torch
import torchvision.transforms as transforms
from torchvision import models
from PIL import Image

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


# ─────────────────────────────────────────────────────────────────────────────
# App Initialization
# ─────────────────────────────────────────────────────────────────────────────

app = FastAPI(
    title="Image Classification API",
    description=(
        "Event-Driven Programming Final Project.\n\n"
        "Upload an image via POST /predict and receive the top-5 "
        "predicted ImageNet class labels with confidence scores."
    ),
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─────────────────────────────────────────────────────────────────────────────
# Load ImageNet Class Labels
# ─────────────────────────────────────────────────────────────────────────────

LABELS_FILE = Path("imagenet_classes.txt")

def load_labels() -> List[str]:
    """Download ImageNet labels if missing, then load them into a list."""
    if not LABELS_FILE.exists():
        print("[INFO] Downloading ImageNet class labels...")
        url = "https://raw.githubusercontent.com/pytorch/hub/master/imagenet_classes.txt"
        urllib.request.urlretrieve(url, LABELS_FILE)
        print("[INFO] Labels saved to imagenet_classes.txt")
    with open(LABELS_FILE) as f:
        return [line.strip() for line in f.readlines()]

IMAGENET_CLASSES = load_labels()
print(f"[INFO] Loaded {len(IMAGENET_CLASSES)} ImageNet class labels.")


# ─────────────────────────────────────────────────────────────────────────────
# Load Pre-Trained ResNet-50 Model
# ─────────────────────────────────────────────────────────────────────────────

print("[INFO] Loading ResNet-50 model (pre-trained on ImageNet)...")
model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V1)
model.eval()  # Inference mode — disables dropout and batch norm updates
print("[INFO] Model ready.")


# ─────────────────────────────────────────────────────────────────────────────
# Image Preprocessing Pipeline
# ─────────────────────────────────────────────────────────────────────────────

# Standard ImageNet preprocessing:
#   1. Resize shortest side to 256px
#   2. Center crop to 224x224 (ResNet input size)
#   3. Convert to tensor [0.0, 1.0]
#   4. Normalize with ImageNet mean and std

preprocess = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    ),
])


# ─────────────────────────────────────────────────────────────────────────────
# Pydantic Schemas
# ─────────────────────────────────────────────────────────────────────────────

class PredictionItem(BaseModel):
    rank:           int
    label:          str
    confidence_pct: float   # e.g. 94.32  (percentage)
    confidence_raw: float   # e.g. 0.9432 (raw softmax score)


class PredictResponse(BaseModel):
    filename:        str
    image_size:      str            # e.g. "640x480"
    model_used:      str
    top_predictions: List[PredictionItem]


# ─────────────────────────────────────────────────────────────────────────────
# Routes
# ─────────────────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    """Health check — confirms the API is running."""
    return {
        "status":  "running",
        "project": "Event-Driven Programming — Image Classification API",
        "model":   "ResNet-50 (ImageNet, 1000 classes)",
        "usage":   "POST /predict  with an image file (multipart/form-data)",
        "docs":    "http://127.0.0.1:8000/docs",
    }


@app.post("/predict", response_model=PredictResponse)
async def predict(file: UploadFile = File(...)):
    """
    ## POST /predict

    Upload an image file and receive the top-5 predicted class labels.

    ### Request
    - **file**: image file (JPG, PNG, WEBP, BMP)

    ### Response
    - **filename**: original file name
    - **image_size**: width x height of the uploaded image
    - **model_used**: name of the ML model
    - **top_predictions**: list of top-5 predictions, each with:
        - rank, label, confidence_pct (%), confidence_raw (0–1)
    """

    # ── 1. Validate file type ─────────────────────────────────────────────────
    ALLOWED = {"image/jpeg", "image/png", "image/webp", "image/bmp"}
    if file.content_type not in ALLOWED:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Unsupported file type: '{file.content_type}'. "
                f"Please upload a JPG, PNG, WEBP, or BMP image."
            ),
        )

    # ── 2. Read and decode image ──────────────────────────────────────────────
    raw_bytes = await file.read()
    try:
        image = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not decode the image. Make sure it is a valid image file.",
        )

    original_size = f"{image.width}x{image.height}"

    # ── 3. Preprocess ─────────────────────────────────────────────────────────
    tensor = preprocess(image)          # [3, 224, 224]
    batch  = tensor.unsqueeze(0)        # [1, 3, 224, 224]

    # ── 4. Run inference (no gradient tracking needed) ────────────────────────
    with torch.no_grad():
        logits = model(batch)           # [1, 1000] raw scores

    # ── 5. Convert logits → probabilities via softmax ─────────────────────────
    probs = torch.nn.functional.softmax(logits[0], dim=0)

    # ── 6. Extract top-5 ──────────────────────────────────────────────────────
    top5_probs, top5_indices = torch.topk(probs, k=5)

    predictions = [
        PredictionItem(
            rank=rank,
            label=IMAGENET_CLASSES[idx.item()],
            confidence_pct=round(prob.item() * 100, 2),
            confidence_raw=round(prob.item(), 6),
        )
        for rank, (prob, idx) in enumerate(zip(top5_probs, top5_indices), start=1)
    ]

    # ── 7. Return response ────────────────────────────────────────────────────
    return PredictResponse(
        filename=file.filename,
        image_size=original_size,
        model_used="ResNet-50 (ImageNet ILSVRC 2012 — 1000 classes)",
        top_predictions=predictions,
    )
