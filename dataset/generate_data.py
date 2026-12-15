import pandas as pd
import numpy as np
from datetime import datetime, timedelta

def generate_synthetic_data(num_samples=1000):
    np.random.seed(42)
    
    data = {
        'Daily Time Spent on Site': np.random.normal(65, 15, num_samples),
        'Age': np.random.randint(18, 65, num_samples),
        'Area Income': np.random.normal(55000, 10000, num_samples),
        'Daily Internet Usage': np.random.normal(180, 40, num_samples),
        'Ad Topic Line': [f"Topic {i}" for i in range(num_samples)],
        'City': [f"City {i % 50}" for i in range(num_samples)],
        'Male': np.random.randint(0, 2, num_samples),
        'Country': np.random.choice(['USA', 'UK', 'Canada', 'Germany', 'France', 'India', 'Japan', 'Brazil'], num_samples),
        'Timestamp': [datetime.now() - timedelta(minutes=np.random.randint(0, 100000)) for i in range(num_samples)],
        'Device': np.random.choice(['Mobile', 'Desktop', 'Tablet'], num_samples, p=[0.5, 0.4, 0.1]),
        'Browser': np.random.choice(['Chrome', 'Safari', 'Firefox', 'Edge'], num_samples, p=[0.6, 0.2, 0.1, 0.1]),
    }
    
    # Stronger logic for 'Clicked on Ad'
    # Mobile devices and Safari/Chrome have slightly higher fraud probability in this synthetic scenario
    device_boost = {'Mobile': 1.5, 'Desktop': 1.0, 'Tablet': 1.2}
    browser_boost = {'Chrome': 1.1, 'Safari': 1.3, 'Firefox': 1.0, 'Edge': 1.0}
    
    z = (data['Daily Time Spent on Site'] - 65) / 15 * 2.0 + \
        (180 - data['Daily Internet Usage']) / 40 * 2.0 + \
        (data['Age'] - 40) / 20 * 1.0 + \
        (data['Area Income'] - 55000) / 10000 * 0.5 + \
        np.array([device_boost[d] for d in data['Device']]) + \
        np.array([browser_boost[b] for b in data['Browser']])
    
    prob = 1 / (1 + np.exp(-z)) 
    data['Clicked on Ad'] = np.random.binomial(1, prob)
    
    df = pd.DataFrame(data)
    df.to_csv('dataset/ad_click_dataset.csv', index=False)
    print(f"Generated {num_samples} samples in dataset/ad_click_dataset.csv")

if __name__ == "__main__":
    generate_synthetic_data()
