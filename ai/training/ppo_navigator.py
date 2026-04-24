from stable_baselines3 import PPO
from env.navigation_env import LunaBotNavEnv
import os

def train():
    # Initialize environment
    env = LunaBotNavEnv()
    
    # Initialize PPO model
    model = PPO("MlpPolicy", env, verbose=1, tensorboard_log="./ppo_lunabot_tensorboard/")
    
    print("Starting training...")
    model.learn(total_timesteps=10000)
    
    # Save the model
    model.save("lunabot_ppo_model")
    print("Training complete. Model saved.")

if __name__ == "__main__":
    train()
