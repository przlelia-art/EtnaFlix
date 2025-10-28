import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  const [message, setMessage] = useState("Bientôt vous pourrez voir les meilleurs films");
  
  return (
    <View style={styles.container}>
      <Text>{message}</Text>
      <Button title="Cliquez ici" onPress={() => setMessage("Merci d'avoir cliqué !")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
