import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import colors from '../../styles/colors';

const CategoryTabs = ({ categories, selectedCategory, onCategorySelect }) => {
  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryTab,
              selectedCategory?.id === category.id && styles.selectedTab
            ]}
            onPress={() => onCategorySelect(category)}
          >
            <View style={styles.categoryCircle}>
              {/* You can add category icons here */}
              <Text style={styles.categoryEmoji}>🍽️</Text>
            </View>
            <Text style={[
              styles.categoryName,
              selectedCategory?.id === category.id && styles.selectedTabText
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  scrollContainer: {
    paddingHorizontal: 16,
  },
  categoryTab: {
    alignItems: 'center',
    marginRight: 20,
    paddingVertical: 8,
  },
  selectedTab: {
    // Selected state styling handled by text color
  },
  categoryCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
    textAlign: 'center',
  },
  selectedTabText: {
    color: colors.primary,
    fontWeight: '600',
  },
});

export default CategoryTabs;