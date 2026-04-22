from flask import Flask, render_template
import os

# ✅ THIS MUST COME FIRST
app = Flask(__name__)

# THEN your route
@app.route('/')
def home():
    image_folder = 'static/images'
    images = os.listdir(image_folder)

    # sort properly
    images.sort(key=lambda x: int(''.join(filter(str.isdigit, x)) or 0))

    images = [f"/static/images/{img}" for img in images]

    return render_template('index.html', images=images)

# run app
if __name__ == '__main__':
    app.run(debug=True)