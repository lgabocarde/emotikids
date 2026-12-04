from pathlib import Path
import subprocess, sys, tempfile, re

root = Path(__file__).resolve().parent
edge = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")
if not edge.exists():
    print("SMOKE_SKIP Edge no disponible")
    raise SystemExit(2)

sizes = [(390, 844), (1440, 900)]
for width, height in sizes:
    with tempfile.TemporaryDirectory(prefix="emotikids-edge-") as profile:
        cmd = [str(edge), "--headless=new", "--disable-gpu", "--allow-file-access-from-files",
               f"--user-data-dir={profile}", f"--window-size={width},{height}",
               "--virtual-time-budget=5000", "--dump-dom", (root / "smoke.html").as_uri() + f"?width={width}&height={height}"]
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=30, encoding="utf-8", errors="replace")
        output = result.stdout
        match = re.search(r'<pre[^>]*data-status="pass"[^>]*>(SMOKE_PASS[^<]+)', output)
        if result.returncode != 0 or not match:
            print(f"SMOKE_FAIL {width}x{height} exit={result.returncode}")
            failure = re.search(r'<pre[^>]*data-status="fail"[^>]*>([^<]+)', output)
            print(failure.group(1) if failure else output[-3000:])
            print(result.stderr[-1000:])
            raise SystemExit(1)
        print(match.group(1))
print("SMOKE_SUMMARY 2/2 passed")
