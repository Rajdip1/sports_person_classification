# Sports Faces Classification
This is a small face-recognition classifier for sports personalities. The project provides a Flask server that accepts a base64 image, detects faces and eyes using OpenCV Haar cascades, extracts wavelet features, and classifies the face with a saved scikit-learn model.

<img width="1919" height="827" alt="Screenshot 2025-11-26 150120" src="https://github.com/user-attachments/assets/38c725d6-5c16-4d59-9049-357782783d10" />
<img width="1919" height="826" alt="Screenshot 2025-11-26 150150" src="https://github.com/user-attachments/assets/799375a3-4308-462a-9f1d-f09263a25040" />
<img width="1919" height="825" alt="Screenshot 2025-11-26 150209" src="https://github.com/user-attachments/assets/96373efe-234c-4ae1-95b5-9785e7c4829b" />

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

