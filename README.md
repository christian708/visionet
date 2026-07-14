# VisioNet — Project Documentation Report

**Student:** Christian Paul Cudal
**Course/Section:** BS Information Technology — 3
**Year:** 2026
**Project Name:** VisioNet — AI-Powered Image Classification Web Application

---

## Part 1: Project Overview

### Description

VisioNet is a web-based image classification application that uses a pre-trained deep learning model to identify objects, animals, scenes, and more from any uploaded image. The system accepts an image file from the user, processes it through an AI model, and returns the top-5 most likely predictions along with confidence scores for each result.

### Purpose of the Website

The purpose of VisioNet is to provide an accessible and easy-to-use interface for AI-powered image recognition. Users can upload any photo and instantly receive intelligent predictions about what the image contains — without needing any technical knowledge of machine learning.

### Problem It Solves

Manually identifying and categorizing images is time-consuming and impractical at scale. VisioNet solves this by automating image recognition using a state-of-the-art convolutional neural network. It demonstrates how machine learning models can be integrated into real-world web applications to provide instant, accurate predictions through a clean user interface.

---

## Part 2: Technologies Used

### Frontend

| Technology | Role |
|---|---|
| **React JS** | JavaScript library used to build the landing page as a component-based single-page application |
| **CSS3** | Styling the UI with glassmorphism effects, gradients, animations, and responsive layouts |
| **HTML5** | Markup structure for the standalone image upload interface |
| **JavaScript (Vanilla)** | Handles file upload, fetch API calls to the backend, and dynamic result rendering |

**Why React?**
React was chosen for the landing page because it allows the UI to be broken into reusable components (Header, Hero, About, Features, etc.), making the codebase organized and maintainable. Its component-based architecture is ideal for building structured, multi-section landing pages.

### Backend

| Technology | Role |
|---|---|
| **FastAPI** | Python web framework used to build the REST API backend |
| **Uvicorn** | ASGI server that runs the FastAPI application |
| **Pydantic** | Data validation library used to define and enforce request/response schemas |
| **python-multipart** | Enables FastAPI to handle multipart file uploads (required for image input) |

**Why FastAPI?**
FastAPI was chosen because it is fast, modern, and automatically generates interactive API documentation (Swagger UI) at `/docs`. It natively supports async file uploads and integrates seamlessly with Python ML libraries like PyTorch.

### Machine Learning Framework

| Technology | Role |
|---|---|
| **PyTorch** | Deep learning framework used to load and run the ResNet-50 model |
| **TorchVision** | Provides the pre-trained ResNet-50 model and image transformation utilities |
| **Pillow (PIL)** | Python imaging library used to open, decode, and convert uploaded image files |

**Why PyTorch?**
PyTorch was chosen because it provides a straightforward API for loading pre-trained models and running inference. TorchVision's `models` module makes it simple to load ResNet-50 with pre-trained ImageNet weights in just a few lines of code.

---

## Part 3: Website Structure

The VisioNet website is a React-based landing page composed of the following sections:

### Header
A fixed navigation bar at the top of the page containing the VisioNet brand logo, navigation links (About, How It Works, Features, Developer), a "Live Demo" status badge, and a "Try It Now" call-to-action button.

### Hero Section
The first section users see when visiting the site. It contains the project name, a one-line tagline ("Identify Anything In Any Image"), two call-to-action buttons, and a statistics row showing key figures: 1000 object classes, Top-5 predictions, and the ResNet-50 model name.

### About Section
Explains what VisioNet is and how it works. Includes a description of the ResNet-50 model, the ImageNet dataset, and four information cards covering: Model Type, Training Dataset, Framework, and Output format.

### How It Works Section
Displays a four-step process flow showing how the system works:
1. **Upload** — User uploads an image
2. **Preprocess** — Image is resized, cropped, and normalized
3. **Inference** — ResNet-50 processes the image
4. **Results** — Top-5 predictions are returned

Also includes a visual pipeline flow bar: Image Upload → Preprocessing → ResNet-50 Inference → Softmax → Top-5 Results.

### Features Section
Highlights six key features of the application in card format:
- Fast Inference
- 1000 Object Classes
- Top-5 Predictions
- Drag & Drop Upload
- Deep Residual Network
- REST API Ready

### Visual Section
Contains a mock browser UI preview showing what the application interface looks like, including a simulated image drop zone and top-5 prediction results. Also includes a Model Workflow Visualization diagram showing the data flow from raw image to predicted labels.

### Developer Section
Attribution section displaying the developer's name (Christian Paul Cudal), course and section, a short bio, and project metadata (project name, technology stack, year).

### Footer
The bottom section of the page containing the VisioNet brand, a project description, technology badges (FastAPI, React, ResNet-50, PyTorch, Python), navigation columns (Project, Technology, Resources), copyright text, and a system status indicator.

