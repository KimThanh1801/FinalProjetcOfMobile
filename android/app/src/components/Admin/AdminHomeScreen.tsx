// AdminHomeScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import Header from '../Header';
import { AdminStackParamList } from './AdminStack';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AdminFooter from './AdminFooter';

type Props = NativeStackScreenProps<AdminStackParamList, "AdminHome">;

const AdminHomeScreen = ({ navigation }: any) => {
  // Khai báo currentUser tạm thời (thay bằng user thực tế từ login)
  const currentUser = {
    id: 1,
    username: "admin",
    role: "admin",
  };

  return (
    <ScrollView style={styles.container}>
      <Header />

      <Text style={styles.headerTitle}>Admin Dashboard</Text>
      <Text style={styles.headerSub}>Xin chào Admin 👋</Text>

      <View style={styles.cardContainer}>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate("UserManagement")}
        >
          <Text style={styles.icon}>👥</Text>
          <Text style={styles.cardTitle}>Người dùng</Text>
          <Text style={styles.cardDesc}>Quản lý tài khoản & phân quyền</Text>
        </Pressable>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate("ProductManager", { currentUser })}
        >
          <Text style={styles.icon}>📦</Text>
          <Text style={styles.cardTitle}>Sản phẩm</Text>
          <Text style={styles.cardDesc}>Thêm, sửa, xoá sản phẩm</Text>
        </Pressable>

        <Pressable style={styles.card}
         onPress={() => navigation.navigate("OrderManager", { currentUser })}>
          <Text style={styles.icon}>🛒</Text>
          <Text style={styles.cardTitle}>Đơn hàng</Text>
          <Text style={styles.cardDesc}>Theo dõi & xử lý đơn</Text>
        </Pressable>

        <Pressable style={styles.card}>
          <Text style={styles.icon}>📊</Text>
          <Text style={styles.cardTitle}>Thống kê</Text>
          <Text style={styles.cardDesc}>Doanh thu & báo cáo</Text>
        </Pressable>

      </View>

      <AdminFooter/>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: "#f5f6fa" },

  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2d3436",
    marginTop: 15,
    paddingHorizontal: 20,
  },

  headerSub: {
    fontSize: 16,
    color: "#636e72",
    marginBottom: 15,
    paddingHorizontal: 20,
  },

  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 15,
    marginBottom: 15,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  icon: { fontSize: 40 },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2d3436",
  },

  cardDesc: {
    fontSize: 14,
    color: "#636e72",
    marginTop: 10,
  },
});

export default AdminHomeScreen;
