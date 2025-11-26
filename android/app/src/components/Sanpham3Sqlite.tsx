import React, { useEffect, useState } from 'react';
import {
  Alert,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { launchImageLibrary } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  initDatabase,
  fetchCategories,
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  searchProductsByNameOrCategory,
  Product,
  Category,
  User,
} from './database';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './AppNavigatorProduct';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Sanpham3Sqlite'>;

const Sanpham3Sqlite = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState<number>(1);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    initDatabase(async () => {
      await loadData();
      const storedUser = await AsyncStorage.getItem('loggedInUser');
      if (storedUser) setCurrentUser(JSON.parse(storedUser));
    });
  }, []);

  const loadData = async () => {
    const cats = await fetchCategories();
    const prods = await fetchProducts();
    setCategories(cats);
    setProducts(prods.reverse());
  };

  const handleAddOrUpdate = async () => {
    if (!currentUser) return Alert.alert('❌ Bạn chưa đăng nhập');
    if (!name || !price) return Alert.alert('❌ Vui lòng nhập đầy đủ thông tin');

    const productData = {
      name,
      price: parseFloat(price),
      img: imageUri || 'hinh1.jpg',
      categoryId,
    };

    try {
      if (editingId !== null) {
        const success = await updateProduct(currentUser, { id: editingId, ...productData });
        if (!success) return Alert.alert('❌ Chỉ admin mới được cập nhật sản phẩm');
        setEditingId(null);
      } else {
        const success = await addProduct(currentUser, productData);
        if (!success) return Alert.alert('❌ Chỉ admin mới được thêm sản phẩm');
      }
      setName('');
      setPrice('');
      setCategoryId(1);
      setImageUri(null);
      loadData();
    } catch (error) {
      console.error('❌ Error saving product:', error);
    }
  };

  const handleEdit = (product: Product) => {
    setName(product.name);
    setPrice(product.price.toString());
    setCategoryId(product.categoryId);
    setImageUri(product.img);
    setEditingId(product.id);
  };

  const handleDelete = (id: number) => {
    if (!currentUser || currentUser.role !== 'admin') {
      return Alert.alert('❌ Chỉ admin mới được xóa sản phẩm');
    }

    Alert.alert('Xác nhận xóa', 'Bạn có chắc chắn muốn xóa sản phẩm này không?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          await deleteProduct(currentUser, id);
          loadData();
        },
      },
    ]);
  };

  const handlePickImage = () => {
    launchImageLibrary({ mediaType: 'photo', includeBase64: false }, (response) => {
      if (response.didCancel) return;
      if (response.errorCode) return console.error('ImagePicker Error: ', response.errorMessage);
      if (response.assets && response.assets[0]) setImageUri(response.assets[0].uri ?? null);
    });
  };

  const getImageSource = (img: string) => {
    if (img.startsWith('file://')) return { uri: img };
    switch (img) {
      case 'hinh1.jpg':
        return require('./images/hinh1.jpg');
      case 'hinh2.jpg':
        return require('./images/hinh2.jpg');
      default:
        return require('./images/hinh1.jpg');
    }
  };

  const handleSearch = async (keyword: string) => {
    if (keyword.trim() === '') return loadData();
    const results = await searchProductsByNameOrCategory(keyword);
    setProducts(results.reverse());
  };

  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.card}>
      <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { product: item })}>
        <Image source={getImageSource(item.img)} style={styles.image} />
      </TouchableOpacity>
      <View style={styles.cardInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>{item.price.toLocaleString()} đ</Text>
        {currentUser?.role === 'admin' && (
          <View style={styles.iconRow}>
            <TouchableOpacity onPress={() => handleEdit(item)}>
              <Text style={styles.icon}>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(item.id)}>
              <Text style={styles.icon}>❌</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
      ListEmptyComponent={<Text style={{ textAlign: 'center' }}>Không có sản phẩm nào</Text>}
      ListHeaderComponent={
        <>
          <Text style={styles.title}>Quản lý sản phẩm</Text>
          {currentUser?.role === 'admin' && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Tên sản phẩm"
                value={name}
                onChangeText={setName}
              />
              <TextInput
                style={styles.input}
                placeholder="Giá sản phẩm"
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
              />
              <RNPickerSelect
                onValueChange={(value) => setCategoryId(value)}
                items={categories.map((c) => ({ label: c.name, value: c.id }))}
                value={categoryId}
                style={{ inputAndroid: styles.input, inputIOS: styles.input }}
              />
              <TouchableOpacity style={styles.imagePicker} onPress={handlePickImage}>
                <Text style={styles.buttonText}>
                  {imageUri ? 'Chọn lại hình ảnh' : 'Chọn hình ảnh'}
                </Text>
              </TouchableOpacity>
              {imageUri && <Image source={getImageSource(imageUri)} style={styles.selectedImage} />}
              <TouchableOpacity style={styles.button} onPress={handleAddOrUpdate}>
                <Text style={styles.buttonText}>
                  {editingId ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm'}
                </Text>
              </TouchableOpacity>
            </>
          )}
          <TextInput
            style={styles.input}
            placeholder="Tìm theo tên sản phẩm hoặc loại"
            onChangeText={handleSearch}
          />
        </>
      }
    />
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#007AFF'
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    fontSize: 16
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
  imagePicker: {
    backgroundColor: '#34C759',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16
  },
  selectedImage: {
    width: 120, height: 120,
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 16
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    elevation: 3
  },
  image: {
    width: 80, height: 80,
    borderRadius: 8, marginRight: 12
  },
  cardInfo: {
    flex: 1
  },
  productName: {
    fontWeight: '600',
    fontSize: 16, color: '#111827',
    marginBottom: 4
  },
  productPrice: {
    color: '#16A34A',
    fontSize: 15,
    fontWeight: '500'
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 6
  },
  icon: {
    fontSize: 22,
    marginLeft: 14,
    padding: 6,
    borderRadius: 6,
    textAlign: 'center'
  },
});

export default Sanpham3Sqlite;
