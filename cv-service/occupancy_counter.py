from ultralytics import YOLO
import cv2

model = YOLO("yolov8n.pt")

results = model.track(
    source="../data/videos/store.mp4",
    tracker="bytetrack.yaml",
    classes=[0],
    stream=True
)

for result in results:

    frame = result.plot()

    count = len(result.boxes) if result.boxes is not None else 0

    cv2.putText(
        frame,
        f"People Count: {count}",
        (20, 50),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        (0, 255, 0),
        2
    )

    cv2.imshow("Store Intelligence", frame)

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cv2.destroyAllWindows()