import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, Alert, Image, StyleSheet } from 'react-native';
import { Product, fetchProducts, deleteProduct, updateProduct, User } from '../database';

type Props = { currentUser: User, navigation: any };

export default function ProductManagementScreen({ currentUser, navigation }: Props) {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const load = async () => {
            const data = await fetchProducts();
            setProducts(data);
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

    const renderItem = ({ item }: { item: Product }) => (
        <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>Giá: {item.price} VNĐ</Text>
            <Image source={{ uri: item.img.startsWith('http') ? item.img : 'file://' + item.img }} style={{ width: 80, height: 80, marginTop: 5 }} />
            <View style={{ flexDirection: 'row', marginTop: 5 }}>
                <Button title="Sửa" onPress={() => navigation.navigate('AddProduct', { product: item })} />
                <View style={{ width: 10 }} />
                <Button title="Xóa" color="red" onPress={() => handleDeleteProduct(item.id)} />
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList data={products} keyExtractor={item => item.id.toString()} renderItem={renderItem} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    item: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginVertical: 5 },
    name: { fontWeight: 'bold', fontSize: 16 },
});
