import React from 'react';

import { MainApp } from './src/MainApp';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import PushNotification, { Importance } from 'react-native-push-notification';
import notificationService, {
  CHANEL_INFO,
} from '@src/services/NotificationService.ts';
import { Platform } from 'react-native';

PushNotification.configure({
  // (optional) Called when Token is generated (iOS and Android)
  onRegister: function (token) {
    console.log('TOKEN:', token);
  },

  // (required) Called when a remote is received or opened, or local notification is opened
  onNotification: function (notification) {
    console.log('NOTIFICATION:', notification);

    // process the notification

    // (required) Called when a remote is received or opened, or local notification is opened
    notification.finish(PushNotificationIOS.FetchResult.NoData);
  },

  // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
  onAction: function (notification) {
    console.log('ACTION:', notification.action);
    console.log('NOTIFICATION:', notification);
    // if (Platform.OS == 'android') {
    //   PushNotification.localNotification({
    //     channelId: 'Shahzan-journal',
    //     title: 'Hello!',
    //     message: 'This is a local notification.',
    //     playSound: true,
    //     soundName: 'default',
    //     importance: 'high',
    //   });
    //   // process the action
    // }
  },

  // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
  onRegistrationError: function (err) {
    console.error(err.message, err);
  },

  // IOS ONLY (optional): default: all - Permissions to register.
  permissions: {
    alert: true,
    badge: true,
    sound: true,
  },

  // Should the initial notification be popped automatically
  // default: true
  popInitialNotification: true,

  /**
   * (optional) default: true
   * - Specified if permissions (ios) and token (android and ios) will requested or not,
   * - if not, you must call PushNotificationsHandler.requestPermissions() later
   * - if you are not using remote notification or do not have Firebase installed, use this:
   *     requestPermissions: Platform.OS === 'ios'
   */
  requestPermissions: true,
});
PushNotification.getChannels(function (channel_ids) {
  console.log('existing-chane-ids', channel_ids); // ['channel_id_1']
});
PushNotification.channelExists('Shahzan-journal', function (exists) {
  console.log('Journal-app-chanel-exists', exists); // true/false
  if (exists) {
    PushNotification.channelBlocked('Shahzan-journal', function (blocked) {
      console.log('Journal-app-chanel-blocke', blocked); // true/false
      if (blocked) {
        PushNotification.deleteChannel('Shahzan-journal');
        PushNotification.createChannel(
          {
            channelId: 'Shahzan-journal',
            channelName: 'Shahzan-journal',
            channelDescription: 'Daily journal reminder',
            importance: Importance.HIGH,
            vibrate: true,
          },
          created => {
            console.log(`createChannel returned>>'${created}'`);
            CHANEL_INFO = created;
          }
        );
      } else {
        return;
      }
    });
  } else {
    PushNotification.createChannel(
      {
        channelId: 'Shahzan-journal',
        channelName: 'Journal app',
        channelDescription: 'Daily journal reminder',
        importance: Importance.HIGH,
        vibrate: true,
      },
      created => {
        console.log(`createChannel returned>>'${created}'`);
        CHANEL_INFO = created;
      }
    );
  }
});

const App = () => {
  return <MainApp />;
};

export default App;
