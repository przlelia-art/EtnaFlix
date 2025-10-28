import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, Image } from 'react-native';

export default function App() {
  const [message, setMessage] = useState("Bientôt vous pourrez voir les meilleurs films");
  
  return (
    <View style={styles.container}>
      <Text>{message}</Text>
      <Image
        source={require('./assets/favicon.png')}
        style={styles.image}
      />

      <Button title="Cliquez ici" onPress={() => setMessage("Merci d'avoir cliqué !")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#add8e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
