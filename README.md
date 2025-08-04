# 🌦️ Weather Dashboard with Chatbot

A Flask-based web application that combines a real-time **weather dashboard** with an interactive **AI chatbot**. The chatbot can answer your queries and provide a smart interface alongside local weather updates.

![Demo Screenshot](demo.png)

---

## 🚀 Features

- 🌍 Displays current weather for your location  
- 💬 AI-powered chatbot for conversations  
- 📱 Responsive web UI  
- 🔌 Built using Flask, OpenAI, and browser geolocation API  

---

## 🖥️ Project Structure

weather-dashboard-chatbot/  
│  
├── app.py # Flask backend server  
├── requirements.txt # Python dependencies  
├── README.md # Project overview and setup instructions  
├── demo.gif / demo.png # (Optional) Demo image/video of project  
│  
├── templates/  
│ └── index.html # Frontend UI (HTML)  
│  
├── static/  
│ ├── style.css # Styling (CSS)  
│ └── script.js # Chatbot logic and weather fetch (JavaScript)  
│  
└── .env # (Optional) Environment variables like API keys  

---

## ⚙️ Setup Instructions

### 1. 📦 Clone the Repository

```bash
git clone https://github.com/your-username/weather-dashboard-chatbot.git
cd weather-dashboard-chatbot

2. 🐍 Set Up Virtual Environment (Optional but Recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

3. 📥 Install Dependencies
pip install -r requirements.txt

4. 🔑 Setup Environment Variables (Optional)
OPENAI_API_KEY=your_api_key_here

5. ▶️ Run the App
python app.py
Visit http://127.0.0.1:5000 in your browser.