import json
from pathlib import Path

try:
    from ._version import __version__
except ImportError:
    __version__ = "dev"

HERE = Path(__file__).parent.resolve()


def _jupyter_labextension_paths():
    with (HERE / "labextension" / "package.json").open() as f:
        data = json.load(f)
    return [{"src": "labextension", "dest": data["name"]}]
