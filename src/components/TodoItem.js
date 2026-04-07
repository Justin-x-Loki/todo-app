import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { toggleTodo, deleteTodo } from '../services/todoService';
import { showConfirmAlert, showErrorAlert } from '../utils/alert'; 

export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggle = async () => {
    setIsUpdating(true);
    const { data, error } = await toggleTodo(todo.id, !todo.is_completed);
    setIsUpdating(false);

    if (error) {
      showErrorAlert('Error', 'Could not update todo');
    } else {
      onUpdate(data);
    }
  };

  const handleDelete = () => {
    showConfirmAlert(
      'Delete Todo',
      'Are you sure you want to delete this?',
      async () => {
        // onConfirm
        const { error } = await deleteTodo(todo.id);
        if (error) {
          showErrorAlert('Error', 'Could not delete todo');
        } else {
          onDelete(todo.id);
        }
      },
      null // onCancel - do nothing
    );
  };

  return (
    <View style={styles.container}>
      {/* Checkbox */}
      <Pressable
        style={styles.checkboxArea}
        onPress={handleToggle}
        disabled={isUpdating}
        hitSlop={10}
      >
        {isUpdating ? (
          <ActivityIndicator size="small" color="#007AFF" />
        ) : (
          <View style={[styles.checkbox, todo.is_completed && styles.checkboxChecked]}>
            {todo.is_completed && <Text style={styles.checkmark}>✓</Text>}
          </View>
        )}
      </Pressable>

      {/* Todo Title */}
      <Text
        style={[styles.title, todo.is_completed && styles.titleCompleted]}
        numberOfLines={2}
      >
        {todo.title}
      </Text>

      {/* Delete Button */}
      <Pressable
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && styles.deleteButtonPressed,
        ]}
        onPress={handleDelete}
        hitSlop={10}
      >
        <Text style={styles.deleteText}>✕</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  checkboxArea: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#aaa',
  },
  deleteButton: {
    width: 34,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    borderRadius: 8,
  },
  deleteButtonPressed: {
    backgroundColor: '#ffe5e5',
  },
  deleteText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
