from ultralytics import YOLO

model = YOLO("yolov8n.pt")

results = model.predict(
    source="../data/videos/store.mp4",
    save=True,
    conf=0.4
)

print("Video processing completed!")
