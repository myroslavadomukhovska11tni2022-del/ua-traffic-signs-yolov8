# 🚀 Детекція дорожніх знаків (YOLOv8n fine-tuned)
[![Demo](https://img.shields.io/badge/Demo-GitHub%20Pages-green)](https://myroslavadomukhovska11tni2022-del.github.io/ua-traffic-signs-yolov8/)
## 📖 Опис
Практичний веб-проєкт комп'ютерного зору для виявлення 10 класів дорожніх знаків (обмеження швидкості та заборони поворотів) на базі донавченої моделі YOLOv8n. Навчання та валідація виконані в Google Colab на GPU Tesla T4, вітрина метрик і графіків опублікована на GitHub Pages, а інтерактивна детекція запускається через Gradio у блокноті Colab.
## ✨ Функціональність
- ✅ Детекція 10 класів дорожніх знаків (`limit40`–`limit120`, `not_go_straight`, `not_turn_left`, `not_turn_right`, `not_u_turn_left`, `not_u_turn_right`)
- ✅ Веб-вітрина на GitHub Pages з метриками, фільтром класів, графіками валідації (`val_batch0_pred.jpg`, `confusion_matrix_normalized.svg`) та клієнтським переглядом фото
- ✅ Інтерактивний запуск моделі через Gradio у блокноті `UA_traffic_sings.ipynb` (посилання `gradio.live` оновлюється під час активної сесії Colab)
## 🛠️ Технології
- Python 3.10+ / PyTorch / Ultralytics YOLOv8 (`yolov8n.pt`)
- Gradio / Google Colab (Tesla T4)
- HTML5 / CSS3 / JavaScript (GitHub Pages)
## 🚀 Швидкий старт
```bash
git clone [https://github.com/myroslavadomukhovska11tni2022-del/ua-traffic-signs-yolov8.git](https://github.com/myroslavadomukhovska11tni2022-del/ua-traffic-signs-yolov8.git)
cd ua-traffic-signs-yolov8
