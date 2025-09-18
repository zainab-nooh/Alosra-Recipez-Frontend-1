import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import colors from '../../styles/colors';

const RecipeCard = ({ recipe, onPress, style }) => {
  return (
    <TouchableOpacity style={[styles.container, style]} onPress={() => onPress(recipe)}>
      <Image
        source={{ uri: recipe.image_url || 'https://via.placeholder.com/300x200' }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>{recipe.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{recipe.description}</Text>
        
        <View style={styles.footer}>
          <Text style={styles.price}>From {recipe.base_price} BHD</Text>
          <View style={styles.timeContainer}>
            <Text style={styles.time}>⏱️ {recipe.prep_time_minutes}min</Text>
          </View>
        </View>
        
        <View style={styles.difficultyContainer}>
          <Text style={[styles.difficulty, getDifficultyStyle(recipe.difficulty)]}>
            {recipe.difficulty}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const getDifficultyStyle = (difficulty) => {
  switch (difficulty) {
    case 'easy':
      return { backgroundColor: colors.success, color: '#FFFFFF' };
    case 'medium':
      return { backgroundColor: colors.warning, color: '#FFFFFF' };
    case 'hard':
      return { backgroundColor: colors.error, color: '#FFFFFF' };
    default:
      return { backgroundColor: colors.textLight, color: '#FFFFFF' };
  }
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  difficultyContainer: {
    alignItems: 'flex-start',
  },
  difficulty: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    overflow: 'hidden',
  },
});

export default RecipeCard;