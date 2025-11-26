import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './AppNavigatorProduct';
import { Product, Category, fetchCategories, fetchProductsByCategory } from './database';
import CategorySelector from './CategorySelector';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ProductDetail'>;
type RouteProps = RouteProp<RootStackParamList, 'ProductsByCategory'>;

const CARD_MARGIN = 10;
const CARD_HEIGHT = 120;

export default function ProductsByCategoryScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { categoryId } = route.params;

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>(categoryId);

  useEffect(() => {
    const loadCategories = async () => {
      const cats = await fetchCategories();
      setCategories(cats);
    };
    loadCategories();
  }, []);

  useEffect(() => {
    if (selectedCategoryId != null) {
      fetchProductsByCategory(selectedCategoryId).then(setProducts);
    }
  }, [selectedCategoryId]);

  const getImageSource = (img: string) => {
    if (img.startsWith('file://')) return { uri: img };
    switch (img) {
      case 'hinh1.jpg': return require('./images/hinh1.jpg');
      case 'hinh2.jpg': return require('./images/hinh2.jpg');
      default: return require('./images/hinh1.jpg');
    }
  };

  return (
    <View style={{ flex: 1, padding: 10, backgroundColor: '#F9FAFB' }}>
      <CategorySelector
        categories={categories}
        selectedId={selectedCategoryId}
        onSelect={(id) => setSelectedCategoryId(id)}
      />

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { product: item })}
          >
            <Image source={getImageSource(item.img)} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price.toLocaleString()} đ</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginLeft: CARD_MARGIN,
    marginRight: CARD_MARGIN,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginVertical: CARD_MARGIN / 2,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: CARD_HEIGHT - 20,
    height: CARD_HEIGHT - 20,
    borderRadius: 10,
    resizeMode: 'cover',
    marginRight: 12,
  },
  info: { flex: 1, justifyContent: 'center' },
  name: { fontWeight: '600', fontSize: 16, color: '#111827', marginBottom: 4 },
  price: { fontSize: 14, fontWeight: '500', color: '#EF4444' },
});
