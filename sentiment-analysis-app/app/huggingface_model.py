from transformers import pipeline


classifier = pipeline("sentiment-analysis")

def analyze_sentiment_hf(text: str):
    result = classifier(text)[0]

    sentiment = result["label"]
    score = result["score"]

    return {
        "sentiment": sentiment,
        "confidence": round(score, 2)
    }