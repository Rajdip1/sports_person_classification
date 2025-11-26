# Sports Faces Recognition (Short Summary)

This is a small face-recognition classifier for sports personalities. The project provides a Flask server that accepts a base64 image, detects faces and eyes using OpenCV Haar cascades, extracts wavelet features, and classifies the face with a saved scikit-learn model.

Quick highlights
- Purpose: classify sports person faces (e.g., Messi, Federer, Serena, Virat).
- Server: `server/server.py` exposes `/classify_image` endpoint.
- Model & artifacts: `server/artifacts/saved_model.pkl` and `server/artifacts/class_dictionary.json`.
- Face/eye detectors: cascades in `server/opencv/haarcascades/`.

Run locally
1. Create a virtualenv and install dependencies:
```
python -m venv .venv
.venv\Scripts\Activate.ps1; pip install -r requirements.txt
```
2. Start the server:
```
python server/server.py
```
3. Send a POST request to `http://localhost:5000/classify_image` with `form-data` field `image_data` set to a base64 PNG/JPEG data URI.

Notes
- The `model/` and `images_dataset/` folders store source images and notebook experiments.
- The notebook `model/sports_face_rec.ipynb` contains model training and exploration code.
- If you regenerate the model, save it as `server/artifacts/saved_model.pkl` and update `class_dictionary.json`.

