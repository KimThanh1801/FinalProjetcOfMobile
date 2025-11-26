// AdminOrderScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { fetchAllOrders, deleteOrder, updateOrderStatus, User, Order } from '../../database';

type AdminOrderScreenProps = {
  currentUser: User; // chỉ admin mới vào
};

const AdminOrderScreen = ({ currentUser }: AdminOrderScreenProps) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const allOrders = await fetchAllOrders();
      setOrders(allOrders);
    } catch (error) {
      console.error('❌ Error loading orders:', error);
      Alert.alert('Lỗi', 'Không thể tải đơn hàng');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleDeleteOrder = (orderId: number) => {
    Alert.alert('Xác nhận', 'Bạn có chắc muốn xóa đơn hàng này?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          const success = await deleteOrder(orderId);
          if (success) {
            Alert.alert('✅ Đơn hàng đã được xóa');
            setOrders(prev => prev.filter(o => o.id !== orderId));
          } else {
            Alert.alert('❌ Xóa đơn hàng thất bại');
          }
        },
      },
    ]);
  };

  const handleStatusChange = async (orderId: number, status: string) => {
    const success = await updateOrderStatus(orderId, status);
    if (success) {
      setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, status } : o)));
    } else {
      Alert.alert('❌ Cập nhật trạng thái thất bại');
    }
  };

  const renderItem = ({ item }: { item: Order }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.orderId}>Order ID: {item.id}</Text>
        <Text>Người dùng ID: {item.userId}</Text>
        <Text>Số sản phẩm: {item.items.length}</Text>
        <Text>Tổng: {item.totalPrice.toLocaleString()} VND</Text>
        <Text>Ngày: {new Date(item.createdAt).toLocaleString()}</Text>
        <Text>Trạng thái:</Text>
        <Picker
          selectedValue={item.status ?? 'Chưa xử lý'}
          onValueChange={value => handleStatusChange(item.id!, value)}
          style={{ height: 40, width: 180 }}
        >
          <Picker.Item label="Chưa xử lý" value="Chưa xử lý" />
          <Picker.Item label="Đang xử lý" value="Đang xử lý" />
          <Picker.Item label="Đã giao" value="Đã giao" />
          <Picker.Item label="Đã hủy" value="Đã hủy" />
        </Picker>
      </View>
      <Pressable style={styles.deleteButton} onPress={() => handleDeleteOrder(item.id!)}>
        <Text style={styles.deleteButtonText}>Xóa</Text>
      </Pressable>
    </View>
  );

  if (loading)
    return <Text style={{ textAlign: 'center', marginTop: 20 }}>Đang tải đơn hàng...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Quản lý đơn hàng</Text>
      {orders.length === 0 ? (
        <Text style={styles.emptyText}>Chưa có đơn hàng nào</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => item.id!.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F0F4F8' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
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
  orderId: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  deleteButton: { backgroundColor: '#FF4D6D', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
  deleteButtonText: { color: '#fff', fontWeight: 'bold' },
});

export default AdminOrderScreen;
