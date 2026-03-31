import { StatusBar } from 'expo-status-bar';
import {Image} from 'react-native'; 
import { Text, TextInput, View } from 'react-native';
import styles from './css/style';


export default function App() {
  return (
    <View style={styles.container}>
      <Text>Login</Text>
      <TextInput placeholder="login" style={styles.input} />
      <Text>Senha</Text>
      <TextInput placeholder="senha" style={styles.input} />
      <StatusBar style="auto" />
    </View>
  );
}
