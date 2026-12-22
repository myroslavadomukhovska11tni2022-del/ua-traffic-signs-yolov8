# 🚀 Детекція дорожніх знаків (YOLOv8n fine-tuned)
[![Demo](https://img.shields.io/badge/Demo-Live-green)](https://myroslavadomukhovska11tni2022-del.github.io/ua-traffic-signs-yolov8/)
## 📖 Опис
Практичний веб-проєкт комп'ютерного зору для виявлення та класифікації дорожніх знаків (10 класів: обмеження швидкості та заборони поворотів) на базі донавченої моделі YOLOv8n. Навчання та валідація виконані в Google Colab на GPU Tesla T4, а веб-інтерфейс реалізовано через Gradio та вітрину на GitHub Pages.
## ✨ Функціональність
- ✅ Детекція 10 класів дорожніх знаків із налаштуванням порогу впевненості (`conf`)
- ✅ Інтерактивний веб-інтерфейс Gradio у блокноті Colab (з обробкою помилок і контролем розміру кадру)
- ✅ Веб-вітрина метрик, графіків валідації та фільтрації класів на GitHub Pages
## 🛠️ Технології
- Python 3.10+ / PyTorch / Ultralytics YOLOv8 (`yolov8n.pt`)
- Gradio / Google Colab (Tesla T4)
- HTML5 / CSS3 / JavaScript (GitHub Pages)
## 🚀 Швидкий старт
```bash
git clone [https://github.com/myroslavadomukhovska11tni2022-del/ua-traffic-signs-yolov8.git](https://github.com/myroslavadomukhovska11tni2022-del/ua-traffic-signs-yolov8.git)
cd ua-traffic-signs-yolov8
