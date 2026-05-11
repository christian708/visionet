"""
Pydantic Schemas
================
Defines the request and response data shapes for the API.
"""

from typing import List
from pydantic import BaseModel


class PredictionItem(BaseModel):
    """A single prediction result."""
    rank:           int    # 1 = most likely
    label:          str    # ImageNet class name
    confidence_pct: float  # e.g. 91.45  (percentage)
    confidence_raw: float  # e.g. 0.9145 (raw softmax score)


class PredictResponse(BaseModel):
    """Full response returned by POST /predict."""
    filename:        str
    image_size:      str                  # e.g. "640x480"
    model_used:      str
    top_predictions: List[PredictionItem] # top-5 results
