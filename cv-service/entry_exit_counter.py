from ultralytics import YOLO
import cv2

model = YOLO("yolov8n.pt")

entered_ids = set()

results = model.track(
    source="../data/videos/store.mp4",
    tracker="bytetrack.yaml",
    classes=[0],
    stream=True,
    persist=True
)

for result in results:

    frame = result.plot()

    if result.boxes is not None and result.boxes.id is not None:

        ids = result.boxes.id.cpu().numpy().astype(int)

        for person_id in ids:
            entered_ids.add(person_id)

    total_entered = len(entered_ids)

    cv2.putText(
        frame,
        f"Unique Visitors: {total_entered}",
        (20, 50),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        (0, 255, 0),
        2
    )

    cv2.imshow("Store Analytics", frame)

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cv2.destroyAllWindows()