import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Category } from './database';

interface Props {
  categories: Category[];
  selectedId: number | null;
  onSelect: (id: number) => void; // được gọi khi click
}

const CategorySelector: React.FC<Props> = ({ categories, selectedId, onSelect }) => {
  return (
    <View style={styles.container}>
      {categories.map((cat) => {
        const isSelected = cat.id === selectedId;
        return (
          <TouchableOpacity
            key={cat.id}
            style={[styles.button, isSelected && styles.buttonSelected]}
            onPress={() => onSelect(cat.id)}
          >
            <Text style={[styles.text, isSelected && styles.textSelected]}>{cat.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 10,
    marginBottom: 20,
    
  },

  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
  buttonSelected: {
    backgroundColor: '#FF69B4', // màu hồng khi active
  },
  text: {
    color: '#111827',
    fontWeight: '500',
  },
  textSelected: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default CategorySelector;
