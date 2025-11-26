import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, Alert, Image, TouchableOpacity, StyleSheet, Text, ScrollView } from 'react-native';
import { fetchCategories, addProduct, User } from '../../database';
import CategorySelector from '../../CategorySelector';
import * as ImagePicker from 'react-native-image-picker';
import AdminFooter from '../AdminFooter';

type Props = { currentUser: User, navigation: any };

export default function AddProductScreen({ currentUser, navigation }: any) {
    const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [img, setImg] = useState<string | null>(null);
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

    useEffect(() => {
        const loadCategories = async () => {
            const cats = await fetchCategories();
            setCategories(cats);
            if (cats.length > 0) setSelectedCategoryId(cats[0].id);
        };
        loadCategories();
    }, []);

    const handleChooseImage = () => {
        ImagePicker.launchImageLibrary({ mediaType: 'photo', quality: 0.7 }, (res) => {
            if (!res.didCancel && res.assets && res.assets.length > 0) {
                setImg(res.assets[0].uri || null);
            }
        });
    };

    const handleAddProduct = async () => {
        if (!name || !price || !selectedCategoryId) {
            Alert.alert('❌ Vui lòng điền đầy đủ thông tin sản phẩm');
            return;
        }

        const success = await addProduct(currentUser, {
            name,
            price: parseFloat(price),
            img: img || 'default.jpg',
            categoryId: selectedCategoryId,
        });

        if (success) {
            Alert.alert('✅ Thêm sản phẩm thành công');
            setName('');
            setPrice('');
            setImg(null);
            setSelectedCategoryId(categories[0]?.id || null);
        }
    };

    return (
        <ScrollView style={styles.container}>
            {/* Header / Back */}
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Text style={styles.backText}>← Quay lại</Text>
            </TouchableOpacity>

            <Text style={styles.screenTitle}>Thêm sản phẩm mới</Text>

            <TextInput placeholder="Tên sản phẩm" value={name} onChangeText={setName} style={styles.input} />
            <TextInput placeholder="Giá sản phẩm" value={price} onChangeText={setPrice} keyboardType="numeric" style={styles.input} />

            <TouchableOpacity onPress={handleChooseImage} style={styles.imagePicker}>
                <Text style={{ color: '#555' }}>{img ? 'Ảnh đã chọn' : 'Chọn ảnh sản phẩm'}</Text>
            </TouchableOpacity>
            {img && <Image source={{ uri: img }} style={styles.previewImage} />}

            <CategorySelector categories={categories} selectedId={selectedCategoryId} onSelect={setSelectedCategoryId} />

            <TouchableOpacity style={styles.addButton} onPress={handleAddProduct}>
                <Text style={styles.addButtonText}>Thêm sản phẩm</Text>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f5f6fa' },
    backButton: { marginBottom: 15 },
    backText: { fontSize: 16, color: 'blue' },
    screenTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#2d3436' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 8, marginBottom: 10, backgroundColor: '#fff' },
    imagePicker: { borderWidth: 1, borderColor: '#ccc', padding: 12, marginVertical: 10, borderRadius: 8, backgroundColor: '#eee', alignItems: 'center' },
    previewImage: { width: 120, height: 120, marginVertical: 10, borderRadius: 10, alignSelf: 'center' },
    addButton: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
    addButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
