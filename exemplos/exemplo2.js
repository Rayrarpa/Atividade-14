import * as Notifications from 'expo-notifications';
import { Button, View } from 'react-native';


Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default async function agendarLembrete() {

  await Notifications.setNotificationChannelAsync('default', {
    name: 'Lembretes',
    importance: Notifications.AndroidImportance.HIGH,
  });
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return;


  await Notifications.scheduleNotificationAsync({
    content: { title: 'Hora de se hidratar', body: 'Beba 500ml.' },
    trigger: { type: 'timeInterval', seconds: 10 },
  });
}