import os
import socket
import time

import psutil
import requests

from system_info import system_cards

URL = "http://127.0.0.1:4000/api/agent/snapshot"
TOKEN = os.environ["AGENT_TOKEN"]


def snapshot():
    ports = set()
    for c in psutil.net_connections(kind="inet"):
        tcp = c.type == socket.SOCK_STREAM
        listening = c.status == psutil.CONN_LISTEN if tcp else not c.raddr
        if c.laddr and listening:
            ports.add(f"{'TCP' if tcp else 'UDP'} {c.laddr.port}")
    return {
        "cpu": psutil.cpu_percent(interval=1),
        "memory": psutil.virtual_memory().percent,
        "ports": sorted(ports),
        "system": system_cards(),
        "adapters": {name: s.isup for name, s in psutil.net_if_stats().items()},
    }


session = requests.Session()
session.trust_env = False  # never send local data through a proxy
while True:
    try:
        session.post(URL, json=snapshot(), headers={"x-agent-token": TOKEN}, timeout=3).raise_for_status()
    except (requests.RequestException, psutil.Error) as error:
        print("Retrying:", error)
    time.sleep(4)