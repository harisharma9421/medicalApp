from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Dict, List
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
import uvicorn
import pandas as pd
import requests
import json


class SymptomInput(BaseModel):
  text: str = Field(..., min_length=5, max_length=2000)


class PredictionOutput(BaseModel):
  condition: str
  confidence: float
  advice: str


app = FastAPI(
  title="Healthcare ML Symptom Classifier",
  description=(
    "TF-IDF + Multinomial Naive Bayes classifier trained on the "
    "public dux-tecblic/symptom-disease-dataset (Hugging Face)."
  ),
  version="1.1.0",
)


TRAIN_CSV_URL = (
  "https://huggingface.co/datasets/dux-tecblic/symptom-disease-dataset/"
  "resolve/main/symptom-disease-train-dataset.csv"
)
MAPPING_JSON_URL = (
  "https://huggingface.co/datasets/dux-tecblic/symptom-disease-dataset/"
  "resolve/main/mapping.json"
)


vectorizer = TfidfVectorizer()
classifier = MultinomialNB()
label_index_to_condition: Dict[int, str] = {}


def train_model() -> None:
  """
  Train the TF-IDF vectorizer and Naive Bayes classifier on startup
  using the public dux-tecblic/symptom-disease-dataset.
  """
  global vectorizer, classifier, label_index_to_condition

  try:
    csv_resp = requests.get(TRAIN_CSV_URL, timeout=60)
    csv_resp.raise_for_status()
    # The dataset has columns: text, label (numeric)
    from io import StringIO

    df = pd.read_csv(StringIO(csv_resp.text))
  except Exception as exc:  # pragma: no cover - startup failure should be visible
    raise RuntimeError(f"Unable to load training dataset: {exc}") from exc

  if "text" not in df.columns or "label" not in df.columns:
    raise RuntimeError("Training dataset does not contain expected 'text' and 'label' columns.")

  texts: List[str] = df["text"].astype(str).tolist()
  label_indices: List[int] = df["label"].astype(int).tolist()

  try:
    mapping_resp = requests.get(MAPPING_JSON_URL, timeout=60)
    mapping_resp.raise_for_status()
    mapping_raw = json.loads(mapping_resp.text)
  except Exception as exc:  # pragma: no cover
    raise RuntimeError(f"Unable to load label mapping: {exc}") from exc

  # mapping.json is { "Condition Name": index }
  label_index_to_condition = {int(idx): name for name, idx in mapping_raw.items()}

  labels: List[str] = [
    label_index_to_condition.get(idx, f"Condition-{idx}") for idx in label_indices
  ]

  X = vectorizer.fit_transform(texts)
  classifier.fit(X, labels)


@app.on_event("startup")
async def on_startup():
  train_model()


@app.post("/predict", response_model=PredictionOutput)
async def predict(input_data: SymptomInput):
  """
  Predict likely condition given symptom text.

  This service uses an open symptom–disease dataset for training and is
  only suitable for educational and prototyping purposes. It is not a
  medical device and must not be relied upon for diagnosis or treatment.
  """
  text = input_data.text.strip()

  if not text:
    raise HTTPException(status_code=400, detail="Text must not be empty.")

  X = vectorizer.transform([text])
  probs = classifier.predict_proba(X)[0]
  classes = classifier.classes_

  # Pick most probable condition
  max_index = int(probs.argmax())
  predicted_condition = str(classes[max_index])
  confidence = float(probs[max_index])

  # Provide a standard safety-focused advisory message.
  advice = (
    "This condition name has been inferred from patterns in a public symptom–disease dataset "
    "using a simple machine-learning model. It is not a diagnosis. Do not start, stop, or "
    "change any treatment based on this output. Always consult a qualified healthcare "
    "professional, especially if symptoms are severe, new, or worsening."
  )

  return PredictionOutput(
    condition=predicted_condition,
    confidence=round(confidence, 4),
    advice=advice,
  )


if __name__ == "__main__":
  uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

