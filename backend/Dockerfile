FROM python:3.12-slim

# Set working directory inside container
WORKDIR /app

#Copy dependency files
copy requirements.txt .

# Install python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# copy backend source code
COPY . . 

#Explore fastapi port
EXPOSE 8000

# Start fastapi server
CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"]
