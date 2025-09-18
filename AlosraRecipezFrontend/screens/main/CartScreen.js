import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../context/CartContext';
import CustomButton from '../../components/common/CustomButton';
import colors from '../../styles/colors';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const incrementQuantity = () => {
    if (item.number_of_people < 20) {
      onUpdateQuantity(item.id, item.number_of_people + 1);
    }
  };

  const decrementQuantity = () => {
    if (item.number_of_people > 1) {
      onUpdateQuantity(item.id, item.number_of_people - 1);
    }
  };

  return (
    <View style={styles.cartItem}>
      <Image
        source={{ uri: item.recipe.image_url || 'https://via.placeholder.com/80x80' }}
        style={styles.itemImage}
      />
      <View style={styles.itemContent}>
        <Text style={styles.itemName}>{item.recipe.name}</Text>
        <Text style={styles.itemPrice}>{item.calculated_price} BHD</Text>
        
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={[styles.quantityButton, item.number_of_people <= 1 && styles.disabledButton]}
            onPress={decrementQuantity}
            disabled={item.number_of_people <= 1}
          >
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityText}>{item.number_of_people}</Text>
          <TouchableOpacity
            style={[styles.quantityButton, item.number_of_people >= 20 && styles.disabledButton]}
            onPress={incrementQuantity}
            disabled={item.number_of_people >= 20}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => onRemove(item.id, item.recipe.name)}
      >
        <Ionicons name="trash-outline" size={20} color={colors.error} />
      </TouchableOpacity>
    </View>
  );
};

const CartScreen = ({ navigation }) => {
  const { cartItems, totalAmount, totalItems, updateCartItem, removeFromCart, isLoading } = useCart();

  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    const result = await updateCartItem(cartItemId, newQuantity);
    if (!result.success) {
      Alert.alert('Error', result.error);
    }
  };

  const handleRemoveItem = async (cartItemId, itemName) => {
    Alert.alert(
      'Remove Item',
      `Remove ${itemName} from your cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            const result = await removeFromCart(cartItemId);
            if (!result.success) {
              Alert.alert('Error', result.error);
            }
          }
        }
      ]
    );
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Please add some items to your cart before checkout.');
      return;
    }
    navigation.navigate('Checkout');
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Cart</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="basket-outline" size={80} color={colors.textLight} />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add some delicious recipes to get started!</Text>
          <CustomButton
            title="Browse Recipes"
            onPress={() => navigation.navigate('Home')}
            style={styles.browseButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cart</Text>
        <Text style={styles.itemCount}>{totalItems} items</Text>
      </View>

      <ScrollView style={styles.cartContent} showsVerticalScrollIndicator={false}>
        {cartItems.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemoveItem}
          />
        ))}
      </ScrollView>

      <View style={styles.bottomSection}>
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Subtotal</Text>
          <Text style={styles.totalAmount}>{totalAmount} BHD</Text>
        </View>
        <Text style={styles.deliveryNote}>Delivery fee will be calculated at checkout</Text>
        
        <CustomButton
          title="Go to checkout"
          onPress={handleCheckout}
          loading={isLoading}
          style={styles.checkoutButton}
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  itemCount: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  cartContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  itemContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: colors.textLight,
    opacity: 0.5,
  },
  quantityButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginHorizontal: 16,
  },
  removeButton: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  browseButton: {
    paddingHorizontal: 32,
  },
  bottomSection: {
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 18,
    color: colors.textPrimary,
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  deliveryNote: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  checkoutButton: {
    marginBottom: 0,
  },
});

export default CartScreen;