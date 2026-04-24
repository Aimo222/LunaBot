import numpy as np

class SLAMMapper:
    def __init__(self, size=100, resolution=0.1):
        """
        Simple 2D Occupancy Grid Mapper.
        size: Size of the map in meters.
        resolution: Meters per cell.
        """
        self.grid_size = int(size / resolution)
        self.resolution = resolution
        # 0.5: unknown, 1: occupied, 0: free
        self.grid = np.ones((self.grid_size, self.grid_size)) * 0.5
        self.origin = np.array([size/2, size/2])

    def update_map(self, robot_pose, lidar_ranges, angles):
        """
        Update map using LiDAR data.
        robot_pose: [x, y, theta]
        lidar_ranges: array of distances
        angles: array of angles corresponding to ranges
        """
        rx, ry, rtheta = robot_pose
        
        for dist, angle in zip(lidar_ranges, angles):
            if dist > 10.0: continue # Max range ignore
            
            # Map coordinates of the hit
            world_x = rx + dist * np.cos(rtheta + angle)
            world_y = ry + dist * np.sin(rtheta + angle)
            
            # Grid coordinates
            gx = int((world_x + self.origin[0]) / self.resolution)
            gy = int((world_y + self.origin[1]) / self.resolution)
            
            if 0 <= gx < self.grid_size and 0 <= gy < self.grid_size:
                self.grid[gx, gy] = 1.0 # Occupied
                
        return self.grid

    def get_map_data(self):
        # Return a downsampled or compressed version for transmission
        return self.grid[::4, ::4].tolist()

if __name__ == "__main__":
    mapper = SLAMMapper()
    print("Mapper initialized. Grid size:", mapper.grid_size)
