import random

def predict_severity(disaster_type):
    levels = ["LOW", "MEDIUM", "HIGH", "CRITICAL"]
    return random.choice(levels)

print(predict_severity("flood"))