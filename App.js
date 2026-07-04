import React from 'react';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import { ToastProvider } from './src/components/ToastProvider';
import { store } from './src/store/store';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <Provider store={store}>
      <ToastProvider>
        <RootNavigator />
        <StatusBar style="dark" />
      </ToastProvider>
    </Provider>
  );
}
