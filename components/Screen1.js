import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button} from 'react-native';


export default function Screen1() {
  return (
    <View style={styles.container}>
        <Text
        style={styles.text}
        >Esta es la Pantalla UNO</Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },

  text:{
    fontSize: 18,
    
  }


});