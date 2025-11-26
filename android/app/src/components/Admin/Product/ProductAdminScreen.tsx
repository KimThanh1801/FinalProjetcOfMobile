import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import Header from '../../Header';
import AdminFooter from '../AdminFooter';

type Props = { navigation: any };

export default function ProductAdminScreen({ navigation }: any) {
    return (
        <View style={styles.screen}>
            <Header />

            {/* Nút quay lại */}
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Text style={styles.backText}>← Quay lại</Text>
            </TouchableOpacity>

            <View style={styles.container}>
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: '#4CAF50' }]}
                    onPress={() => navigation.navigate('AddProduct')}
                >
                    <Text style={styles.buttonText}>Thêm sản phẩm</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: '#2196F3' }]}
                    onPress={() => navigation.navigate('ProductManagementScreen')}
                >
                    <Text style={styles.buttonText}>Quản lý sản phẩm</Text>
                </TouchableOpacity>
            </View>

            <AdminFooter />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f2f2f2',
    },
    backButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    backText: {
        fontSize: 16,
        color: 'blue',
        fontWeight: '500',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    button: {
        width: '80%',
        paddingVertical: 15,
        borderRadius: 12,
        marginVertical: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});
