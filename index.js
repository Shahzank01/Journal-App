/**
 * @format
 */

import { AppRegistry } from 'react-native';

import { startNetworkLogging } from 'react-native-network-logger';

import App from './App';
import { name as appName } from './app.json';

// PushNotification.deleteChannel(channel_id);

if (__DEV__) startNetworkLogging({ ignoredHosts: ['clients3.google.com'] });

AppRegistry.registerComponent(appName, () => App);
