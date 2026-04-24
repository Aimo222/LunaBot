import numpy as np

class SensorFusion:
    def __init__(self):
        # State vector [x, y, theta, v, omega]
        self.state = np.zeros(5)
        # State covariance matrix
        self.P = np.eye(5) * 0.1
        # Process noise covariance
        self.Q = np.eye(5) * 0.01
        # Measurement noise covariance
        self.R = np.eye(3) * 0.05
        
        self.last_time = None

    def predict(self, dt):
        """
        Predict the next state based on current velocity and yaw rate.
        """
        x, y, theta, v, omega = self.state
        
        # State transition function (Constant Velocity Model)
        self.state[0] += v * np.cos(theta) * dt
        self.state[1] += v * np.sin(theta) * dt
        self.state[2] += omega * dt
        
        # Jacobian of the state transition function
        F = np.eye(5)
        F[0, 2] = -v * np.sin(theta) * dt
        F[0, 3] = np.cos(theta) * dt
        F[1, 2] = v * np.cos(theta) * dt
        F[1, 3] = np.sin(theta) * dt
        F[2, 4] = dt
        
        # Update covariance
        self.P = F @ self.P @ F.T + self.Q
        return self.state

    def update(self, measurement):
        """
        Update the state estimate with wheel odometry and IMU data.
        measurement: [v_measured, omega_measured, theta_measured]
        """
        # Measurement matrix (Direct observation of v, omega, and theta)
        H = np.zeros((3, 5))
        H[0, 3] = 1 # linear velocity
        H[1, 4] = 1 # angular velocity
        H[2, 2] = 1 # heading
        
        # Innovation
        y = measurement - (H @ self.state)
        # Innovation covariance
        S = H @ self.P @ H.T + self.R
        # Kalman Gain
        K = self.P @ H.T @ np.linalg.inv(S)
        
        # Updated state and covariance
        self.state = self.state + (K @ y)
        self.P = (np.eye(5) - (K @ H)) @ self.P
        
        return self.state

if __name__ == "__main__":
    fusion = SensorFusion()
    # Mock update
    print("Initial Pose:", fusion.state[:3])
    fusion.predict(0.1)
    fusion.update([0.5, 0.1, 0.01])
    print("Updated Pose:", fusion.state[:3])
