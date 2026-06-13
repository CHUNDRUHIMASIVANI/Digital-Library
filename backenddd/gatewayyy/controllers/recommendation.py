from flask import Blueprint

recommendation_bp = Blueprint(
    "recommendation",
    __name__
)

@recommendation_bp.route(
    "/recommendations"
)

def recommendations():

    return {

        "books": [

            "Atomic Habits",

            "Rich Dad Poor Dad",

            "The Alchemist"

        ]
    }