from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from tensorflow.keras.preprocessing import image
from tensorflow.keras.applications.efficientnet import preprocess_input
import numpy as np
from PIL import Image
import io
import os

app = Flask(__name__)
CORS(app)

# ================================
# 🔹 Load models
# ================================
MODEL_DIR = "models"  # all your .h5 models here

main_model = tf.keras.models.load_model(os.path.join(MODEL_DIR, "resnet50_organ_model.h5"))
brain_model = tf.keras.models.load_model(os.path.join(MODEL_DIR, "mri_best_model.h5"), compile=False)
blood_model = tf.keras.models.load_model(os.path.join(MODEL_DIR, "bloodcells_BEST_model.h5"), compile=False)
skin_model = tf.keras.models.load_model(os.path.join(MODEL_DIR, "skin_cancer_final.h5"))
lung_model = tf.keras.models.load_model(os.path.join(MODEL_DIR, "lung_best_model8.h5"))

# ================================
# 🔹 Class labels
# ================================
main_classes = ['bloodcell', 'brain', 'lung', 'skin']
brain_classes = ['glioma', 'meningioma', 'notumor', 'pituitary']
blood_classes = ['Basophil', 'Eosinophil', 'Erythroblast', 'Monocyte', 'Neutrophil', 'Platelet']
skin_classes = ['Benign', 'Malignant']
lung_classes = ['adenocarcinoma', 'benign', 'squamous_carcinoma']

# ================================
# 🔹 Image preprocessing
# ================================
def preprocess_for_model(img_bytes, model_type):
    img = Image.open(io.BytesIO(img_bytes))

    if model_type == 'main':
        img = img.convert("RGB")
        img = img.resize((128, 128))
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = img_array / 255.0
        return img_array

    elif model_type in ['lung', 'skin', 'blood']:
        img = img.convert("RGB")
        img = img.resize((224, 224))
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = preprocess_input(img_array)
        return img_array

    elif model_type == 'brain':
        img = img.convert("RGB")  # brain model trained on RGB (from your Colab)
        img = img.resize((224, 224))
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = preprocess_input(img_array)
        return img_array

# ================================
# 🔹 Prediction route
# ================================
@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]
    image_bytes = file.read()

    # 1️⃣ Step 1: Predict organ/type
    img_main = preprocess_for_model(image_bytes, 'main')
    organ_pred = main_model.predict(img_main)
    organ_index = np.argmax(organ_pred)
    organ = main_classes[organ_index]
    organ_conf = float(np.max(organ_pred) * 100)

    # 2️⃣ Step 2: Forward to the correct specialized model
    if organ == 'brain':
        img = preprocess_for_model(image_bytes, 'brain')
        pred = brain_model.predict(img)
        label = brain_classes[np.argmax(pred)]
        conf = float(np.max(pred) * 100)

    elif organ == 'bloodcell':
        img = preprocess_for_model(image_bytes, 'blood')
        pred = blood_model.predict(img)
        score = tf.nn.softmax(pred[0])
        label = blood_classes[np.argmax(score)]
        conf = float(np.max(score) * 100)

    elif organ == 'skin':
        img = preprocess_for_model(image_bytes, 'skin')
        pred = skin_model.predict(img)
        # For binary classification
        if pred.shape[-1] == 1:
            label = skin_classes[1] if pred[0][0] > 0.5 else skin_classes[0]
            conf = float(pred[0][0] * 100) if pred[0][0] > 0.5 else float((1 - pred[0][0]) * 100)
        else:
            label = skin_classes[np.argmax(pred)]
            conf = float(np.max(pred) * 100)

    elif organ == 'lung':
        img = preprocess_for_model(image_bytes, 'lung')
        pred = lung_model.predict(img)
        label = lung_classes[np.argmax(pred)]
        conf = float(np.max(pred) * 100)

    else:
        return jsonify({
            "detected_organ": organ,
            "message": f"No specialized model found for '{organ}' yet."
        }), 200

    # ✅ Send back the prediction
    return jsonify({
        "detected_organ": organ,
        "organ_confidence": round(organ_conf, 2),
        "final_prediction": label,
        "final_confidence": round(conf, 2),
        "message": f"Detected {organ.capitalize()} type: {label} ({conf:.2f}%)"
    })

# ================================
# 🔹 Run Flask
# ================================
if __name__ == "__main__":
    app.run(debug=True)
