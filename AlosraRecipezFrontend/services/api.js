import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/constants';

// Get base URL with development device support
const getBaseURL = () => {
	const baseURL = process.env.EXPO_PUBLIC_ArPI_BASE_URL || 'https://alosra-recipez-backend.onrender.com';
	
	// For development on physical device, replace localhost with your computer's IP
	// if (__DEV__ && (baseURL.includes('localhost') || baseURL.includes('10.1.93.175') || baseURL.includes('127.0.0.1'))) {
	// 	// Example for device testing: return baseURL.replace('127.0.0.1', '192.168.x.x');
	// 	return baseURL;
	// }
	
	return baseURL;
};

const BASE_URL = getBaseURL();



const api = axios.create({
	baseURL: BASE_URL,
	timeout: 10000,
	headers: {
		'Content-Type': 'application/json',
	},
});

// Request interceptor to add auth token
api.interceptors.request.use(
	async (config) => {
		try {
			const token = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
			if (token) {
				config.headers.Authorization = `Bearer ${token}`;
			}
		} catch (error) {
			console.error('Error getting token:', error);
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

// Response interceptor for error handling
api.interceptors.response.use(
	(response) => response,

	async (error) => {
		if (error.response?.status === 401) {
			// Token expired, clear storage
			await AsyncStorage.multiRemove([
				STORAGE_KEYS.ACCESS_TOKEN, 
				STORAGE_KEYS.REFRESH_TOKEN, 
				STORAGE_KEYS.USER_DATA
			]);
			// Navigation to login will be handled by AuthContext
		}
		return Promise.reject(error);
	}
);

export default api;