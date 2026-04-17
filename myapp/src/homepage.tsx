import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: '1', name: 'Pizza', icon: '🍕' },
  { id: '2', name: 'Burger', icon: '🍔' },
  { id: '3', name: 'Sushi', icon: '🍣' },
  { id: '4', name: 'Dessert', icon: '🍰' },
  { id: '5', name: 'Salad', icon: '🥗' },
  { id: '6', name: 'Pasta', icon: '🍝' },
];

const FEATURED = [
  {
    id: '1',
    title: 'Double Cheese Burger',
    restaurant: 'Burger King',
    price: '$12.99',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Pepperoni Pizza',
    restaurant: 'Domino\'s',
    price: '$15.50',
    rating: '4.6',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500&auto=format&fit=crop',
  },
];

const POPULAR = [
  {
    id: '1',
    title: 'Sushi Platter',
    restaurant: 'Tokyo Garden',
    price: '$24.00',
    rating: '4.9',
    time: '20-30 min',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Greek Salad',
    restaurant: 'Fresh Eats',
    price: '$9.99',
    rating: '4.5',
    time: '15-20 min',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Chocolate Lava Cake',
    restaurant: 'Sweet Treats',
    price: '$7.50',
    rating: '4.7',
    time: '10-15 min',
    image: 'https://images.unsplash.com/photo-1624353335566-3d710502f6bc?q=80&w=500&auto=format&fit=crop',
  },
];

const Homepage = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Deliver to</Text>
            <TouchableOpacity style={styles.locationContainer}>
              <Text style={styles.locationText}>📍 New York City, USA ▼</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop' }}
              style={styles.profileImage}
            />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              placeholder="Search for restaurants, dishes..."
              placeholderTextColor="#999"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <View style={styles.bannerContainer}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop' }}
            style={styles.bannerImage}
          />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>30% OFF</Text>
            <Text style={styles.bannerSubtitle}>on all Italian dishes today!</Text>
            <TouchableOpacity style={styles.bannerButton}>
              <Text style={styles.bannerButtonText}>Order Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {CATEGORIES.map((category) => (
            <TouchableOpacity key={category.id} style={styles.categoryCard}>
              <View style={styles.categoryIconContainer}>
                <Text style={styles.categoryEmoji}>{category.icon}</Text>
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Deals</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          snapToInterval={width * 0.8 + 20}
          decelerationRate="fast"
          contentContainerStyle={styles.featuredContainer}
        >
          {FEATURED.map((item) => (
            <TouchableOpacity key={item.id} style={styles.featuredCard}>
              <Image source={{ uri: item.image }} style={styles.featuredImage} />
              <View style={styles.featuredInfo}>
                <View style={styles.featuredTopRow}>
                  <Text style={styles.featuredTitle}>{item.title}</Text>
                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>⭐ {item.rating}</Text>
                  </View>
                </View>
                <Text style={styles.featuredRestaurant}>{item.restaurant}</Text>
                <Text style={styles.featuredPrice}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Popular Items */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Near You</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.popularList}>
          {POPULAR.map((item) => (
            <TouchableOpacity key={item.id} style={styles.popularCard}>
              <Image source={{ uri: item.image }} style={styles.popularImage} />
              <View style={styles.popularInfo}>
                <Text style={styles.popularTitle}>{item.title}</Text>
                <Text style={styles.popularRestaurant}>{item.restaurant}</Text>
                <View style={styles.popularMeta}>
                  <Text style={styles.popularPrice}>{item.price}</Text>
                  <Text style={styles.popularDot}>•</Text>
                  <Text style={styles.popularTime}>🕒 {item.time}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>+</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDFDFD',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  locationContainer: {
    marginTop: 2,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  profileButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FF6B00',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F3F3',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
  },
  filterButton: {
    width: 55,
    height: 55,
    backgroundColor: '#FF6B00',
    borderRadius: 15,
    marginLeft: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIcon: {
    fontSize: 20,
  },
  bannerContainer: {
    marginHorizontal: 20,
    height: 180,
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 25,
    position: 'relative',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 20,
    justifyContent: 'center',
  },
  bannerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFF',
  },
  bannerSubtitle: {
    fontSize: 16,
    color: '#FFF',
    marginTop: 5,
    fontWeight: '600',
  },
  bannerButton: {
    backgroundColor: '#FF6B00',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 15,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    color: '#FFF',
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  seeAllText: {
    color: '#FF6B00',
    fontWeight: '600',
  },
  categoriesContainer: {
    paddingLeft: 20,
    paddingBottom: 25,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 25,
  },
  categoryIconContainer: {
    width: 65,
    height: 65,
    backgroundColor: '#FFF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 8,
  },
  categoryEmoji: {
    fontSize: 30,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
  },
  featuredContainer: {
    paddingLeft: 20,
    paddingBottom: 25,
  },
  featuredCard: {
    width: width * 0.8,
    backgroundColor: '#FFF',
    borderRadius: 25,
    marginRight: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: 160,
  },
  featuredInfo: {
    padding: 15,
  },
  featuredTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FF6B00',
  },
  featuredRestaurant: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },
  featuredPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FF6B00',
    marginTop: 8,
  },
  popularList: {
    paddingHorizontal: 20,
  },
  popularCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    alignItems: 'center',
  },
  popularImage: {
    width: 90,
    height: 90,
    borderRadius: 15,
  },
  popularInfo: {
    flex: 1,
    marginLeft: 15,
  },
  popularTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  popularRestaurant: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },
  popularMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  popularPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FF6B00',
  },
  popularDot: {
    marginHorizontal: 8,
    color: '#DDD',
    fontSize: 16,
  },
  popularTime: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  addButton: {
    width: 35,
    height: 35,
    backgroundColor: '#FF6B00',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },
});

export default Homepage;
