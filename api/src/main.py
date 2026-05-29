from fastapi import FastAPI, File, UploadFile
import pandas as pd

app = FastAPI()

@app.get("/")
def index():
    return {"message": "Hello from data-integration!"}

@app.post("/upload/")
async def upload_file(file: UploadFile):
    df = pd.read_csv(file.file)
    file.file.close()
    return {"columns": df.columns.tolist(), "preview": df.head().to_dict(orient="records")}