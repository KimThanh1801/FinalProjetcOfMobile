import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './AppNavigatorProduct';
import { Product, Category, fetchCategories } from './database';
import CategorySelector from './CategorySelector';

type ProductDetailRouteProp = RouteProp<RootStackParamList, 'ProductDetail'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ProductsByCategory'>;

const ProductDetailScreen = () => {
  const route = useRoute<ProductDetailRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { product } = route.params;

  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(product.categoryId);

  useEffect(() => {
    const loadCategories = async () => {
      const cats = await fetchCategories();
      setCategories(cats);
    };
    loadCategories();
  }, []);

  const getImageSource = (img: string) => {
    if (img.startsWith('file://')) return { uri: img };
    switch (img) {
      case 'hinh1.jpg': return require('./images/hinh1.jpg');
      case 'hinh2.jpg': return require('./images/hinh2.jpg');
      default: return require('./images/hinh1.jpg');
    }
  };

  const handleSelectCategory = (id: number) => {
    setSelectedCategoryId(id); // highlight nút
    const selected = categories.find((c) => c.id === id);
    if (selected) {
      navigation.navigate('ProductsByCategory', {
        categoryId: selected.id,
        categoryName: selected.name,
      });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={getImageSource(product.img)} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price.toLocaleString()} đ</Text>

      <Text style={styles.label}>Xem các sản phẩm khác:</Text>
      <CategorySelector
        categories={categories}
        selectedId={selectedCategoryId}
        onSelect={handleSelectCategory}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    padding: 16,
    backgroundColor: '#F9FAFB',
    alignItems: 'center', // căn giữa tất cả các phần tử theo chiều ngang
  },
  image: {
    width: '80%',
    height: 250,
    resizeMode: 'cover',
    borderRadius: 15,
    marginBottom: 16,
    backgroundColor: '#E5E7EB',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8
  },
  price: {
    fontSize: 20,
    fontWeight: '600',
    color: '#EF4444', // màu đỏ nổi bật giá
    marginBottom: 16
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 10
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
categoryButtonSelected: {
  backgroundColor: '#FF69B4', // màu hồng khi active
},
categoryTextSelected: {
  color: '#fff', // chữ trắng trên nút active
  fontWeight: '600',
},

});


export default ProductDetailScreen;
