from ultralytics import YOLO
import cv2
import csv
from datetime import datetime

model = YOLO("yolov8n.pt")

entered_ids = set()

csv_file = open("visitor_analytics.csv", "w", newline="")
writer = csv.writer(csv_file)

writer.writerow(["timestamp", "unique_visitors"])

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

    total_visitors = len(entered_ids)

    writer.writerow([
        datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        total_visitors
    ])

    cv2.putText(
        frame,
        f"Visitors: {total_visitors}",
        (20, 50),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        (0, 255, 0),
        2
    )

    cv2.imshow("Store Analytics", frame)

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

csv_file.close()
cv2.destroyAllWindows()