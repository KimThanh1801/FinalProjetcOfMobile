import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { addUser } from '../database'; // Import hàm thêm user
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabParamList } from '../AppTabs';


const SignupSqlite = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // Mặc định là 'user'
  const navigation = useNavigation<NativeStackNavigationProp<BottomTabParamList>>();


  const handleSignup = async () => {
    if (!username || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin!');
      return;
    }


    try {
      const success = await addUser(username, password, role);
      if (success) {
        Alert.alert('Thành công', 'Đăng ký thành công!', [
          { text: 'OK', onPress: () => navigation.navigate('LoginSqlite') },
        ]);
      } else {
        Alert.alert('Lỗi', 'Tên đăng nhập đã tồn tại hoặc đăng ký thất bại');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', 'Đăng ký thất bại');
    }
  };


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng Ký</Text>
      <TextInput placeholder="Tên đăng nhập" style={styles.input} onChangeText={setUsername} value={username} />
      <TextInput placeholder="Mật khẩu" style={styles.input} secureTextEntry onChangeText={setPassword} value={password} />


      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Đăng Ký</Text>
      </TouchableOpacity>


      <TouchableOpacity onPress={() => navigation.navigate('LoginSqlite')}>
        <Text style={styles.switchText}>Đã có tài khoản? Đăng nhập ngay</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
    backgroundColor: '#ffe6f0', // nền hồng nhạt dịu mắt
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#d81b60', // màu hồng đậm cho tiêu đề
    marginBottom: 30,
  },
  input: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#f8bbd0', // viền input hồng nhạt hơn
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: '#ffffff', // input trắng nổi bật
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    width: '100%',
    backgroundColor: '#d81b60', // nút hồng đậm nổi bật
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#d81b60',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 5,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  switchText: {
    marginTop: 20,
    color: '#d81b60', // link hồng đậm
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

export default SignupSqlite;