---

## Part 4: Machine Learning Model

### Model Used

**ResNet-50 (Residual Network — 50 layers)**

ResNet-50 is a deep Convolutional Neural Network (CNN) architecture developed by Microsoft Research. It belongs to the ResNet family of models, which introduced the concept of **residual connections** (also called skip connections). These connections allow gradients to flow directly through the network during training, solving the vanishing gradient problem that previously made very deep networks difficult to train.

### Architecture Summary

- **Type:** Convolutional Neural Network (CNN)
- **Depth:** 50 layers (including convolutional, batch normalization, ReLU, and fully connected layers)
- **Input Size:** 224 × 224 × 3 (RGB image)
- **Output:** 1000-dimensional vector (one score per ImageNet class)
- **Key Feature:** Residual/skip connections that enable training of very deep networks

### What the Model Predicts

The model performs **multi-class image classification**. Given an input image, it predicts which of the 1000 ImageNet object categories the image most likely belongs to. Categories include animals (dogs, cats, birds), vehicles (cars, trucks, planes), everyday objects (chairs, bottles, keyboards), food items, plants, and many more.

The model outputs raw scores (logits) for all 1000 classes. These are converted to probabilities using the **softmax function**, and the top-5 highest-probability classes are returned as the prediction result.

### Example Prediction

| Rank | Label | Confidence |
|---|---|---|
| 1 | golden_retriever | 91.45% |
| 2 | Labrador_retriever | 5.32% |
| 3 | kuvasz | 1.84% |
| 4 | clumber_spaniel | 0.72% |
| 5 | Sussex_spaniel | 0.41% |

### How the Model is Integrated

The model is loaded once when the FastAPI server starts (in `model/classifier.py`) and kept in memory for all subsequent requests. When a user uploads an image via `POST /predict`, the image is preprocessed and passed through the model. The output logits are converted to probabilities via softmax, and the top-5 results are returned as a JSON response.

---

## Part 5: Dataset / Images Used

### Source of Dataset

The model was trained on the **ImageNet Large Scale Visual Recognition Challenge (ILSVRC) 2012** dataset. This is one of the most widely used benchmark datasets in computer vision research.

- **Source:** ImageNet (http://www.image-net.org)
- **Type:** Online public dataset used for academic and research purposes
- **Pre-trained weights:** Provided by TorchVision (`ResNet50_Weights.IMAGENET1K_V1`)

> Note: The model used in this project is a **pre-trained model** — it was already trained on ImageNet by the PyTorch/TorchVision team. The weights are downloaded automatically when the application first runs. No custom training was performed for this project.

### Dataset Details

| Property | Details |
|---|---|
| Total Images | ~1.2 million training images |
| Validation Images | 50,000 images |
| Number of Classes | 1,000 object categories |
| Image Type | RGB photographs of real-world objects |
| Image Format | JPEG |

### Data Preprocessing

The following preprocessing steps are applied to every uploaded image before it is passed to the model (defined in `preprocessing.py`):

**Step 1 — Resize**
The image's shortest side is resized to 256 pixels while maintaining the original aspect ratio.
```python
transforms.Resize(256)
```

**Step 2 — Center Crop**
The image is center-cropped to exactly 224 × 224 pixels, which is the required input size for ResNet-50.
```python
transforms.CenterCrop(224)
```

**Step 3 — Convert to Tensor**
The PIL image is converted to a PyTorch tensor with pixel values normalized to the range [0.0, 1.0].
```python
transforms.ToTensor()
```

**Step 4 — Normalize**
The tensor is normalized using the ImageNet dataset's mean and standard deviation values per color channel (R, G, B). This ensures the input distribution matches what the model was trained on.
```python
transforms.Normalize(
    mean=[0.485, 0.456, 0.406],
    std=[0.229, 0.224, 0.225]
)
```

**Step 5 — Add Batch Dimension**
A batch dimension is added to the tensor so it matches the model's expected input shape of `[1, 3, 224, 224]`.
```python
tensor.unsqueeze(0)
```

### Data Augmentation

Since this project uses a **pre-trained model** (no custom training), data augmentation was not applied during this project. However, during the original ImageNet training by the ResNet authors, standard augmentation techniques were used, including:

- **Random horizontal flipping** — mirrors images to increase variety
- **Random cropping** — crops random regions to improve spatial invariance
- **Color jitter** — slight adjustments to brightness, contrast, and saturation
- **Scale jitter** — resizing images to multiple scales before cropping

These augmentation techniques helped the model generalize better to unseen images, which is why it performs well on user-uploaded photos even without additional fine-tuning.

---

*Documentation prepared by Christian Paul Cudal — BS Information Technology 3, 2026*
