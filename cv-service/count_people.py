from ultralytics import YOLO

model = YOLO("yolov8n.pt")

results = model.predict(
    source="../data/videos/store.mp4",
    classes=[0],  # person only
    save=True,
    conf=0.4
)

print("Person detection completed!")