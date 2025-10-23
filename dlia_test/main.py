from flask import Flask, request, jsonify
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import os

# Load the model
model = load_model("lung_best_model8.h5")

# Define class names
class_names = ['adenocarcinoma', 'benign', 'squamous_carcinoma']

# Initialize Flask app
app = Flask(__name__)

@app.route('/')
def home():
    return "Lung Cancer Prediction API is running!"

# Prediction endpoint
@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    img_file = request.files['file']
    img_path = os.path.join("temp.jpg")
    img_file.save(img_path)

    # Preprocess image
    img = image.load_img(img_path, target_size=(224, 224))
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array /= 255.0

    # Prediction
    pred = model.predict(img_array)
    class_index = int(np.argmax(pred))
    result = class_names[class_index]

    # Clean up
    os.remove(img_path)

    return jsonify({'prediction': result})

if __name__ == '__main__':
    app.run(debug=True)
