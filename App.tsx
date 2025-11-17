import { useEffect, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import NativeLocalStorage from './specs/NativeLocalStorage';

type StorageItem = {
  key: string;
  value: string;
};

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent isDarkMode={isDarkMode} />
    </SafeAreaProvider>
  );
}

function AppContent({ isDarkMode }: { isDarkMode: boolean }) {
  const safeAreaInsets = useSafeAreaInsets();
  const [storageItems, setStorageItems] = useState<StorageItem[]>([]);
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');
  const [lastOperation, setLastOperation] = useState('');
  const [operationTime, setOperationTime] = useState<number | null>(null);

  const colors = {
    background: isDarkMode ? '#000000' : '#F5F5F5',
    card: isDarkMode ? '#1C1C1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#000000',
    subtext: isDarkMode ? '#8E8E93' : '#6E6E73',
    border: isDarkMode ? '#38383A' : '#D1D1D6',
    primary: '#007AFF',
    success: '#34C759',
    danger: '#FF3B30',
    warning: '#FF9500',
  };

  useEffect(() => {
    loadStoredData();
  }, []);

  function loadStoredData() {
    const allKeys = NativeLocalStorage?.getAllKeys() || [];
    const items: StorageItem[] = [];

    allKeys.forEach(key => {
      const value = NativeLocalStorage?.getItem(key);
      if (value) {
        items.push({ key, value });
      }
    });

    setStorageItems(items);
  }

  function measureOperation(operation: () => void, operationName: string) {
    const start = Date.now();
    operation();
    const end = Date.now();
    const duration = end - start;

    setOperationTime(duration);
    setLastOperation(operationName);

    // Clear the operation message after 3 seconds
    setTimeout(() => {
      setLastOperation('');
      setOperationTime(null);
    }, 3000);
  }

  function addItem() {
    if (!newKey.trim() || !newValue.trim()) {
      Alert.alert('Error', 'Please enter both key and value');
      return;
    }

    measureOperation(() => {
      NativeLocalStorage?.setItem(newValue, newKey);
      setStorageItems(prev => {
        const filtered = prev.filter(item => item.key !== newKey);
        return [...filtered, { key: newKey, value: newValue }];
      });
      setNewKey('');
      setNewValue('');
    }, `Saved "${newKey}"`);
  }

  function removeItem(key: string) {
    measureOperation(() => {
      NativeLocalStorage?.removeItem(key);
      setStorageItems(prev => prev.filter(item => item.key !== key));
    }, `Deleted "${key}"`);
  }

  function clearAll() {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to clear all stored items?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => {
            measureOperation(() => {
              NativeLocalStorage?.clear();
              setStorageItems([]);
            }, 'Cleared all data');
          },
        },
      ],
    );
  }

  function updateItem(key: string, updatedValue: string) {
    measureOperation(() => {
      NativeLocalStorage?.setItem(updatedValue, key);
      setStorageItems(prev =>
        prev.map(item =>
          item.key === key ? { ...item, value: updatedValue } : item,
        ),
      );
    }, `Updated "${key}"`);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: safeAreaInsets.top + 20 },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Native Local Storage
          </Text>
          <Text style={[styles.subtitle, { color: colors.subtext }]}>
            TurboModule Integration Demo
          </Text>
        </View>

        {/* Operation Feedback */}
        {lastOperation && (
          <View
            style={[styles.feedbackCard, { backgroundColor: colors.success }]}
          >
            <Text style={styles.feedbackText}>✓ {lastOperation}</Text>
            {operationTime !== null && (
              <Text style={styles.feedbackTime}>
                {operationTime.toFixed(3)}ms
              </Text>
            )}
          </View>
        )}

        {/* Add New Item Card */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Add New Item
          </Text>
          <TextInput
            placeholder="Key (e.g., username)"
            placeholderTextColor={colors.subtext}
            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
            value={newKey}
            onChangeText={setNewKey}
          />
          <TextInput
            placeholder="Value (e.g., John Doe)"
            placeholderTextColor={colors.subtext}
            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
            value={newValue}
            onChangeText={setNewValue}
          />
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={addItem}
          >
            <Text style={styles.buttonText}>Save to Native Storage</Text>
          </TouchableOpacity>
        </View>

        {/* Stored Items */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.cardHeader}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Stored Items ({storageItems.length})
            </Text>
            {storageItems.length > 0 && (
              <TouchableOpacity onPress={clearAll}>
                <Text style={[styles.clearButton, { color: colors.danger }]}>
                  Clear All
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {storageItems.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={[styles.emptyText, { color: colors.subtext }]}>
                No items stored yet
              </Text>
              <Text style={[styles.emptySubtext, { color: colors.subtext }]}>
                Add your first item above
              </Text>
            </View>
          ) : (
            storageItems.map(item => (
              <StorageItemRow
                key={item.key}
                item={item}
                colors={colors}
                onDelete={() => removeItem(item.key)}
                onUpdate={val => updateItem(item.key, val)}
              />
            ))
          )}
        </View>

        {/* Info Card */}
        <View
          style={[
            styles.card,
            styles.infoCard,
            { backgroundColor: colors.card },
          ]}
        >
          <Text style={[styles.infoTitle, { color: colors.text }]}>
            💡 About This Demo
          </Text>
          <Text style={[styles.infoText, { color: colors.subtext }]}>
            This app demonstrates a native TurboModule integration with
            synchronous method calls. All operations are executed directly in
            native code (Swift/Objective-C on iOS, Java/Kotlin on Android) for
            maximum performance.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function StorageItemRow({
  item,
  colors,
  onDelete,
  onUpdate,
}: {
  item: StorageItem;
  colors: any;
  onDelete: () => void;
  onUpdate: (val: string) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(item.value);

  function handleUpdate() {
    onUpdate(editValue);
    setIsEditing(false);
  }

  return (
    <View style={[styles.itemRow, { borderBottomColor: colors.border }]}>
      <View style={styles.itemContent}>
        <Text style={[styles.itemKey, { color: colors.primary }]}>
          {item.key}
        </Text>
        {isEditing ? (
          <View style={styles.editContainer}>
            <TextInput
              style={[
                styles.editInput,
                {
                  color: colors.text,
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                },
              ]}
              value={editValue}
              onChangeText={setEditValue}
              autoFocus
            />
            <View style={styles.editButtons}>
              <TouchableOpacity
                style={[
                  styles.smallButton,
                  { backgroundColor: colors.success },
                ]}
                onPress={handleUpdate}
              >
                <Text style={styles.smallButtonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.smallButton,
                  { backgroundColor: colors.subtext },
                ]}
                onPress={() => {
                  setIsEditing(false);
                  setEditValue(item.value);
                }}
              >
                <Text style={styles.smallButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <Text style={[styles.itemValue, { color: colors.text }]}>
            {item.value}
          </Text>
        )}
      </View>
      {!isEditing && (
        <View style={styles.itemActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setIsEditing(true)}
          >
            <Text style={[styles.actionButtonText, { color: colors.primary }]}>
              Edit
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={onDelete}>
            <Text style={[styles.actionButtonText, { color: colors.danger }]}>
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  feedbackCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  feedbackText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  feedbackTime: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.9,
  },
  card: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  clearButton: {
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  button: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 14,
  },
  itemRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  itemContent: {
    marginBottom: 8,
  },
  itemKey: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  itemValue: {
    fontSize: 16,
  },
  itemActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  editContainer: {
    marginTop: 8,
  },
  editInput: {
    height: 40,
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 16,
    borderWidth: 1,
    marginBottom: 8,
  },
  editButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  smallButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  smallButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  infoCard: {
    marginTop: 8,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
});

export default App;
