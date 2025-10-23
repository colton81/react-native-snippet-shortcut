// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// React Native snippet templates
export const snippets = {
	functionalComponent: (name: string) => `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { StaticScreenProps } from "@react-navigation/native";

interface ${name}Props {
  // Define your props here
}
type ${name}Params = StaticScreenProps<${name}>;
export const ${name} = ({...props}: ${name}Params) => {
  return (
    <View style={styles.container}>
      <Text>${name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});


`,

	useStateHook: () => `const [state, setState] = useState();`,
	
	useEffectHook: () => `useEffect(() => {
  // Effect logic here
  
  return () => {
    // Cleanup logic here
  };
}, []);`,

	styleSheet: () => `const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});`,

	flatList: () => `<FlatList
  data={data}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <View>
      <Text>{item.name}</Text>
    </View>
  )}
/>`,

	touchableOpacity: () => `<TouchableOpacity onPress={() => {}}>
  <Text>Press me</Text>
</TouchableOpacity>`,

	textInput: () => `<TextInput
  value={value}
  onChangeText={setValue}
  placeholder="Enter text"
  style={styles.input}
/>`,

	scrollView: () => `<ScrollView>
  {/* Content here */}
</ScrollView>`,

	safeAreaView: () => `<SafeAreaView style={styles.container}>
  {/* Content here */}
</SafeAreaView>`,

	navigationSetup: (screenName: string) => `import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function ${screenName}() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}`,

	modal: () => `<Modal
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
</Modal>`,

	image: () => `<Image
  source={{ uri: 'https://example.com/image.jpg' }}
  style={styles.image}
  resizeMode="cover"
/>`,

	pressable: () => `<Pressable
  onPress={() => {}}
  style={({ pressed }) => [
    styles.button,
    pressed && styles.buttonPressed
  ]}
>
  <Text>Press me</Text>
</Pressable>`,

	activityIndicator: () => `<ActivityIndicator size="large" color="#0000ff" />`,

	switchComponent: () => `<Switch
  value={isEnabled}
  onValueChange={setIsEnabled}
  trackColor={{ false: '#767577', true: '#81b0ff' }}
  thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
/>`,

	keyboardAvoidingView: () => `<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  style={styles.container}
>
  {/* Content here */}
</KeyboardAvoidingView>`,

	sectionList: () => `<SectionList
  sections={sections}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Text>{item.title}</Text>}
  renderSectionHeader={({ section: { title } }) => (
    <Text style={styles.header}>{title}</Text>
  )}
/>`,

	useRefHook: () => `const ref = useRef(null);`,

	useCallbackHook: () => `const memoizedCallback = useCallback(() => {
  // Callback logic here
}, [dependency]);`,

	useMemoHook: () => `const memoizedValue = useMemo(() => {
  // Expensive calculation here
  return computedValue;
}, [dependency]);`,

	useContextHook: () => `const value = useContext(MyContext);`,

	customHook: (hookName: string) => `const use${hookName} = () => {
  const [state, setState] = useState();

  useEffect(() => {
    // Hook logic here
  }, []);

  return { state, setState };
};`,

	asyncStorageGet: () => `const getData = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      return JSON.parse(value);
    }
  } catch (error) {
    console.error('Error reading data:', error);
  }
};`,

	asyncStorageSet: () => `const storeData = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error storing data:', error);
  }
};`,

	fetchAPI: () => `const fetchData = async () => {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};`,

	animatedValue: () => `const animatedValue = useRef(new Animated.Value(0)).current;

const startAnimation = () => {
  Animated.timing(animatedValue, {
    toValue: 1,
    duration: 1000,
    useNativeDriver: true,
  }).start();
};`,

	touchableHighlight: () => `<TouchableHighlight
  onPress={() => {}}
  underlayColor="#DDDDDD"
  style={styles.button}
>
  <Text>Press me</Text>
</TouchableHighlight>`,

	view: () => `<View style={styles.container}>
  {/* Content here */}
</View>`,

	text: () => `<Text style={styles.text}>Text content</Text>`,

	alertDialog: () => `Alert.alert(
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
);`,

	dimensions: () => `const { width, height } = Dimensions.get('window');`,

	platform: () => `Platform.select({
  ios: () => {
    // iOS specific code
  },
  android: () => {
    // Android specific code
  },
})();`,
};

