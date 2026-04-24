class CommandService:
    def __init__(self):
        self.emergency_stop = False
        self.current_command = "IDLE"

    def execute_command(self, cmd_json):
        """
        Process incoming control commands from the dashboard.
        """
        command = cmd_json.get("type", "IDLE")
        
        if command == "EMERGENCY_STOP":
            self.emergency_stop = True
            self.current_command = "STOPPED"
            print("!!! EMERGENCY STOP ACTIVATED !!!")
            return {"status": "SUCCESS", "state": "ESTOP"}
        
        if self.emergency_stop and command != "RESET":
            return {"status": "BLOCKED", "reason": "ESTOP_ACTIVE"}

        if command == "MOVE":
            linear = cmd_json.get("linear", 0.0)
            angular = cmd_json.get("angular", 0.0)
            self.current_command = f"MOVING({linear}, {angular})"
            return {"status": "EXECUTING", "command": self.current_command}

        if command == "RESET":
            self.emergency_stop = False
            self.current_command = "IDLE"
            print("System Reset Successful")
            return {"status": "SUCCESS", "state": "IDLE"}

        return {"status": "UNKNOWN_COMMAND"}
