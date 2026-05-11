"""
Task 3: Prepare Image Handling
==============================
This module handles:
- Accepting raw image bytes
- Converting to PIL Image
- Applying preprocessing (resize, crop, normalize)
- Returning a tensor ready for the model
"""

import io

import torch
import torchvision.transforms as transforms
from PIL import Image
from fastapi import HTTPException


# ─────────────────────────────────────────────────────────────────────────────
# Task 3a: Define the preprocessing pipeline
# ─────────────────────────────────────────────────────────────────────────────

# Standard ImageNet preprocessing steps:
#   1. Resize shortest side to 256px
#   2. Center crop to 224x224 (ResNet-50 required input size)
#   3. Convert to tensor with values in [0.0, 1.0]
#   4. Normalize using ImageNet mean and std

preprocess_pipeline = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],   # ImageNet mean per channel (R, G, B)
        std=[0.229, 0.224, 0.225],    # ImageNet std  per channel (R, G, B)
    ),
])


# ─────────────────────────────────────────────────────────────────────────────
# Task 3b: Convert uploaded image bytes → model-ready tensor
# ─────────────────────────────────────────────────────────────────────────────

def prepare_image(raw_bytes: bytes) -> tuple[torch.Tensor, str]:
    """
    Accepts raw image bytes, applies preprocessing, and returns:
    - input_batch : torch.Tensor of shape [1, 3, 224, 224]
    - image_size  : original image dimensions as "WxH" string

    Raises HTTP 400 if the image cannot be decoded.
    """

    # Task 3c: Open and convert image to RGB
    try:
        image = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not decode the image. Please upload a valid JPG, PNG, or WEBP file.",
        )

    original_size = f"{image.width}x{image.height}"

    # Task 3d: Apply preprocessing pipeline
    tensor = preprocess_pipeline(image)   # shape: [3, 224, 224]

    # Task 3e: Add batch dimension for model input
    input_batch = tensor.unsqueeze(0)     # shape: [1, 3, 224, 224]

    return input_batch, original_size
