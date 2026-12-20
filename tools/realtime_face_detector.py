"""
Fast & Low-Cost Real-Time Face Detection using OpenCV YuNet.

Key Specifications:
- Model Size: ~232 KB (ONNX)
- Dependency: Standard OpenCV (opencv-python) + Pillow/Tkinter fallback.
- Latency: ~3-7 ms per frame on standard CPU (150-300+ FPS capability).
- Output: Bounding Box (x, y, w, h), confidence score, and 5 facial landmarks.
"""

import os
import sys
import time
import urllib.request
import threading
from typing import List, Dict, Any, Optional, Tuple
import cv2
import numpy as np

MODEL_URL = "https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx"
DEFAULT_MODEL_PATH = os.path.join(os.path.dirname(__file__), "face_detection_yunet_2023mar.onnx")


class ThreadedCamera:
    """Non-blocking video capture thread to prevent frame buffer queuing and camera I/O lag."""

    def __init__(self, src: Any = 0, width: int = 640, height: int = 480):
        self.cap = cv2.VideoCapture(src)
        self.cap.set(cv2.CAP_PROP_FRAME_WIDTH, width)
        self.cap.set(cv2.CAP_PROP_FRAME_HEIGHT, height)
        self.ret, self.frame = self.cap.read()
        self.stopped = False
        self.lock = threading.Lock()

    def start(self):
        self.thread = threading.Thread(target=self._update, daemon=True)
        self.thread.start()
        return self

    def _update(self):
        while not self.stopped:
            ret, frame = self.cap.read()
            if not ret:
                self.stopped = True
                break
            with self.lock:
                self.ret = ret
                self.frame = frame

    def read(self) -> Tuple[bool, Optional[np.ndarray]]:
        with self.lock:
            return self.ret, self.frame.copy() if self.frame is not None else None

    def stop(self):
        self.stopped = True
        if hasattr(self, 'thread'):
            self.thread.join(timeout=1.0)
        self.cap.release()


class FastFaceDetector:
    """Ultra-lightweight real-time face detector powered by OpenCV YuNet."""

    def __init__(
        self,
        model_path: str = DEFAULT_MODEL_PATH,
        conf_threshold: float = 0.6,
        nms_threshold: float = 0.3,
        detect_width: int = 320,
        detect_height: int = 240,
    ):
        self.model_path = model_path
        self.conf_threshold = conf_threshold
        self.nms_threshold = nms_threshold
        self.detect_width = detect_width
        self.detect_height = detect_height

        self._ensure_model_exists()
        self._init_detector()

    def _ensure_model_exists(self):
        if not os.path.exists(self.model_path):
            os.makedirs(os.path.dirname(os.path.abspath(self.model_path)), exist_ok=True)
            print(f"Downloading lightweight YuNet model (~232 KB) to {self.model_path}...")
            req = urllib.request.Request(MODEL_URL, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req) as response, open(self.model_path, "wb") as out_file:
                out_file.write(response.read())
            print("Download complete.")

    def _init_detector(self):
        self.detector = cv2.FaceDetectorYN.create(
            model=self.model_path,
            config="",
            input_size=(self.detect_width, self.detect_height),
            score_threshold=self.conf_threshold,
            nms_threshold=self.nms_threshold,
            top_k=5000,
            backend_id=cv2.dnn.DNN_BACKEND_OPENCV,
            target_id=cv2.dnn.DNN_TARGET_CPU,
        )

    def detect(self, frame: np.ndarray) -> List[Dict[str, Any]]:
        """
        Detects faces in a frame.
        Internally scales the frame to (detect_width, detect_height) for low-cost inference,
        then projects coordinates back to the original frame dimensions.
        """
        orig_h, orig_w = frame.shape[:2]
        scale_x = orig_w / self.detect_width
        scale_y = orig_h / self.detect_height

        # Fast downscale for inference
        input_frame = cv2.resize(frame, (self.detect_width, self.detect_height), interpolation=cv2.INTER_LINEAR)

        _, raw_faces = self.detector.detect(input_frame)

        results = []
        if raw_faces is not None:
            for face in raw_faces:
                score = float(face[14])
                
                # Scale bounding box back to original coordinates
                x = int(face[0] * scale_x)
                y = int(face[1] * scale_y)
                w = int(face[2] * scale_x)
                h = int(face[3] * scale_y)

                # Clamp to frame dimensions
                x = max(0, x)
                y = max(0, y)
                w = min(orig_w - x, w)
                h = min(orig_h - y, h)

                # Scale 5 facial landmarks (right eye, left eye, nose, right mouth, left mouth)
                raw_landmarks = face[4:14].reshape((5, 2))
                landmarks = []
                for lx, ly in raw_landmarks:
                    landmarks.append((int(lx * scale_x), int(ly * scale_y)))

                results.append({
                    "bbox": (x, y, w, h),
                    "confidence": score,
                    "landmarks": {
                        "right_eye": landmarks[0],
                        "left_eye": landmarks[1],
                        "nose": landmarks[2],
                        "right_mouth": landmarks[3],
                        "left_mouth": landmarks[4],
                    }
                })

        return results

    def draw_faces(self, frame: np.ndarray, faces: List[Dict[str, Any]], fps: Optional[float] = None) -> np.ndarray:
        """Helper to render bounding boxes, landmarks, and FPS on the frame."""
        vis_frame = frame.copy()

        for face in faces:
            x, y, w, h = face["bbox"]
            conf = face["confidence"]

            # Draw bounding box
            cv2.rectangle(vis_frame, (x, y), (x + w, y + h), (0, 255, 0), 2)

            # Draw confidence label
            label = f"Face: {conf:.2f}"
            cv2.putText(
                vis_frame,
                label,
                (x, max(20, y - 8)),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.55,
                (0, 255, 0),
                2,
                cv2.LINE_AA,
            )

            # Draw landmarks (eyes: blue, nose: green, mouth: red)
            lm = face["landmarks"]
            cv2.circle(vis_frame, lm["right_eye"], 3, (255, 0, 0), -1)
            cv2.circle(vis_frame, lm["left_eye"], 3, (255, 0, 0), -1)
            cv2.circle(vis_frame, lm["nose"], 3, (0, 255, 0), -1)
            cv2.circle(vis_frame, lm["right_mouth"], 3, (0, 0, 255), -1)
            cv2.circle(vis_frame, lm["left_mouth"], 3, (0, 0, 255), -1)

        if fps is not None:
            cv2.putText(
                vis_frame,
                f"FPS: {fps:.1f}",
                (15, 30),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.8,
                (0, 255, 255),
                2,
                cv2.LINE_AA,
            )

        return vis_frame


