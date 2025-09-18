import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import colors from '../../styles/colors';

const SplashScreen = ({ navigation }) => {
  const { checkAuthStatus, isAuthenticated } = useAuth();

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Check if user is already authenticated
        await checkAuthStatus();
        
        // After 3 seconds, navigate based on auth status
        setTimeout(() => {
          if (isAuthenticated) {
            // User is already logged in, this will be handled by AppNavigator
            // which will show MainNavigator instead of AuthNavigator
          } else {
            // User is not logged in, go to SignUp first (as per your wireframe)
            navigation.replace('SignUp');
          }
        }, 3000);
        
      } catch (error) {
        console.log('Error during initialization:', error);
        // If there's an error, go to SignUp after 3 seconds
        setTimeout(() => {
          navigation.replace('SignUp');
        }, 3000);
      }
    };

    initializeApp();
  }, [navigation, checkAuthStatus, isAuthenticated]);

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>AlosraRecipez</Text>
      <Text style={styles.tagline}>Fresh ingredients, delivered</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
});

export default SplashScreen;