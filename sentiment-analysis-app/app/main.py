from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
from fastapi.middleware.cors import CORSMiddleware
from app.utils import final_sentiment
from app.models import TextRequest
from fastapi import HTTPException
from app.huggingface_model import analyze_sentiment_hf
from app.sentiment import analyze_sentiment
from fastapi.concurrency import run_in_threadpool

app = FastAPI()


origins = ["http://127.0.0.1:5500"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


templates = Jinja2Templates(directory="app/templates")


# UI
@app.get("/", response_class=HTMLResponse)
def home(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})


# API
from fastapi import HTTPException

@app.post("/analyze")
async def analyze(request: TextRequest):
    try:
        text = request.text

        hf_result = await run_in_threadpool(analyze_sentiment_hf, text)
        tb_result = analyze_sentiment(text)

        final = final_sentiment(hf_result, tb_result)

        return {
            "status": "success",
            "data": {
                "huggingface": hf_result,
                "textblob": tb_result,
                "final_sentiment": final
            }
        }

    except Exception as e:
        print("ERROR:", e)   # 👈 IMPORTANT
        raise HTTPException(status_code=500, detail=str(e))