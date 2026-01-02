from flask import Blueprint
from CTFd import utils
import time

def load(app):
    bp = Blueprint(
        "ctfd_event_countdown",
        __name__,
        static_folder="assets",                                   # chemin disque: ./assets
        static_url_path="/plugins/ctfd-event-countdown/assets"    # URL publique
    )
    app.register_blueprint(bp)

    # Hooks Jinja existants
    app.jinja_env.globals.update(ctf_starts_in=ctf_starts_in)
    app.jinja_env.globals.update(ctf_ends_in=ctf_ends_in)

def ctf_starts_in():
    start = utils.get_config("start")
    if start:
        start = int(start); now = int(time.time())
        if start > now: return start - now
    return 0

def ctf_ends_in():
    end = utils.get_config("end")
    if end:
        end = int(end); now = int(time.time())
        if end > now: return end - now
    return 0
