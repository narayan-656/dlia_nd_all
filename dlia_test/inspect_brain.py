from flask import Flask, request, jsonify
import tensorflow as tf
from tensorflow.keras.preprocessing import image
from tensorflow.keras.applications.efficientnet import preprocess_input
import numpy as np
from PIL import Image
import io

# Initialize Flask
app = Flask(__name__)

# Load model
MODEL_PATH = "D:/kopdi/dlia_test/models/mri_best_model.h5"
model = tf.keras.models.load_model(MODEL_PATH, compile=False)
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])

# Classes (same order as in Colab)
CLASS_LABELS = ['glioma', 'meningioma', 'notumor', 'pituitary']

@app.route('/')
def home():
    return "✅ MRI Brain Tumor Classification API is running!"

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No image selected"}), 400

    # Read image
    img_bytes = file.read()
    img = Image.open(io.BytesIO(img_bytes)).convert('RGB')
    img = img.resize((224, 224))

    # Preprocess
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = preprocess_input(img_array)

    # Predict
    preds = model.predict(img_array)
    score = tf.nn.softmax(preds[0])
    pred_class = CLASS_LABELS[np.argmax(score)]
    confidence = float(np.max(score))

    return jsonify({
        "predicted_class": pred_class,
        "confidence": round(confidence, 4)
    })

if __name__ == '__main__':
    app.run(debug=True)
