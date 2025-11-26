import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'react-native-image-picker';
import { fetchCategories, updateProduct, User, Product } from '../../database';
import CategorySelector from '../../CategorySelector';

type Props = { currentUser: User; navigation: any; route: any };

export default function EditProductScreen({ currentUser, navigation, route }: any) {
    const product: Product = route.params.product;

    const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
    const [name, setName] = useState(product.name);
    const [price, setPrice] = useState(product.price.toString());
    const [selectedCategoryId, setSelectedCategoryId] = useState(product.categoryId);
    const [imgUri, setImgUri] = useState(product.img);

    useEffect(() => {
        const loadCategories = async () => {
            const cats = await fetchCategories();
            setCategories(cats);
            if (!selectedCategoryId && cats.length > 0) setSelectedCategoryId(cats[0].id);
        };
        loadCategories();
    }, []);

    const chooseImage = () => {
        ImagePicker.launchImageLibrary(
            { mediaType: 'photo', quality: 0.8 },
            (response) => {
                if (response.didCancel) return;
                if (response.assets && response.assets.length > 0) {
                    setImgUri(response.assets[0].uri || '');
                }
            }
        );
    };

    const handleUpdate = async () => {
        if (!name || !price || !selectedCategoryId) {
            Alert.alert('❌ Vui lòng điền đầy đủ thông tin');
            return;
        }

        const updatedProduct: Product = {
            ...product,
            name,
            price: parseFloat(price),
            categoryId: selectedCategoryId,
            img: imgUri, // ảnh mới
        };

        const success = await updateProduct(currentUser, updatedProduct);

        if (success) {
            Alert.alert('✅ Cập nhật sản phẩm thành công');
            navigation.goBack();
        } else {
            Alert.alert('❌ Cập nhật thất bại');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Chỉnh sửa sản phẩm</Text>

            {/* Preview ảnh */}


            <TextInput
                placeholder="Tên sản phẩm"
                style={styles.input}
                value={name}
                onChangeText={setName}
            />
            <TextInput
                placeholder="Giá sản phẩm"
                style={styles.input}
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
            />
            <CategorySelector
                categories={categories}
                selectedId={selectedCategoryId}
                onSelect={setSelectedCategoryId}
            />
            {imgUri ? (
                <Image
                    source={{ uri: imgUri.startsWith('http') ? imgUri : 'file://' + imgUri }}
                    style={styles.imagePreview}
                />
            ) : null}
            <TouchableOpacity style={styles.button} onPress={chooseImage}>
                <Text style={styles.buttonText}>Chọn ảnh mới</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleUpdate}>
                <Text style={styles.buttonText}>Cập nhật sản phẩm</Text>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f0f2f5',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#dcdde1',
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderRadius: 12,
        backgroundColor: '#fff',
        fontSize: 16,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    imagePreview: {
        width: 180,
        height: 180,
        borderRadius: 15,
        marginBottom: 15,
        alignSelf: 'center',
        borderWidth: 1,
        borderColor: '#dcdde1',
    },
    button: {
        backgroundColor: '#FF69B4',
        paddingVertical: 14,
        borderRadius: 12,
        marginVertical: 8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 3 },
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

