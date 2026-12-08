import json
import subprocess

import psutil

# Read once with Windows CIM (the source msinfo32 uses). No serial numbers.
QUERY = r"""
[Console]::OutputEncoding = [Text.Encoding]::UTF8
@{
  pc = Get-CimInstance Win32_ComputerSystem | Select-Object Manufacturer, Model
  os = Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, OSArchitecture
  bios = Get-CimInstance Win32_BIOS | Select-Object SMBIOSBIOSVersion
  cpu = @(Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors, MaxClockSpeed)
  gpu = @(Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion)
  ram = @(Get-CimInstance Win32_PhysicalMemory | Select-Object DeviceLocator, Capacity, Speed)
  slots = (Get-CimInstance Win32_PhysicalMemoryArray | Measure-Object MemoryDevices -Sum).Sum
} | ConvertTo-Json -Depth 4 -Compress
"""


def gb(value):
    return f"{value / 1024**3:.1f} GB"


def read_hardware():
    try:
        out = subprocess.run(["powershell", "-NoProfile", "-Command", QUERY],
                             capture_output=True, encoding="utf-8", timeout=30, check=True)
        return json.loads(out.stdout)
    except (OSError, subprocess.SubprocessError, ValueError) as error:
        print("Hardware details unavailable:", error)
        return {}


HARDWARE = read_hardware()


def card(title, rows):
    return {"title": title, "rows": [[k, str(v)] for k, v in rows if v not in (None, "")]}


def system_cards():
    pc, os_info = HARDWARE.get("pc") or {}, HARDWARE.get("os") or {}
    sticks = HARDWARE.get("ram") or []
    memory = psutil.virtual_memory()

    cpu_rows = []
    for c in HARDWARE.get("cpu") or []:
        cpu_rows += [("Name", c.get("Name")), ("Cores", c.get("NumberOfCores")),
                     ("Logical processors", c.get("NumberOfLogicalProcessors")),
                     ("Max clock (MHz)", c.get("MaxClockSpeed"))]

    gpu_rows = []
    for g in HARDWARE.get("gpu") or []:
        gpu_rows += [("Name", g.get("Name")), ("Driver", g.get("DriverVersion"))]

    ram_rows = [("Usable", gb(memory.total)), ("In use", f"{gb(memory.used)} ({memory.percent}%)"),
                ("Available", gb(memory.available))]
    if HARDWARE.get("slots"):
        ram_rows.append(("Slots filled", f"{len(sticks)} of {HARDWARE['slots']}"))
    for s in sticks:
        ram_rows.append((s.get("DeviceLocator") or "Module",
                         f"{gb(int(s.get('Capacity') or 0))}, {s.get('Speed') or '?'} MT/s"))

    disk_rows = []
    for part in psutil.disk_partitions():
        try:
            use = psutil.disk_usage(part.mountpoint)
        except OSError:
            continue  # empty or locked drive
        disk_rows.append((part.device, f"{gb(use.used)} used of {gb(use.total)} ({use.percent}%)"))

    cards = [
        card("Computer", [("Manufacturer", pc.get("Manufacturer")), ("Model", pc.get("Model")),
                          ("BIOS", (HARDWARE.get("bios") or {}).get("SMBIOSBIOSVersion"))]),
        card("Processor", cpu_rows),
        card("Graphics", gpu_rows),
        card("Memory", ram_rows),
        card("Storage", disk_rows),
        card("Windows", [("Edition", os_info.get("Caption")), ("Version", os_info.get("Version")),
                         ("Type", os_info.get("OSArchitecture"))]),
    ]
    return [c for c in cards if c["rows"]]