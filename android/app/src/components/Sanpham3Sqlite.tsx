//danh sách sản phẩm hiển thị bằng FlatList
import React, { useEffect, useState } from 'react';
import {
    Alert,
    View, Text, TextInput, TouchableOpacity,
    Image, ScrollView, StyleSheet, FlatList
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { launchImageLibrary } from 'react-native-image-picker';  // Import file picker
import {
    initDatabase,
    fetchCategories,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    Product, Category, searchProductsByNameOrCategory,
} from './database';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './AppNavigatorProduct';
import { useNavigation } from '@react-navigation/native';
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Sanpham3Sqlite'>;
const Sanpham3Sqlite = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [categoryId, setCategoryId] = useState<number>(1);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [imageUri, setImageUri] = useState<string | null>(null);  // Thêm state lưu đường dẫn hình ảnh
    const navigation = useNavigation<NavigationProp>();
    useEffect(() => {
        initDatabase(() => {
            loadData(); // chỉ gọi sau khi transaction xong
        });
    }, []);
    const loadData = async () => {
        const cats = await fetchCategories();
        const prods = await fetchProducts();
        setCategories(cats);
        setProducts(prods.reverse()); // Đảo ngược mảng để hiển thị sản phẩm mới lên đầu
    };
    const handleAddOrUpdate = async () => {
        if (!name || !price) return;
        const productData = {
            name,
            price: parseFloat(price),
            img: imageUri || 'hinh1.jpg',  // Sử dụng hình ảnh từ file picker, nếu có
            categoryId,
        };
        try {
            if (editingId !== null) {
                await updateProduct({ id: editingId, ...productData });
                setEditingId(null);
            } else {
                await addProduct(productData);
            }
            setName('');
            setPrice('');
            setCategoryId(1);
            setImageUri(null);  // Reset hình ảnh sau khi thêm/sửa
            loadData();
        } catch (error) {
            console.error('Error saving product:', error);
        }
    };
    const handleEdit = (id: number) => {
        const p = products.find((x) => x.id === id);
        if (p) {
            setName(p.name);
            setPrice(p.price.toString());
            setCategoryId(p.categoryId);
            setImageUri(p.img);  // Lấy đường dẫn hình ảnh từ sản phẩm
            setEditingId(p.id);
        }
    };
    const handleDelete = (id: number) => {
        Alert.alert(
            'Xác nhận xóa',
            'Bạn có chắc chắn muốn xóa sản phẩm này không?',
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xóa',
                    style: 'destructive',
                    onPress: async () => {
                        await deleteProduct(id);
                        loadData();
                    },
                },
            ],
            { cancelable: true }
        );
    };
    // Hàm chọn hình ảnh từ thư viện
    const handlePickImage = () => {
        launchImageLibrary({ mediaType: 'photo', includeBase64: false }, (response) => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.errorCode) {
                console.error('ImagePicker Error: ', response.errorMessage);
            } else if (response.assets && response.assets[0]) {
                setImageUri(response.assets[0].uri ?? null);  // Nếu uri là undefined, thay thế bằng null
            }
        });
    };
    //hàm này để ánh xạ với hình ảnh là uri hoặc ảnh tĩnh từ asset, tránh lỗi khi dùng <Image source.../>
    const getImageSource = (img: string) => {
        if (img.startsWith('file://')) {
            return { uri: img }; // Ảnh từ thư viện
        }
        // Ảnh tĩnh từ assets
        switch (img) {
            case 'hinh1.jpg':
                return require('./images/hinh1.jpg');
            case 'hinh2.jpg':
                return require('./images/hinh2.jpg');
            // Thêm các ảnh khác nếu cần
            default:
                return require('./images/hinh1.jpg'); // fallback nếu ảnh không tồn tại
        }
    };
    //hàm tìm kiếm tương đối theo tên sản phẩm hoặc tên loại
    const handleSearch = async (keyword: string) => {
        if (keyword.trim() === '') {
            loadData(); // Hiển thị toàn bộ nếu ô tìm kiếm rỗng
        } else {
            const results = await searchProductsByNameOrCategory(keyword);
            setProducts(results.reverse()); // Hiển thị sản phẩm mới nhất trước
        }
    };//áo
    //  hàm renderItem để hiển thị từng sản phẩm
    const renderItem = ({ item }: { item: Product }) => (
        <View style={styles.card}>
            <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { product: item })}>
                <Image source={getImageSource(item.img)} style={styles.image} />
            </TouchableOpacity>
            <View style={styles.cardInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>{item.price.toLocaleString()} đ</Text>
                <View style={styles.iconRow}>
                    <TouchableOpacity onPress={() => handleEdit(item.id)}>
                        <Text style={styles.icon}>✏️</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDelete(item.id)}>
                        <Text style={styles.icon}>❌</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Quản lý sản phẩm</Text>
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
            {/* dropdown đổ xuống chọn category */}
            <RNPickerSelect
                onValueChange={(value) => setCategoryId(value)}
                items={categories.map((c) => ({ label: c.name, value: c.id }))}
                value={categoryId}
                style={{
                    inputAndroid: styles.input,
                    inputIOS: styles.input,
                }}
            />
            {/* Chọn hình ảnh */}
            <TouchableOpacity style={styles.imagePicker} onPress={handlePickImage}>
                <Text style={styles.buttonText}>{imageUri ? 'Chọn lại hình ảnh' : 'Chọn hình ảnh'}</Text>
            </TouchableOpacity>
            {imageUri && (
                <Image source={getImageSource(imageUri)} style={styles.selectedImage} />
            )}
            <TouchableOpacity style={styles.button} onPress={handleAddOrUpdate}>
                <Text style={styles.buttonText}>
                    {editingId ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm'}
                </Text>
            </TouchableOpacity>
            <TextInput
                style={styles.input}
                placeholder="Tìm theo tên sản phẩm hoặc loại"
                onChangeText={handleSearch}
            />
            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 100 }}
                ListEmptyComponent={<Text style={{ textAlign: 'center' }}>Không có sản phẩm nào</Text>}
            />
        </ScrollView>
    );
};
const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#F9FAFB',
        flexGrow: 1
    },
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