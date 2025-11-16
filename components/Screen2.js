import { StyleSheet, Text, View, Button} from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function Screen2() {
    const navigation = useNavigation();


  return (
    <View style={styles.container}>
        <Text
        style={styles.text}
        >Esta es la Pantalla Dos
        </Text>

        <Button
        title='Ir a pantalla 1'
        onPress={() => navigation.navigate('Pantalla1')}/>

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