class TkinterViewer:
    """Universal GUI fallback when OpenCV highgui is unavailable (e.g. headless opencv build)."""

    def __init__(self, detector: FastFaceDetector, camera: ThreadedCamera, width: int = 640, height: int = 480):
        import tkinter as tk
        self.tk = tk
        self.detector = detector
        self.camera = camera
        self.width = width
        self.height = height

        self.root = tk.Tk()
        self.root.title("Real-Time Face Detector (Press Q or Esc to Exit)")
        self.root.protocol("WM_DELETE_WINDOW", self.close)
        self.root.bind("<Escape>", lambda e: self.close())
        self.root.bind("q", lambda e: self.close())
        self.root.bind("Q", lambda e: self.close())

        self.canvas = tk.Canvas(self.root, width=width, height=height, bg="black")
        self.canvas.pack()

        self.prev_time = time.time()
        self.fps = 0.0
        self.running = True
        self.photo = None

    def update_frame(self):
        if not self.running:
            return
        from PIL import Image, ImageTk

        ret, frame = self.camera.read()
        if ret and frame is not None:
            curr_time = time.time()
            dt = curr_time - self.prev_time
            self.prev_time = curr_time
            if dt > 0:
                self.fps = 0.9 * self.fps + 0.1 * (1.0 / dt)

            faces = self.detector.detect(frame)
            vis = self.detector.draw_faces(frame, faces, fps=self.fps)

            # Convert BGR to RGB for PIL
            rgb_vis = cv2.cvtColor(vis, cv2.COLOR_BGR2RGB)
            img = Image.fromarray(rgb_vis)
            self.photo = ImageTk.PhotoImage(image=img)
            self.canvas.create_image(0, 0, image=self.photo, anchor=self.tk.NW)

        if self.running:
            self.root.after(10, self.update_frame)

    def run(self):
        self.update_frame()
        self.root.mainloop()

    def close(self):
        self.running = False
        self.root.quit()
        self.root.destroy()


def run_live(cam_id: int = 0):
    """Run real-time detection on a live webcam feed."""
    print("Initializing detector...")
    detector = FastFaceDetector(detect_width=320, detect_height=240)
    print("Starting webcam stream...")
    camera = ThreadedCamera(src=cam_id, width=640, height=480).start()

    # Determine whether OpenCV GUI works, or use Tkinter fallback
    use_opencv_gui = True
    try:
        cv2.namedWindow("test_probe", cv2.WINDOW_AUTOSIZE)
        cv2.destroyWindow("test_probe")
    except cv2.error:
        use_opencv_gui = False
        print("\n[NOTE] OpenCV was built without highgui (headless conflict).")
        print("Launching built-in Tkinter viewer window instead...\n")

    if not use_opencv_gui:
        try:
            viewer = TkinterViewer(detector, camera, width=640, height=480)
            viewer.run()
        finally:
            camera.stop()
        return

    # Standard OpenCV GUI loop
    prev_time = time.time()
    fps = 0.0

    try:
        while True:
            ret, frame = camera.read()
            if not ret or frame is None:
                continue

            curr_time = time.time()
            dt = curr_time - prev_time
            prev_time = curr_time
            if dt > 0:
                fps = 0.9 * fps + 0.1 * (1.0 / dt)

            # Detect
            faces = detector.detect(frame)

            # Render
            display_frame = detector.draw_faces(frame, faces, fps=fps)
            cv2.imshow("Real-Time Face Detector (Press Q or Esc to Exit)", display_frame)

            key = cv2.waitKey(1) & 0xFF
            if key in [ord("q"), ord("Q"), 27]:
                break
    finally:
        camera.stop()
        try:
            cv2.destroyAllWindows()
        except cv2.error:
            pass


if __name__ == "__main__":
    cam_index = 0
    if len(sys.argv) > 1 and sys.argv[1].isdigit():
        cam_index = int(sys.argv[1])
    run_live(cam_index)
