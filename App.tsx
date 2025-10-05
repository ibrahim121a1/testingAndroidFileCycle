/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  Button,
  NativeModules,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  View,
  LogBox,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { launchImageLibrary } from 'react-native-image-picker';
import DocumentPicker from '@react-native-documents/picker';

const { LifecycleModule } = NativeModules;

// Ignore any temporary log warnings (optional)
LogBox.ignoreLogs(['new NativeEventEmitter']);

function App() {
  const openGallery = async () => {
    try {
      LifecycleModule?.setExternalIntentOpen?.(true); // tell native: picker open
      const result = await launchImageLibrary({
        mediaType: 'photo',
      });
      console.log('Gallery result:', result);
    } catch (err) {
      console.error('Gallery picker error:', err);
    } finally {
      LifecycleModule?.setExternalIntentOpen?.(false); // reset when done
    }
  };

  const openDocumentPicker = async () => {
    try {
      console.log('Opening document picker...');
      console.log('DocumentPicker module:', DocumentPicker);
      console.log('DocumentPicker keys:', Object.keys(DocumentPicker));

      LifecycleModule?.setExternalIntentOpen?.(true);

      // Pick document - try without types first
      console.log('About to call DocumentPicker.pick...');
      const result = await DocumentPicker.pick({
        // copyTo: 'cachesDirectory',
        allowMultiSelection: false,
      });

      console.log('DocumentPicker.pick completed, result:', result);
      console.log('Result type:', typeof result);
      console.log('Result is array:', Array.isArray(result));

      if (Array.isArray(result) && result.length > 0) {
        console.log('Picked document:', result[0]);
      } else {
        console.log('No document selected, result:', result);
      }
    } catch (err) {
      console.log('Caught error:', err);
      console.log('Error type:', typeof err);
      console.log('Error message:', err.message);
      
      if (DocumentPicker.isCancel(err)) {
        console.log('User cancelled document picker');
      } else {
        console.error('Document picker error:', err);
      }
    } finally {
      LifecycleModule?.setExternalIntentOpen?.(false);
      console.log('Document picker closed, reset flag');
    }
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <Button title="Open Gallery" onPress={openGallery} />
        <View style={{ height: 20 }} />
        <Button title="Open Document Picker" onPress={openDocumentPicker} />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
