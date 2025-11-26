import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import { restoreAdmin } from '../database'; // Import từ file database của bạn

const RestoreAdminScreen = () => {

  const handleRestore = async () => {
    try {
      await restoreAdmin();
      Alert.alert('✅ Thành công', 'Tài khoản admin đã được khôi phục.\nUsername: admin\nPassword: 123456');
    } catch (error) {
      console.error('❌ Lỗi khi khôi phục admin:', error);
      Alert.alert('❌ Lỗi', 'Không thể khôi phục admin, kiểm tra console.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Khôi phục tài khoản Admin</Text>
      <Text style={styles.text}>
        Nếu admin bị đổi role hoặc xóa, bấm nút dưới đây để khôi phục.
      </Text>
      <Button title="Khôi phục Admin" onPress={handleRestore} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f6fa'
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20
  },
  text: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center'
  }
});

export default RestoreAdminScreen;
