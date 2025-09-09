from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os

db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    CORS(app)

    # DB config (Postgres or fallback to sqlite)
    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
        "DATABASE_URL", "sqlite:///app.db"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    db.init_app(app)

    from .models import User, Item
    with app.app_context():
        db.create_all()

    # ✅ API routes
    @app.route("/")
    def index():
        return jsonify({"message": "API is running"})

    # Items
    @app.route("/api/items", methods=["GET"])
    def get_items():
        items = Item.query.all()
        return jsonify([i.as_dict() for i in items])

    @app.route("/api/items", methods=["POST"])
    def add_item():
        data = request.get_json()
        if not data or "name" not in data:
            return jsonify({"error": "Name is required"}), 400
        item = Item(name=data["name"], description=data.get("description"))
        db.session.add(item)
        db.session.commit()
        return jsonify(item.as_dict()), 201

    # Users
    @app.route("/api/users", methods=["GET"])
    def get_users():
        users = User.query.all()
        return jsonify([u.to_dict() for u in users])

    @app.route("/api/users", methods=["POST"])
    def add_user():
        data = request.get_json()
        if not data or "name" not in data:
            return jsonify({"error": "Name is required"}), 400
        user = User(name=data["name"])
        db.session.add(user)
        db.session.commit()
        return jsonify(user.to_dict()), 201

    return app
