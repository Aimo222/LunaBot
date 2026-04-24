# LunaBot: Autonomous Lunar Exploration AI

LunaBot is a high-performance autonomous robotic system designed for navigation and exploration in the challenging terrain of the Moon. It leverages Reinforcement Learning, Computer Vision, and SLAM to operate independently under extreme conditions.

## 🚀 Key Features

*   **🧠 AI-Driven Navigation**: Uses PPO/DQN for intelligent path planning in unknown terrain.
*   **👁️ Intelligent Vision**: Deep learning-based hazard detection (Rocks, Craters, Slopes).
*   **🗺️ SLAM Mapping**: Real-time 2D/3D mapping without GPS dependency.
*   **🔄 Sensor Fusion**: Integrated LiDAR, IMU, and Camera data via Kalman Filtering.
*   **🌐 Command Dashboard**: Modern Next.js dashboard for real-time monitoring and manual override.
*   **⚡ Offline Autonomy**: Capable of making local decisions to handle communication delays.

## 🧱 Tech Stack

*   **AI/ML**: Python, PyTorch, Stable Baselines3, YOLOv8.
*   **Robotics**: ROS2 (Humble/Foxy), Gazebo, Rviz2.
*   **Backend**: FastAPI, WebSockets, PostgreSQL.
*   **Frontend**: Next.js, Tailwind CSS, Lucide Icons.
*   **Simulation**: Gazebo Harmonic/Classic, URDF/Xacro.

## 🛠️ Project Structure

*   `/simulation`: ROS2 packages and Gazebo environments.
*   `/ai`: Neural network models and RL training loops.
*   `/backend`: API service and telemetry handling.
*   `/frontend`: Monitoring dashboard.
*   `/docs`: System architecture and design documentation.

## 📖 Getting Started

### Prerequisites
- Node.js (v18+)
- Python 3.10+
- `pip install fastapi uvicorn gymnasium stable-baselines3 ultralytics numpy opencv-python sqlalchemy`

### Running the System
To start both the Mission Control dashboard and the integrated backend, run the following command in PowerShell:

```powershell
./start_lunabot.ps1
```

### Navigating the Interface
- **Dashboard**: `http://localhost:3000` - Real-time telemetry, map, and emergency controls.
- **Analytics**: `http://localhost:3000/analytics` - Performance KPIs and precision trends.
- **API Docs**: `http://localhost:8000/docs` - Interactive Swagger documentation.

## ⚖️ License
(LunaBot Open Source License)
