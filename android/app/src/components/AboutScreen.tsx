import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const AboutScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Giới thiệu cửa hàng ABC</Text>
      <Text style={styles.text}>
        Chào mừng bạn đến với cửa hàng thời trang ABC! Chúng tôi cung cấp các sản phẩm thời trang
        chất lượng cao, từ quần áo, giày dép, túi xách đến phụ kiện đa dạng.
      </Text>
      <Text style={styles.text}>
        Mục tiêu của chúng tôi là mang đến trải nghiệm mua sắm tuyệt vời, với dịch vụ tận tâm và sản phẩm
        luôn hợp xu hướng.
      </Text>
      <Text style={styles.text}>
        Hãy khám phá danh mục sản phẩm và tận hưởng trải nghiệm mua sắm dễ dàng ngay trên điện thoại của bạn!
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 15,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    color: '#1F2937',
    marginBottom: 12,
    lineHeight: 22,
  },
});

export default AboutScreen;
