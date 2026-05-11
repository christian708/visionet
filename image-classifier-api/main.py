"""
Image Classification API
========================
POST /predict  — accepts an uploaded image file, runs it through a
                 pre-trained ResNet-50 (ImageNet) model, and returns
                 the top-5 predicted class labels with confidence scores.
"""

import io
import json
import urllib.request
from pathlib import Path

import torch
import torchvision.transforms as transforms
from torchvision import models
from PIL import Image
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List


# ── App setup ────────────────────────────────────────────────────────────────

app = FastAPI(
    title="Image Classification API",
    description="Upload an image and get top-5 predictions from a pre-trained ResNet-50 model.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Load ImageNet class labels ────────────────────────────────────────────────

LABELS_PATH = Path("imagenet_classes.txt")

def download_labels():
    """Download ImageNet class labels if not already present."""
    if not LABELS_PATH.exists():
        print("Downloading ImageNet class labels...")
        url = "https://raw.githubusercontent.com/pytorch/hub/master/imagenet_classes.txt"
        urllib.request.urlretrieve(url, LABELS_PATH)
        print("Labels downloaded.")

download_labels()

with open(LABELS_PATH) as f:
    IMAGENET_CLASSES = [line.strip() for line in f.readlines()]


# ── Load pre-trained ResNet-50 model ─────────────────────────────────────────

print("Loading ResNet-50 model...")
model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V1)
model.eval()  # Set to inference mode
print("Model loaded successfully.")


# ── Image preprocessing pipeline ─────────────────────────────────────────────

preprocess = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],   # ImageNet mean
        std=[0.229, 0.224, 0.225],    # ImageNet std
    ),
])


# ── Response schemas ──────────────────────────────────────────────────────────

class Prediction(BaseModel):
    rank: int
    label: str
    confidence: float      # percentage, e.g. 94.32
    confidence_raw: float  # raw softmax score, e.g. 0.9432

class PredictResponse(BaseModel):
    filename: str
    image_size: str
    top_predictions: List[Prediction]
    model: str = "ResNet-50 (ImageNet ILSVRC 2012)"


# ── Routes ────────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {
        "message": "Image Classification API is running.",
        "usage": "POST /predict with an image file to get predictions.",
        "model": "ResNet-50 pre-trained on ImageNet (1000 classes)",
        "docs": "/docs",
    }


@app.post("/predict", response_model=PredictResponse)
async def predict(file: UploadFile = File(...)):
    """
    Upload an image (JPG, PNG, WEBP, etc.) and receive the top-5
    predicted ImageNet class labels with confidence scores.
    """

    # ── Validate file type ────────────────────────────────────────────────────
    allowed_types = {"image/jpeg", "image/png", "image/webp", "image/bmp", "image/gif"}
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type '{file.content_type}'. Please upload a JPG, PNG, or WEBP image.",
        )

    # ── Read and open image ───────────────────────────────────────────────────
    contents = await file.read()
    try:
        image = Image.open(io.BytesIO(contents)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Could not read the image file.")

    image_size = f"{image.width}x{image.height}"

    # ── Preprocess ────────────────────────────────────────────────────────────
    input_tensor = preprocess(image)           # shape: [3, 224, 224]
    input_batch = input_tensor.unsqueeze(0)    # shape: [1, 3, 224, 224]

    # ── Run inference ─────────────────────────────────────────────────────────
    with torch.no_grad():
        output = model(input_batch)            # raw logits: [1, 1000]

    # ── Softmax → probabilities ───────────────────────────────────────────────
    probabilities = torch.nn.functional.softmax(output[0], dim=0)

    # ── Top-5 predictions ─────────────────────────────────────────────────────
    top5_prob, top5_idx = torch.topk(probabilities, 5)

    predictions = []
    for rank, (prob, idx) in enumerate(zip(top5_prob, top5_idx), start=1):
        predictions.append(
            Prediction(
                rank=rank,
                label=IMAGENET_CLASSES[idx.item()],
                confidence=round(prob.item() * 100, 2),
                confidence_raw=round(prob.item(), 6),
            )
        )

    return PredictResponse(
        filename=file.filename,
        image_size=image_size,
        top_predictions=predictions,
    )
