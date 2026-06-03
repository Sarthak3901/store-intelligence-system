from ultralytics import YOLO

model = YOLO("yolov8n.pt")

results = model.track(
    source="../data/videos/store.mp4",
    tracker="bytetrack.yaml",
    classes=[0],
    save=True,
    conf=0.4,
    show=False
)

print("Tracking completed!")