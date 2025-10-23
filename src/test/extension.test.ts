import * as assert from 'assert';
import * as vscode from 'vscode';
import * as myExtension from '../extension';

suite('React Native Snippet Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	suite('Snippet Templates', () => {
		test('Functional Component snippet should contain component name', () => {
			const componentName = 'TestComponent';
			const snippet = myExtension.snippets.functionalComponent(componentName);
			
			assert.ok(snippet.includes(`const ${componentName}`), 'Should include component name in const declaration');
			assert.ok(snippet.includes(`interface ${componentName}Props`), 'Should include component props interface');
			assert.ok(snippet.includes('import React from \'react\''), 'Should import React');
			assert.ok(snippet.includes('import { View, Text, StyleSheet } from \'react-native\''), 'Should import RN components');
			assert.ok(snippet.includes('const styles = StyleSheet.create'), 'Should include StyleSheet');
			assert.ok(snippet.includes(`export default ${componentName}`), 'Should export component');
		});

		test('useState Hook snippet should be valid', () => {
			const snippet = myExtension.snippets.useStateHook();
			
			assert.ok(snippet.includes('const [state, setState] = useState()'), 'Should contain useState hook');
		});

		test('useEffect Hook snippet should include cleanup', () => {
			const snippet = myExtension.snippets.useEffectHook();
			
			assert.ok(snippet.includes('useEffect'), 'Should contain useEffect');
			assert.ok(snippet.includes('return () => {'), 'Should include cleanup function');
			assert.ok(snippet.includes('}, [])'), 'Should include empty dependency array');
		});

		test('StyleSheet snippet should be valid', () => {
			const snippet = myExtension.snippets.styleSheet();
			
			assert.ok(snippet.includes('const styles = StyleSheet.create'), 'Should create StyleSheet');
			assert.ok(snippet.includes('container'), 'Should include container style');
			assert.ok(snippet.includes('flex: 1'), 'Should include flex style');
		});

		test('FlatList snippet should include required props', () => {
			const snippet = myExtension.snippets.flatList();
			
			assert.ok(snippet.includes('<FlatList'), 'Should include FlatList component');
			assert.ok(snippet.includes('data={data}'), 'Should include data prop');
			assert.ok(snippet.includes('keyExtractor'), 'Should include keyExtractor');
			assert.ok(snippet.includes('renderItem'), 'Should include renderItem');
		});

		test('TouchableOpacity snippet should be valid', () => {
			const snippet = myExtension.snippets.touchableOpacity();
			
			assert.ok(snippet.includes('<TouchableOpacity'), 'Should include TouchableOpacity');
			assert.ok(snippet.includes('onPress'), 'Should include onPress handler');
			assert.ok(snippet.includes('<Text>'), 'Should include Text component');
		});

		test('TextInput snippet should include common props', () => {
			const snippet = myExtension.snippets.textInput();
			
			assert.ok(snippet.includes('<TextInput'), 'Should include TextInput');
			assert.ok(snippet.includes('value={value}'), 'Should include value prop');
			assert.ok(snippet.includes('onChangeText'), 'Should include onChangeText');
			assert.ok(snippet.includes('placeholder'), 'Should include placeholder');
		});

		test('ScrollView snippet should be valid', () => {
			const snippet = myExtension.snippets.scrollView();
			
			assert.ok(snippet.includes('<ScrollView>'), 'Should include ScrollView');
			assert.ok(snippet.includes('</ScrollView>'), 'Should be properly closed');
		});

		test('SafeAreaView snippet should be valid', () => {
			const snippet = myExtension.snippets.safeAreaView();
			
			assert.ok(snippet.includes('<SafeAreaView'), 'Should include SafeAreaView');
			assert.ok(snippet.includes('style={styles.container}'), 'Should include style prop');
		});

		test('Navigation Setup snippet should contain navigator name', () => {
			const navigatorName = 'AppNavigator';
			const snippet = myExtension.snippets.navigationSetup(navigatorName);
			
			assert.ok(snippet.includes(`function ${navigatorName}`), 'Should include navigator function');
			assert.ok(snippet.includes('NavigationContainer'), 'Should include NavigationContainer');
			assert.ok(snippet.includes('createNativeStackNavigator'), 'Should include stack navigator');
			assert.ok(snippet.includes('Stack.Navigator'), 'Should include Stack.Navigator');
		});
	});

	suite('Commands', () => {
		test('Insert useState command should work', async () => {
			// Create a new document
			const doc = await vscode.workspace.openTextDocument({
				content: '',
				language: 'typescript'
			});
			const editor = await vscode.window.showTextDocument(doc);

			// Execute the command
			await vscode.commands.executeCommand('react-native-snippet-shortcut.insertUseState');

			// Wait for the edit to be applied
			await new Promise(resolve => setTimeout(resolve, 100));

			// Check that the snippet was inserted
			const text = editor.document.getText();
			assert.ok(text.includes('useState'), 'useState snippet should be inserted');
		});

		test('Insert useEffect command should work', async () => {
			// Create a new document
			const doc = await vscode.workspace.openTextDocument({
				content: '',
				language: 'typescript'
			});
			const editor = await vscode.window.showTextDocument(doc);

			// Execute the command
			await vscode.commands.executeCommand('react-native-snippet-shortcut.insertUseEffect');

			// Wait for the edit to be applied
			await new Promise(resolve => setTimeout(resolve, 100));

			// Check that the snippet was inserted
			const text = editor.document.getText();
			assert.ok(text.includes('useEffect'), 'useEffect snippet should be inserted');
		});

		test('Insert StyleSheet command should work', async () => {
			// Create a new document
			const doc = await vscode.workspace.openTextDocument({
				content: '',
				language: 'typescript'
			});
			const editor = await vscode.window.showTextDocument(doc);

			// Execute the command
			await vscode.commands.executeCommand('react-native-snippet-shortcut.insertStyleSheet');

			// Wait for the edit to be applied
			await new Promise(resolve => setTimeout(resolve, 100));

			// Check that the snippet was inserted
			const text = editor.document.getText();
			assert.ok(text.includes('StyleSheet.create'), 'StyleSheet snippet should be inserted');
		});

		test('Insert FlatList command should work', async () => {
			// Create a new document
			const doc = await vscode.workspace.openTextDocument({
				content: '',
				language: 'typescriptreact'
			});
			const editor = await vscode.window.showTextDocument(doc);

			// Execute the command
			await vscode.commands.executeCommand('react-native-snippet-shortcut.insertFlatList');

			// Wait for the edit to be applied
			await new Promise(resolve => setTimeout(resolve, 100));

			// Check that the snippet was inserted
			const text = editor.document.getText();
			assert.ok(text.includes('FlatList'), 'FlatList snippet should be inserted');
		});

		test('Insert TouchableOpacity command should work', async () => {
			// Create a new document
			const doc = await vscode.workspace.openTextDocument({
				content: '',
				language: 'typescriptreact'
			});
			const editor = await vscode.window.showTextDocument(doc);

			// Execute the command
			await vscode.commands.executeCommand('react-native-snippet-shortcut.insertTouchableOpacity');

			// Wait for the edit to be applied
			await new Promise(resolve => setTimeout(resolve, 100));

			// Check that the snippet was inserted
			const text = editor.document.getText();
			assert.ok(text.includes('TouchableOpacity'), 'TouchableOpacity snippet should be inserted');
		});

		test('Insert TextInput command should work', async () => {
			// Create a new document
			const doc = await vscode.workspace.openTextDocument({
				content: '',
				language: 'typescriptreact'
			});
			const editor = await vscode.window.showTextDocument(doc);

			// Execute the command
			await vscode.commands.executeCommand('react-native-snippet-shortcut.insertTextInput');

			// Wait for the edit to be applied
			await new Promise(resolve => setTimeout(resolve, 100));

			// Check that the snippet was inserted
			const text = editor.document.getText();
			assert.ok(text.includes('TextInput'), 'TextInput snippet should be inserted');
		});

		test('Insert ScrollView command should work', async () => {
			// Create a new document
			const doc = await vscode.workspace.openTextDocument({
				content: '',
				language: 'typescriptreact'
			});
			const editor = await vscode.window.showTextDocument(doc);

			// Execute the command
			await vscode.commands.executeCommand('react-native-snippet-shortcut.insertScrollView');

			// Wait for the edit to be applied
			await new Promise(resolve => setTimeout(resolve, 100));

			// Check that the snippet was inserted
			const text = editor.document.getText();
			assert.ok(text.includes('ScrollView'), 'ScrollView snippet should be inserted');
		});

		test('Insert SafeAreaView command should work', async () => {
			// Create a new document
			const doc = await vscode.workspace.openTextDocument({
				content: '',
				language: 'typescriptreact'
			});
			const editor = await vscode.window.showTextDocument(doc);

			// Execute the command
			await vscode.commands.executeCommand('react-native-snippet-shortcut.insertSafeAreaView');

			// Wait for the edit to be applied
			await new Promise(resolve => setTimeout(resolve, 100));

			// Check that the snippet was inserted
			const text = editor.document.getText();
			assert.ok(text.includes('SafeAreaView'), 'SafeAreaView snippet should be inserted');
		});
	});

	suite('Edge Cases', () => {
		test('insertSnippet should handle no active editor gracefully', () => {
			// Close all editors
			vscode.commands.executeCommand('workbench.action.closeAllEditors');
			
			// This should not throw an error
			assert.doesNotThrow(() => {
				myExtension.insertSnippet('test snippet');
			}, 'Should not throw when no editor is active');
		});

		test('Functional component with special characters in name', () => {
			const componentName = 'My-Component_123';
			const snippet = myExtension.snippets.functionalComponent(componentName);
			
			assert.ok(snippet.includes(componentName), 'Should handle special characters in component name');
		});

		test('Navigation setup with empty string should still generate valid code', () => {
			const snippet = myExtension.snippets.navigationSetup('');
			
			assert.ok(snippet.includes('NavigationContainer'), 'Should still include NavigationContainer');
			assert.ok(snippet.includes('createNativeStackNavigator'), 'Should still include navigator');
		});
	});
});

