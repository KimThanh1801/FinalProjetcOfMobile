// HomeScreen.tsx
import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Dimensions,
  Alert
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from './AppNavigatorProduct';
import { Product } from './database';
import Header from './Header';
import { UserContext } from './Cart/UserContext';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'HomeTab'>;

const { width } = Dimensions.get('window');
const NUM_COLUMNS = 2;
const CARD_MARGIN = 12;
const CARD_WIDTH = (width - (NUM_COLUMNS + 1) * CARD_MARGIN) / NUM_COLUMNS;

const products: Product[] = [
  { id: 1, name: 'Áo Thun Nam', price: 200000, img: 'hinh1.jpg', categoryId: 1 },
  { id: 2, name: 'Giày Sneakers', price: 1200000, img: 'hinh2.jpg', categoryId: 2 },
  { id: 3, name: 'Đồng Hồ Thông Minh', price: 3500000, img: 'hinh1.jpg', categoryId: 3 },
  { id: 4, name: 'Túi Xách Nữ', price: 850000, img: 'hinh2.jpg', categoryId: 4 },
  { id: 5, name: 'Balo Laptop', price: 500000, img: 'hinh1.jpg', categoryId: 5 },
  { id: 6, name: 'Mũ Lưỡi Trai', price: 150000, img: 'hinh2.jpg', categoryId: 6 },
  { id: 7, name: 'Kính Mát', price: 900000, img: 'hinh1.jpg', categoryId: 7 },
  { id: 8, name: 'Áo Khoác Gió', price: 650000, img: 'hinh2.jpg', categoryId: 8 },
];

const HomeScreen = ({ navigation }: any) => {
  const [activeMenu, setActiveMenu] = useState('Home');
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { currentUser, loading } = useContext(UserContext);

  const getImageSource = (img: string) => {
    switch (img) {
      case 'hinh1.jpg': return require('./images/hinh1.jpg');
      case 'hinh2.jpg': return require('./images/hinh2.jpg');
      default: return require('./images/hinh1.jpg');
    }
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.productCardContainer}>
      <View style={[styles.productCard, hoveredId === item.id && styles.productCardHovered]}>
        <Pressable
          onPress={() => navigation.navigate('Details', { product: item })}
          onPressIn={() => setHoveredId(item.id)}
          onPressOut={() => setHoveredId(null)}
          style={{ flex: 1 }}
        >
          <Image source={getImageSource(item.img)} style={styles.productImage} />
          <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
          <Text style={styles.productPrice}>{item.price.toLocaleString()} đ</Text>
        </Pressable>

        <Pressable
          style={[
            styles.buyButton,
            (!currentUser || loading) && { backgroundColor: '#ccc' }
          ]}
          onPress={() => {
            if (!currentUser) return; // chỉ navigate khi có user
            navigation.navigate('Cart', { product: item });
          }}
          disabled={!currentUser || loading}
        >
          <Text style={styles.buyButtonText}>Mua Ngay</Text>
        </Pressable>


      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Image source={require('./images/hinh1.jpg')} style={styles.banner} />
      <Header />
      <Text style={styles.welcomeText}>Chào mừng đến với cửa hàng thời trang ABC!</Text>

      <View style={styles.menuContainer}>
        {['Home', 'About', 'Product'].map((title) => {
          let screenName: keyof RootStackParamList;
          if (title === 'About') screenName = 'About';
          else if (title === 'Product') screenName = 'Sanpham3Sqlite';
          else screenName = 'HomeTab';

          return (
            <Pressable
              key={title}
              style={[
                styles.menuItem,
                activeMenu === title ? styles.activeMenuItem : null
              ]}
              onPress={() => {
                setActiveMenu(title);
                navigation.navigate(screenName);
              }}
            >
              <Text style={[
                styles.menuText,
                activeMenu === title ? styles.activeMenuText : null
              ]}>
                {title}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderProduct}
        numColumns={NUM_COLUMNS}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  banner: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    marginBottom: 10
  },
  menuContainer: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12, marginHorizontal: 10 },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  activeMenuItem: { backgroundColor: '#FF69B4' },
  menuText: { fontSize: 18, fontWeight: '600', color: '#111827' },
  activeMenuText: { color: '#fff', fontWeight: 'bold' },
  welcomeText: {
    marginTop: 10,
    textAlign: 'center',
    backgroundColor: '#FF69B4',
    padding: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 10
  },
  listContainer: { paddingHorizontal: CARD_MARGIN, paddingBottom: 20 },
  productCard: {
    width: CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    margin: CARD_MARGIN / 2,
    padding: 10,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  productCardHovered: {
    elevation: 12,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    transform: [{ scale: 1.03 }]
  },
  productImage: { width: CARD_WIDTH - 40, height: 100, borderRadius: 15, marginBottom: 8, resizeMode: 'cover' },
  productName: { fontSize: 14, fontWeight: '600', color: '#111827', textAlign: 'center', marginBottom: 4 },
  productPrice: { fontSize: 12, fontWeight: '500', color: '#EF4444', marginBottom: 8, textAlign: 'center' },
  buyButton: {
    backgroundColor: '#FF69B4',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 5,
    alignItems: 'center',
    justifyContent: 'center'
  },
  buyButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  productCardContainer: { margin: CARD_MARGIN / 2, alignItems: 'center', width: CARD_WIDTH },
});

export default HomeScreen;
