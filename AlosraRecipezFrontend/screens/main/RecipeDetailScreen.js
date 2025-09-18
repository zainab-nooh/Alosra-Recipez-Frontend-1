import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../context/CartContext';
import CustomButton from '../../components/common/CustomButton';
import colors from '../../styles/colors';

const RecipeDetailScreen = ({ route, navigation }) => {
  const { recipe } = route.params;
  const [peopleCount, setPeopleCount] = useState(1);
  const { addToCart, isLoading } = useCart();

  const calculatePrice = () => {
    return (parseFloat(recipe.base_price) * peopleCount).toFixed(2);
  };

  const handleAddToCart = async () => {
    const result = await addToCart({
      recipe_id: recipe.id,
      number_of_people: peopleCount
    });

    if (result.success) {
      Alert.alert(
        'Added to Cart!',
        `${recipe.name} for ${peopleCount} people has been added to your cart.`,
        [
          { text: 'Continue Shopping', style: 'default' },
          { text: 'View Cart', onPress: () => navigation.navigate('Cart') }
        ]
      );
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const incrementPeople = () => {
    if (peopleCount < 20) {
      setPeopleCount(peopleCount + 1);
    }
  };

  const decrementPeople = () => {
    if (peopleCount > 1) {
      setPeopleCount(peopleCount - 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.favoriteButton}>
            <Ionicons name="heart-outline" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Recipe Image */}
        <Image
          source={{ uri: recipe.image_url || 'https://via.placeholder.com/400x300' }}
          style={styles.recipeImage}
          resizeMode="cover"
        />

        {/* Recipe Content */}
        <View style={styles.content}>
          <Text style={styles.recipeName}>{recipe.name}</Text>
          <Text style={styles.categoryName}>{recipe.category?.name}</Text>
          
          <View style={styles.recipeStats}>
            <View style={styles.statItem}>
              <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
              <Text style={styles.statText}>{recipe.prep_time_minutes} mins</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="bar-chart-outline" size={20} color={colors.textSecondary} />
              <Text style={styles.statText}>{recipe.difficulty}</Text>
            </View>
          </View>

          <Text style={styles.description}>{recipe.description}</Text>

          {/* People Counter */}
          <View style={styles.peopleSection}>
            <Text style={styles.sectionTitle}>Number of People</Text>
            <View style={styles.counterContainer}>
              <TouchableOpacity
                style={[styles.counterButton, peopleCount <= 1 && styles.disabledButton]}
                onPress={decrementPeople}
                disabled={peopleCount <= 1}
              >
                <Text style={styles.counterButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.counterText}>{peopleCount}</Text>
              <TouchableOpacity
                style={[styles.counterButton, peopleCount >= 20 && styles.disabledButton]}
                onPress={incrementPeople}
                disabled={peopleCount >= 20}
              >
                <Text style={styles.counterButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Price Display */}
          <View style={styles.priceSection}>
            <Text style={styles.priceLabel}>Total Price</Text>
            <Text style={styles.totalPrice}>{calculatePrice()} BHD</Text>
          </View>
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View style={styles.bottomSection}>
        <CustomButton
          title="Add to Cart"
          onPress={handleAddToCart}
          loading={isLoading}
          style={styles.addToCartButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  backButton: {
    padding: 8,
    backgroundColor: colors.background,
    borderRadius: 20,
  },
  favoriteButton: {
    padding: 8,
    backgroundColor: colors.background,
    borderRadius: 20,
  },
  recipeImage: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 20,
  },
  recipeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
    marginBottom: 16,
  },
  recipeStats: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  statText: {
    marginLeft: 4,
    fontSize: 14,
    color: colors.textSecondary,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textPrimary,
    marginBottom: 24,
  },
  peopleSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: colors.textLight,
    opacity: 0.5,
  },
  counterButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  counterText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginHorizontal: 24,
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.backgroundGray,
    borderRadius: 12,
  },
  priceLabel: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  bottomSection: {
    padding: 20,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  addToCartButton: {
    marginBottom: 0,
  },
});

export default RecipeDetailScreen;