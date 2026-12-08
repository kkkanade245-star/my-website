from flask import Flask, render_template
app = Flask(__name__)
@app.route('/')
def home():
    return render_template('index.html')
@app.route('/games')
def games():
    return render_template('games.html')
@app.route('/game/snake')
def snake():
    return render_template('snake.html')
@app.route('/game/flappy')
def flappy():
    return render_template('flappy.html')
@app.route('/game/ttt')
def ttt():
    return render_template('ttt.html')
@app.route('/game/runner')
def runner():
    return render_template('runner.html')
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
