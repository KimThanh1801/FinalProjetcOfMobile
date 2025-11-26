// CartScreen.tsx
import React, { useContext, useEffect } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, Alert } from 'react-native';
import { CartContext } from './CartContext';
import { createOrder, Product } from '../database';
import { UserContext } from './UserContext';

const CartScreen = ({ route, navigation }: any) => {
    const { product } = route.params || {};
    const { cartItems, addToCart, removeFromCart, clearCart } = useContext(CartContext);
    const { currentUser, loading } = useContext(UserContext);

    useEffect(() => {
        if (product) {
            if (!currentUser) {
                Alert.alert('❌ Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng');
                return;
            }
            addToCart(product, currentUser); // truyền currentUser nếu cần
        }
    }, [product, currentUser]);

    const handleOrder = async () => {
        if (!currentUser) {
            Alert.alert('❌ Bạn cần đăng nhập để đặt hàng');
            return;
        }
        if (cartItems.length === 0) {
            Alert.alert('❌ Giỏ hàng trống');
            return;
        }

        const itemsToOrder = cartItems.map(item => ({
            productId: item.product.id,
            quantity: item.quantity,
            price: item.product.price,
        }));

        const success = await createOrder(currentUser, itemsToOrder);
        if (success) {
            Alert.alert('✅ Đặt hàng thành công');
            clearCart();
        } else {
            Alert.alert('❌ Đặt hàng thất bại');
        }
    };

    if (loading) return null;

    const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🛒 Giỏ hàng</Text>

            {cartItems.length === 0 ? (
                <Text style={styles.emptyText}>Giỏ hàng trống</Text>
            ) : (
                <FlatList
                    data={cartItems}
                    keyExtractor={item => item.product.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <View style={styles.cardContent}>
                                <Text style={styles.itemName}>{item.product.name}</Text>
                                <Text style={styles.itemDetail}>Số lượng: {item.quantity}</Text>
                                <Text style={styles.itemDetail}>
                                    Giá: {(item.product.price * item.quantity).toLocaleString()} VND
                                </Text>
                            </View>
                            <Pressable
                                style={styles.removeButton}
                                onPress={() => removeFromCart(item.product.id)}
                            >
                                <Text style={styles.removeButtonText}>Xóa</Text>
                            </Pressable>
                        </View>
                    )}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}

            <View style={styles.totalContainer}>
                <Text style={styles.totalText}>Tổng cộng: {total.toLocaleString()} VND</Text>
            </View>

            <Pressable
                style={[styles.orderButton, !currentUser && { backgroundColor: '#ccc' }]}
                onPress={handleOrder}
                disabled={!currentUser}
            >
                <Text style={styles.orderButtonText}>
                    {currentUser ? 'Đặt hàng ngay' : 'Đăng nhập để đặt hàng'}
                </Text>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#F0F4F8' },
    title: { fontSize: 26, fontWeight: 'bold', marginBottom: 16, color: '#333' },
    emptyText: { fontSize: 16, textAlign: 'center', marginTop: 40, color: '#777' },
    
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 3,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardContent: { flex: 1 },
    itemName: { fontSize: 18, fontWeight: '600', color: '#111', marginBottom: 4 },
    itemDetail: { fontSize: 14, color: '#555', marginBottom: 2 },

    removeButton: { 
        backgroundColor: '#FF4D6D', 
        paddingVertical: 6, 
        paddingHorizontal: 14, 
        borderRadius: 8 
    },
    removeButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },

    totalContainer: { paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#ddd', marginTop: 8 },
    totalText: { fontSize: 20, fontWeight: 'bold', textAlign: 'right', color: '#222' },

    orderButton: { backgroundColor: '#FF6F61', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 16, marginTop: 10 },
    orderButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
});

export default CartScreen;
