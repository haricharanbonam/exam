import os
from flask import Flask, jsonify
from flask_cors import CORS
from routes.detect import detect_blueprint

app = Flask(__name__)
CORS(app)

app.register_blueprint(detect_blueprint)


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200


if __name__ == "__main__":
    host = os.getenv("FLASK_HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8000"))
    app.run(host=host, port=port)
