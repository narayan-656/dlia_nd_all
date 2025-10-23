from flask import Flask, request, jsonify
import tensorflow as tf
from tensorflow.keras.preprocessing import image
from tensorflow.keras.applications.efficientnet import preprocess_input
import numpy as np
from PIL import Image
import io

# Initialize Flask
app = Flask(__name__)

# Load your trained model once
MODEL_PATH = "D:/kopdi/dlia_test/models/bloodcells_BEST_model.h5"
model = tf.keras.models.load_model(MODEL_PATH, compile=False)
model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])

# Your class labels (same order as used during training)
CLASS_LABELS = ['Basophil', 'Eosinophil', 'Erythroblast', 'Monocyte', 'Neutrophil', 'Platelet']

@app.route('/')
def home():
    return "✅ Blood Cell Classification API is running!"

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No image selected"}), 400

    # Read image directly from memory (no saving)
    img_bytes = file.read()
    img = Image.open(io.BytesIO(img_bytes)).convert('RGB')
    img = img.resize((224, 224))

    # Preprocess image
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = preprocess_input(img_array)

    # Predict
    predictions = model.predict(img_array)
    score = tf.nn.softmax(predictions[0])
    predicted_class = CLASS_LABELS[np.argmax(score)]
    confidence = float(np.max(score))

    # Return JSON result
    return jsonify({
        "predicted_class": predicted_class,
        "confidence": round(confidence, 4)
    })

if __name__ == '__main__':
    app.run(debug=True)
