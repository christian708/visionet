"""
Task 2: Load the Trained Model
==============================
This module is responsible for:
- Loading the pre-trained ResNet-50 model
- Loading ImageNet class labels
- Exposing them to the rest of the application
"""

import urllib.request
from pathlib import Path

import torch
from torchvision import models


# ─────────────────────────────────────────────────────────────────────────────
# Task 2a: Load ImageNet Class Labels
# ─────────────────────────────────────────────────────────────────────────────

LABELS_FILE = Path(__file__).parent / "imagenet_classes.txt"


def load_class_labels() -> list[str]:
    """
    Download ImageNet class labels if not present, then load into a list.
    Returns a list of 1000 class name strings.
    """
    if not LABELS_FILE.exists():
        print("[Model] Downloading ImageNet class labels...")
        url = "https://raw.githubusercontent.com/pytorch/hub/master/imagenet_classes.txt"
        urllib.request.urlretrieve(url, LABELS_FILE)
        print(f"[Model] Labels saved to {LABELS_FILE}")

    with open(LABELS_FILE) as f:
        labels = [line.strip() for line in f.readlines()]

    print(f"[Model] Loaded {len(labels)} class labels.")
    return labels


# ─────────────────────────────────────────────────────────────────────────────
# Task 2b: Load the Trained Model
# ─────────────────────────────────────────────────────────────────────────────

def load_model() -> torch.nn.Module:
    """
    Load the pre-trained MobileNetV3-Small model from TorchVision.
    - Much faster than ResNet-50 on CPU (~10x speedup)
    - Weights: ImageNet ILSVRC 2012 (1000 classes)
    - Mode: eval() — disables dropout and batchnorm updates for inference
    Returns the model ready for prediction.
    """
    print("[Model] Loading MobileNetV3-Small (faster CPU inference)...")
    net = models.mobilenet_v3_small(weights=models.MobileNet_V3_Small_Weights.IMAGENET1K_V1)

    # Task 2c: Set model to inference mode
    net.eval()

    print("[Model] MobileNetV3-Small loaded and ready.")
    return net


# ─────────────────────────────────────────────────────────────────────────────
# Task 2d: Initialize model and labels (loaded once at startup)
# ─────────────────────────────────────────────────────────────────────────────

MODEL   = load_model()
CLASSES = load_class_labels()
