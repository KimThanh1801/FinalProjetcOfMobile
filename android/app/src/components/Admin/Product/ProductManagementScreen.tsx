import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Alert, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Product, fetchProducts, fetchCategories, deleteProduct, User } from '../../database';

type Props = { currentUser: User, navigation: any };

export default function ProductManagementScreen({ currentUser, navigation }: Props) {
    if (!currentUser) {
        Alert.alert('❌ Người dùng chưa đăng nhập');
        return null;
    }

    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);

    useEffect(() => {
        const load = async () => {
            const data = await fetchProducts();
            setProducts(data);
            const cats = await fetchCategories();
            setCategories(cats);
        };
        load();
    }, []);

    const handleDeleteProduct = async (id: number) => {
        Alert.alert('Xác nhận', 'Bạn có chắc muốn xóa sản phẩm này?', [
            { text: 'Hủy', style: 'cancel' },
            {
                text: 'Xóa',
                style: 'destructive',
                onPress: async () => {
                    const success = await deleteProduct(currentUser, id);
                    if (success) {
                        const data = await fetchProducts();
                        setProducts(data);
                    }
                },
            },
        ]);
    };

    const handleEditProduct = (product: Product) => {
        navigation.navigate('EditProduct', { currentUser, product });
    };

    const renderItem = ({ item }: { item: Product }) => (
        <View style={styles.card}>
            <Image
                source={{ uri: item.img.startsWith('http') ? item.img : 'file://' + item.img }}
                style={styles.productImage}
            />
            <View style={styles.cardContent}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>Giá: {item.price} VNĐ</Text>
                <Text style={styles.category}>Danh mục: {categories.find(c => c.id === item.categoryId)?.name || 'Chưa xác định'}</Text>

                <View style={styles.iconRow}>
                    <TouchableOpacity onPress={() => handleEditProduct(item)} style={styles.iconButton}>
                        <Text style={{ fontSize: 20 }}>✏️</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDeleteProduct(item.id)} style={styles.iconButton}>
                        <Text style={{ fontSize: 20 }}>🗑️</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>← Quay lại</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Quản lý sản phẩm</Text>
            </View>

            <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddProduct', { currentUser })}>
                <Text style={styles.addButtonText}>+ Thêm sản phẩm mới</Text>
            </TouchableOpacity>

            <FlatList
                data={products}
                keyExtractor={item => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f6fa', padding: 10 },

    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    backButton: { paddingRight: 10 },
    backText: { fontSize: 16, color: '#3498db', fontWeight: '500' },
    title: { fontSize: 24, fontWeight: 'bold', color: '#2d3436' },

    addButton: {
        backgroundColor: '#3498db',
        paddingVertical: 12,
        borderRadius: 10,
        marginBottom: 15,
        alignItems: 'center',
    },
    addButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },

    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 10,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
        elevation: 4,
    },
    productImage: { width: 80, height: 80, borderRadius: 10, marginRight: 10 },
    cardContent: { flex: 1, justifyContent: 'space-between' },
    name: { fontSize: 16, fontWeight: 'bold', color: '#2d3436' },
    price: { fontSize: 14, color: '#636e72' },
    category: { fontSize: 13, color: '#7f8c8d', marginBottom: 5 },

    iconRow: { flexDirection: 'row', marginTop: 5 },
    iconButton: { marginRight: 10 },
});
