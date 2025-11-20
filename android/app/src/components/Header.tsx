import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabParamList } from './AppTabs';
const Header = () => {
    const [user, setUser] = useState<{ username: string; role: string } | null>(null);
    const navigation = useNavigation<NativeStackNavigationProp<BottomTabParamList>>();
    useFocusEffect(
        useCallback(() => {
            const loadUser = async () => {
                const loggedInUser = await AsyncStorage.getItem('loggedInUser');
                setUser(loggedInUser ? JSON.parse(loggedInUser) : null);
            };
            loadUser();
        }, [])
    );
    const handleLogout = async () => {
        await AsyncStorage.removeItem('loggedInUser');
        setUser(null); // Xóa thông tin người dùng trong state
        navigation.navigate('LoginSqlite'); // Điều hướng về trang Login lưu db bằng AsyncStorage
    };
    return (
        <View style={styles.header}>
            {user ? (
                <>
                    <Text style={styles.userInfo}>
                        {user.username && user.role
                            ? `Xin chào, ${user.username} (${user.role})`
                            : null}
                    </Text>
                    <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                        <Text style={styles.logoutText}>Đăng Xuất</Text>
                    </TouchableOpacity>
                </>
            ) : (
                <Text style={styles.userInfo}>Bạn chưa đăng nhập</Text>
            )}
        </View>
    );
};
const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: '#18accdff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    userInfo: {
        color: 'white',
        fontSize: 16,
    },
    logoutButton: {
        backgroundColor: '#ff5252',
        padding: 8,
        borderRadius: 5,
    },
    logoutText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
export default Header;