// Insert snippet at cursor position
export function insertSnippet(snippet: string) {
	const editor = vscode.window.activeTextEditor;
	if (!editor) {
		vscode.window.showErrorMessage('No active editor found');
		return;
	}

	editor.edit(editBuilder => {
		const position = editor.selection.active;
		editBuilder.insert(position, snippet);
	});
}

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	console.log('React Native Snippet Shortcut is now active!');

	// Functional Component
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertFunctionalComponent', async () => {
			// get the name from the file name
			const name = vscode.window.activeTextEditor?.document.fileName.split('/').pop()?.replace('.tsx', '');
			if (name) {
				insertSnippet(snippets.functionalComponent(name));
			}
		})
	);

	// useState Hook
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertUseState', () => {
			insertSnippet(snippets.useStateHook());
		})
	);

	// useEffect Hook
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertUseEffect', () => {
			insertSnippet(snippets.useEffectHook());
		})
	);

	// StyleSheet
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertStyleSheet', () => {
			insertSnippet(snippets.styleSheet());
		})
	);

	// FlatList
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertFlatList', () => {
			insertSnippet(snippets.flatList());
		})
	);

	// TouchableOpacity
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertTouchableOpacity', () => {
			insertSnippet(snippets.touchableOpacity());
		})
	);

	// TextInput
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertTextInput', () => {
			insertSnippet(snippets.textInput());
		})
	);

	// ScrollView
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertScrollView', () => {
			insertSnippet(snippets.scrollView());
		})
	);

	// SafeAreaView
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertSafeAreaView', () => {
			insertSnippet(snippets.safeAreaView());
		})
	);

	// Navigation Setup
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertNavigationSetup', async () => {
			const name = await vscode.window.showInputBox({
				prompt: 'Enter app/navigator name',
				placeHolder: 'App'
			});
			if (name) {
				insertSnippet(snippets.navigationSetup(name));
			}
		})
	);

	// Modal
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertModal', () => {
			insertSnippet(snippets.modal());
		})
	);

	// Image
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertImage', () => {
			insertSnippet(snippets.image());
		})
	);

	// Pressable
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertPressable', () => {
			insertSnippet(snippets.pressable());
		})
	);

	// ActivityIndicator
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertActivityIndicator', () => {
			insertSnippet(snippets.activityIndicator());
		})
	);

	// Switch
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertSwitch', () => {
			insertSnippet(snippets.switchComponent());
		})
	);

	// KeyboardAvoidingView
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertKeyboardAvoidingView', () => {
			insertSnippet(snippets.keyboardAvoidingView());
		})
	);

	// SectionList
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertSectionList', () => {
			insertSnippet(snippets.sectionList());
		})
	);

	// useRef Hook
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertUseRef', () => {
			insertSnippet(snippets.useRefHook());
		})
	);

	// useCallback Hook
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertUseCallback', () => {
			insertSnippet(snippets.useCallbackHook());
		})
	);

	// useMemo Hook
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertUseMemo', () => {
			insertSnippet(snippets.useMemoHook());
		})
	);

	// useContext Hook
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertUseContext', () => {
			insertSnippet(snippets.useContextHook());
		})
	);

	// Custom Hook
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertCustomHook', async () => {
			const name = await vscode.window.showInputBox({
				prompt: 'Enter hook name (without "use" prefix)',
				placeHolder: 'MyHook'
			});
			if (name) {
				insertSnippet(snippets.customHook(name));
			}
		})
	);

	// AsyncStorage Get
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertAsyncStorageGet', () => {
			insertSnippet(snippets.asyncStorageGet());
		})
	);

	// AsyncStorage Set
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertAsyncStorageSet', () => {
			insertSnippet(snippets.asyncStorageSet());
		})
	);

	// Fetch API
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertFetchAPI', () => {
			insertSnippet(snippets.fetchAPI());
		})
	);

	// Animated Value
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertAnimatedValue', () => {
			insertSnippet(snippets.animatedValue());
		})
	);

	// TouchableHighlight
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertTouchableHighlight', () => {
			insertSnippet(snippets.touchableHighlight());
		})
	);

	// View
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertView', () => {
			insertSnippet(snippets.view());
		})
	);

	// Text
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertText', () => {
			insertSnippet(snippets.text());
		})
	);

	// Alert Dialog
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertAlertDialog', () => {
			insertSnippet(snippets.alertDialog());
		})
	);

	// Dimensions
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertDimensions', () => {
			insertSnippet(snippets.dimensions());
		})
	);

	// Platform
	context.subscriptions.push(
		vscode.commands.registerCommand('react-native-snippet-shortcut.insertPlatform', () => {
			insertSnippet(snippets.platform());
		})
	);
}

// This method is called when your extension is deactivated
export function deactivate() {}
