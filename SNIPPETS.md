# React Native Snippets Reference

This extension provides 33 common React Native code snippets accessible from the right-click context menu.

## 📋 Available Snippets

### 1. Templates
- **Functional Component** - Complete TypeScript functional component with props, styles, and exports

### 2. Hooks (7 snippets)
- **useState** - State management hook
- **useEffect** - Side effect hook with cleanup
- **useRef** - Reference hook for DOM access or mutable values
- **useCallback** - Memoized callback hook
- **useMemo** - Memoized value hook
- **useContext** - Context consumer hook
- **Custom Hook** - Template for creating custom hooks (prompts for name)

### 3. Styles
- **StyleSheet** - StyleSheet.create with container style

### 4. Basic Components (3 snippets)
- **View** - Basic View component with styles
- **Text** - Text component with styles
- **Image** - Image component with source and resize mode

### 5. Containers (4 snippets)
- **ScrollView** - Scrollable container
- **SafeAreaView** - Safe area wrapper for notched devices
- **KeyboardAvoidingView** - Keyboard-aware container with platform-specific behavior
- **Modal** - Modal dialog with visibility controls

### 6. Lists (2 snippets)
- **FlatList** - Optimized list for large data sets
- **SectionList** - Sectioned list with headers

### 7. Touchables (3 snippets)
- **TouchableOpacity** - Button with opacity feedback
- **TouchableHighlight** - Button with highlight feedback
- **Pressable** - Modern pressable component with pressed state

### 8. Inputs (2 snippets)
- **TextInput** - Text input field with placeholder and handlers
- **Switch** - Toggle switch with custom colors

### 9. Feedback (2 snippets)
- **ActivityIndicator** - Loading spinner
- **Alert Dialog** - Native alert with multiple buttons

### 10. Navigation
- **Navigation Setup** - React Navigation stack navigator setup (prompts for name)

### 11. Storage (2 snippets)
- **AsyncStorage Get** - Async function to retrieve data from AsyncStorage
- **AsyncStorage Set** - Async function to store data in AsyncStorage

### 12. API
- **Fetch API** - Template for fetching data from API with error handling

### 13. Animation
- **Animated Value** - Animated value with timing animation example

### 14. Utilities (2 snippets)
- **Dimensions** - Get screen width and height
- **Platform Check** - Platform-specific code execution

## 🎯 How to Use

1. Open a JavaScript, TypeScript, JSX, or TSX file
2. Right-click anywhere in the editor
3. Select **"React Native Snippets"** from the context menu
4. Choose the snippet you want to insert
5. The snippet will be inserted at your cursor position

## 📝 Snippet Details

### Functional Component
```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ComponentNameProps {
  // Define your props here
}

export const ComponentName = ({}: ComponentNameProps) => {
  return (
    <View style={styles.container}>
      <Text>ComponentName</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
```

### useState Hook
```typescript
const [state, setState] = useState();
```

### useEffect Hook
```typescript
useEffect(() => {
  // Effect logic here
  
  return () => {
    // Cleanup logic here
  };
}, []);
```

### useRef Hook
```typescript
const ref = useRef(null);
```

### useCallback Hook
```typescript
const memoizedCallback = useCallback(() => {
  // Callback logic here
}, [dependency]);
```

### useMemo Hook
```typescript
const memoizedValue = useMemo(() => {
  // Expensive calculation here
  return computedValue;
}, [dependency]);
```

### useContext Hook
```typescript
const value = useContext(MyContext);
```

### Custom Hook
```typescript
const useCustomHook = () => {
  const [state, setState] = useState();

  useEffect(() => {
    // Hook logic here
  }, []);

  return { state, setState };
};
```

### StyleSheet
```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
```

### View
```typescript
<View style={styles.container}>
  {/* Content here */}
</View>
```

### Text
```typescript
<Text style={styles.text}>Text content</Text>
```

### Image
```typescript
<Image
  source={{ uri: 'https://example.com/image.jpg' }}
  style={styles.image}
  resizeMode="cover"
/>
```

### ScrollView
```typescript
<ScrollView>
  {/* Content here */}
</ScrollView>
```

### SafeAreaView
```typescript
<SafeAreaView style={styles.container}>
  {/* Content here */}
</SafeAreaView>
```

### KeyboardAvoidingView
```typescript
<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  style={styles.container}
>
  {/* Content here */}
</KeyboardAvoidingView>
```

