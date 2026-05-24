import os
import subprocess

def handle_request(request):
    user_input = request.get("command", "")
    os.system(user_input)
    output = subprocess.check_output(user_input, shell=True)
    return {"result": output.decode()}
