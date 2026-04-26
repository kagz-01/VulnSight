from fastapi import FastAPI, UploadFile, File
from typing import List
import uvicorn
import io
from parsers.java_parser import JavaParser
from parsers.go_parser import GoParser

app = FastAPI(title="VulnSight Engine")

java_parser = JavaParser()
go_parser = GoParser()

@app.get("/")
async def root():
    return {"status": "online", "engine": "VulnSight AI"}

@app.post("/scan")
async def scan_code(files: List[UploadFile] = File(...)):
    results = []
    for file in files:
        content = await file.read()
        code_str = content.decode('utf-8', errors='ignore')
        
        vulnerabilities = []
        if file.filename.endswith(".java"):
            tree = java_parser.parse(code_str)
            vulnerabilities = java_parser.find_vulnerabilities(tree, code_str)
        elif file.filename.endswith(".go"):
            tree = go_parser.parse(code_str)
            vulnerabilities = go_parser.find_vulnerabilities(tree, code_str)
            
        results.append({
            "filename": file.filename,
            "vulnerabilities": vulnerabilities,
            "status": "completed"
        })
    return {"results": results}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
