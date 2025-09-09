from flask import Blueprint, request, jsonify
from .db import db
from .models import Item

bp = Blueprint("main", __name__)

@bp.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})

@bp.route("/items", methods=["POST"])
def create_item():
    data = request.get_json() or {}
    name = data.get("name")
    if not name:
        return jsonify({"error": "name is required"}), 400
    item = Item(name=name, description=data.get("description"))
    db.session.add(item)
    db.session.commit()
    return jsonify(item.as_dict()), 201

@bp.route("/items", methods=["GET"])
def list_items():
    items = Item.query.all()
    return jsonify([i.as_dict() for i in items])

@bp.route("/items/<int:item_id>", methods=["GET"])
def get_item(item_id):
    item = Item.query.get_or_404(item_id)
    return jsonify(item.as_dict())

@bp.route("/items/<int:item_id>", methods=["PUT"])
def update_item(item_id):
    item = Item.query.get_or_404(item_id)
    data = request.get_json() or {}
    item.name = data.get("name", item.name)
    item.description = data.get("description", item.description)
    db.session.commit()
    return jsonify(item.as_dict())

@bp.route("/items/<int:item_id>", methods=["DELETE"])
def delete_item(item_id):
    item = Item.query.get_or_404(item_id)
    db.session.delete(item)
    db.session.commit()
    return "", 204