### Modal
```typescript
<Modal
  visible={isVisible}
  animationType="slide"
  transparent={true}
  onRequestClose={() => setIsVisible(false)}
>
  <View style={styles.modalContainer}>
    <View style={styles.modalContent}>
      <Text>Modal Content</Text>
      <TouchableOpacity onPress={() => setIsVisible(false)}>
        <Text>Close</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>
```

### FlatList
```typescript
<FlatList
  data={data}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <View>
      <Text>{item.name}</Text>
    </View>
  )}
/>
```

### SectionList
```typescript
<SectionList
  sections={sections}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Text>{item.title}</Text>}
  renderSectionHeader={({ section: { title } }) => (
    <Text style={styles.header}>{title}</Text>
  )}
/>
```

### TouchableOpacity
```typescript
<TouchableOpacity onPress={() => {}}>
  <Text>Press me</Text>
</TouchableOpacity>
```

### TouchableHighlight
```typescript
<TouchableHighlight
  onPress={() => {}}
  underlayColor="#DDDDDD"
  style={styles.button}
>
  <Text>Press me</Text>
</TouchableHighlight>
```

### Pressable
```typescript
<Pressable
  onPress={() => {}}
  style={({ pressed }) => [
    styles.button,
    pressed && styles.buttonPressed
  ]}
>
  <Text>Press me</Text>
</Pressable>
```

### TextInput
```typescript
<TextInput
  value={value}
  onChangeText={setValue}
  placeholder="Enter text"
  style={styles.input}
/>
```

### Switch
```typescript
<Switch
  value={isEnabled}
  onValueChange={setIsEnabled}
  trackColor={{ false: '#767577', true: '#81b0ff' }}
  thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
/>
```

### ActivityIndicator
```typescript
<ActivityIndicator size="large" color="#0000ff" />
```

### Alert Dialog
```typescript
Alert.alert(
  'Alert Title',
  'Alert message',
  [
    {
      text: 'Cancel',
      onPress: () => console.log('Cancel Pressed'),
      style: 'cancel',
    },
    { text: 'OK', onPress: () => console.log('OK Pressed') },
  ]
);
```

### Navigation Setup
```typescript
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

### AsyncStorage Get
```typescript
const getData = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      return JSON.parse(value);
    }
  } catch (error) {
    console.error('Error reading data:', error);
  }
};
```

### AsyncStorage Set
```typescript
const storeData = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error storing data:', error);
  }
};
```

### Fetch API
```typescript
const fetchData = async () => {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};
```

### Animated Value
```typescript
const animatedValue = useRef(new Animated.Value(0)).current;

const startAnimation = () => {
  Animated.timing(animatedValue, {
    toValue: 1,
    duration: 1000,
    useNativeDriver: true,
  }).start();
};
```

### Dimensions
```typescript
const { width, height } = Dimensions.get('window');
```

### Platform Check
```typescript
Platform.select({
  ios: () => {
    // iOS specific code
  },
  android: () => {
    // Android specific code
  },
})();
```

## 🎨 Context Menu Organization

The snippets are organized into logical groups in the context menu:

1. **Templates** - Component templates
2. **Hooks** - React hooks (useState, useEffect, etc.)
3. **Styles** - StyleSheet
4. **Basic** - View, Text, Image
5. **Containers** - ScrollView, SafeAreaView, Modal, KeyboardAvoidingView
6. **Lists** - FlatList, SectionList
7. **Touchables** - TouchableOpacity, TouchableHighlight, Pressable
8. **Inputs** - TextInput, Switch
9. **Feedback** - ActivityIndicator, Alert
10. **Navigation** - Navigation setup
11. **Storage** - AsyncStorage methods
12. **API** - Fetch API
13. **Animation** - Animated values
14. **Utils** - Dimensions, Platform

## 🚀 Tips

- **Component names**: The Functional Component snippet automatically uses the filename as the component name
- **Custom hooks**: When inserting a custom hook, you'll be prompted to enter the hook name (without the "use" prefix)
- **Navigation**: The Navigation Setup snippet will prompt you for a name
- **Customization**: After inserting any snippet, customize it to fit your needs

## 📦 Dependencies

Some snippets require additional packages:
- **Navigation snippets** require `@react-navigation/native` and `@react-navigation/native-stack`
- **AsyncStorage snippets** require `@react-native-async-storage/async-storage`

Make sure to install these dependencies in your project if you use these snippets.
