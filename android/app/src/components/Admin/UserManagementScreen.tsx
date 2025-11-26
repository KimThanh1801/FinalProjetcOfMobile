import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, Alert, Modal, TextInput, Button } from 'react-native';
import { User, deleteUser, fetchUsers, updateUser, restoreAdmin } from '../database';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Picker } from '@react-native-picker/picker';
type Props = NativeStackScreenProps<any, any>;

const UserManagementScreen = ({ navigation }: Props) => {
  const [users, setUsers] = useState<User[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('');

  const loadUsers = async () => {
    const data = await fetchUsers();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
    restoreAdmin().then(() => {
      console.log('Admin đã được khôi phục');
    });
  }, []);

  const handleDelete = (userId: number) => {
    Alert.alert('Xác nhận', 'Bạn có chắc muốn xóa user này?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          await deleteUser(userId);
          loadUsers();
        },
      },
    ]);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setUsername(user.username);
    setRole(user.role);
    setModalVisible(true);
  };

  const saveEdit = async () => {
    if (editingUser) {
      await updateUser({ ...editingUser, username, role });
      setModalVisible(false);
      setEditingUser(null);
      loadUsers();

    }
  };

  const renderRow = ({ item, index }: { item: User; index: number }) => (
    <View style={[styles.row, index % 2 === 0 ? styles.rowEven : styles.rowOdd]}>
      <Text style={[styles.cell, { flex: 1 }]}>{item.username}</Text>
      <Text style={[styles.cell, { flex: 1 }]}>{item.role}</Text>
      <View style={[{ flex: 1, flexDirection: 'row', justifyContent: 'space-around' }]}>
        {/* Chỉnh sửa */}
        <Pressable onPress={() => handleEdit(item)} style={styles.actionButton}>
          <Text style={styles.editText}>✏️</Text>
        </Pressable>

        {/* Xóa */}
        <Pressable onPress={() => handleDelete(item.id)} style={styles.actionButton}>
          <Text style={styles.deleteText}>🗑️</Text>
        </Pressable>

        {/* Xem trang chủ user */}
        <Pressable
          onPress={() =>
            navigation.navigate('AppTabs', {
              screen: 'HomeTab',       // tên tab trong AppTabs
              params: {
                screen: 'HomeScreen',  // screen trong HomeStack của tab đó
                params: { userId: item.id }, // params cho HomeScreen
              },
            })
          }
          style={styles.actionButton}
        >
          <Text style={{ fontSize: 18, color: '#6c5ce7' }}>👁️</Text>
        </Pressable>

      </View>
    </View>
  );


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Quản lý User</Text>
      </View>

      {/* Table Header */}
      <View style={styles.tableHeader}>
        <Text style={[styles.headerCell, { flex: 1 }]}>Username</Text>
        <Text style={[styles.headerCell, { flex: 1 }]}>Role</Text>
        <Text style={[styles.headerCell, { flex: 1, textAlign: 'center' }]}>Active</Text>
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderRow}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      {/* Modal chỉnh sửa */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Chỉnh sửa User</Text>
            <View>
              <Text>FullName</Text>
              <TextInput
                style={styles.input}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
              />
            </View>
            <View>
              <Text>Role</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={role}
                  onValueChange={(value) => setRole(value)}
                  style={styles.picker}
                >
                  <Picker.Item label="Admin" value="admin" />
                  <Picker.Item label="User" value="user" />
                  {/* Thêm các role khác nếu cần */}
                </Picker>
              </View>
            </View>

            <View style={styles.modalButtons}>
              <Button title="Hủy" color="#FF69B4" onPress={() => setModalVisible(false)} />
              <Button title="Lưu" onPress={saveEdit} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa'
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FF69B4'
  },

  backButton: {
    marginRight: 10,
    padding: 5
  },

  backIcon: {
    fontSize: 24,
    color: '#fff'
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff'
  },

  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#dfe6e9',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#b2bec3'
  },

  headerCell: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#2d3436'
  },

  row: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center'
  },

  rowEven: {
    backgroundColor: '#fff'
  },

  rowOdd: {
    backgroundColor: '#f1f2f6'
  },

  cell: {
    fontSize: 15,
    color: '#2d3436'
  },

  actionButton: {
    paddingHorizontal: 5
  },

  editText: {
    fontSize: 18,
    color: '#0984e3'
  },

  deleteText: {
    fontSize: 18,
    color: '#d63031'
  },

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },

  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15
  },

  input: {
    borderWidth: 1,
    borderColor: '#FF69B4',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: '#FF69B4',
    borderRadius: 5,
    marginBottom: 15,
  },

  picker: {
    height: 50,
    width: '100%',
  },

});


export default UserManagementScreen;
