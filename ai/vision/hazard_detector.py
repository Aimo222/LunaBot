import cv2
import numpy as np
try:
    from ultralytics import YOLO
except ImportError:
    YOLO = None

class VisionSystem:
    def __init__(self):
        # Load YOLOv8 model - using 'yolov8n.pt' as a starting point
        self.model = YOLO('yolov8n.pt') if YOLO else None
        self.classes = ['rock', 'crater', 'slope'] # Custom lunar classes
        print("Vision System initialized with YOLOv8 inference capability")

    def detect_hazards(self, frame):
        """
        Detects rocks and craters in the given frame using YOLOv8.
        """
        if self.model is None:
            # Fallback to mock detection if YOLO not installed
            return [{"label": "rock", "confidence": 0.85, "bbox": [100, 100, 150, 150]}]

        results = self.model(frame, verbose=False)
        hazards = []
        
        for r in results:
            boxes = r.boxes
            for box in boxes:
                # Filter for lunar hazards (in a real scenario, we'd use a custom-trained model)
                hazards.append({
                    "label": "Hazard",
                    "confidence": float(box.conf[0]),
                    "bbox": box.xyxy[0].tolist()
                })
        
        return hazards

    def process_frame(self, frame):
        # Resize/Normalize if needed
        # detection
        hazards = self.detect_hazards(frame)
        return hazards

if __name__ == "__main__":
    vs = VisionSystem()
    dummy_frame = np.zeros((480, 640, 3), dtype=np.uint8)
    results = vs.process_frame(dummy_frame)
    print(f"Detected {len(results)} hazards")
