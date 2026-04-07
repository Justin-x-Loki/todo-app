import { Alert, Platform } from 'react-native';
//INTERMITENT SOLUTION FOR ERROR HANDLING NEED TO BE HANDLED DIFFERENTLY
export const showConfirmAlert = (title, message, onConfirm, onCancel) => {
  if (Platform.OS === 'web') {
    // Browser native confirm dialog
    const confirmed = window.confirm(`${title}\n\n${message}`);
    if (confirmed) {
      onConfirm();
    } else if (onCancel) {
      onCancel();
    }
  } else {
    // React Native Alert for Android/iOS
    Alert.alert(title, message, [
      {
        text: 'Cancel',
        style: 'cancel',
        onPress: onCancel,
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: onConfirm,
      },
    ]);
  }
};

export const showErrorAlert = (title, message) => {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};
