def final_sentiment(hf_result, tb_result):
    hf_label = hf_result["sentiment"].lower()
    hf_score = hf_result.get("score", 0.5)

    tb_label = tb_result["sentiment"].lower()
    polarity = tb_result["polarity"]

    def get_confidence(hf_score, polarity):
        combined = (hf_score + abs(polarity)) / 2
        if combined > 0.7:
            return "high"
        elif combined > 0.4:
            return "medium"
        else:
            return "low"

    # Case 1: Both agree → strong result
    if hf_label == tb_label:
        return {
            "label": hf_label,
            "confidence": "high"
        }

    # Case 2: HF strongly confident → trust HF
    if hf_score > 0.8:
        return {
            "label": hf_label,
            "confidence": "high"
        }

    # Case 3: Use TextBlob polarity
    if polarity < -0.3:
        label = "negative"
    elif polarity > 0.3:
        label = "positive"
    else:
        label = "neutral"

    return {
        "label": label,
        "confidence": get_confidence(hf_score, polarity)
    }