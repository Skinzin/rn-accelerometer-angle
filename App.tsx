import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Accelerometer } from 'expo-sensors';
import { useEffect, useState } from 'react';

const RAD_TO_DEG = 180 / Math.PI
// ? Anotação sobre a angulação
// X -> ESQ/DIR
// Y -> FRENT/TRÁS
// Z -> CIMA/BAIXO

export default function App() {
  const [{x, y, z}, setData] = useState({
    x: 0,
    y: 0,
    z: 0
  })
  const [subscription, setSubscription] = useState<any>(null);

  const rollDegrees = Math.atan2(x, z) * RAD_TO_DEG
  const pitchDegrees = Math.atan2(y, z) * RAD_TO_DEG

  const subscribe = () => {
    setSubscription(Accelerometer.addListener(setData));
  };

  const unsubscribe = () => {
    subscription && subscription.remove();
    setSubscription(null);
  };

  const toggleSubscription = () => {
    subscription ? unsubscribe() : subscribe();
  };
  
  useEffect(() => {
    subscribe();
    return () => unsubscribe();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={[styles.mainText, styles.text]}>{pitchDegrees.toFixed(0)}°</Text>
      <Text style={styles.text}>Inclinação Lateral: {rollDegrees.toFixed(0)}°</Text>
      <Text style={styles.text}>Inclinação Frente/Tras: {pitchDegrees.toFixed(0)}°</Text>

      <View>
        <TouchableOpacity onPress={toggleSubscription} >
          <Text style={styles.text}>{subscription ? 'Pausar' : 'Iniciar'}</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000003',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: "#9f9fa9"
  },
  mainText: {
    fontSize: 128
  }
});
