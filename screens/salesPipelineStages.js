// salesPipelineStages.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://crm.homehustlerdubai.com/api';

const fetchSalesPipelineStages = async () => {
  const endpoint = '/sales-pipeline-stages';
  const localStorageKey = `request_${endpoint}`;

  try {
    const cachedData = await AsyncStorage.getItem(localStorageKey);

    if (cachedData) {
      return JSON.parse(cachedData);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`);

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();

    if (data.status === 'success') {
      await AsyncStorage.setItem(localStorageKey, JSON.stringify(data.data));
      return data.data;
    } else {
      console.error('Error fetching data:', data.error);
      return [];
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    return [];
  }
};

export default fetchSalesPipelineStages;
