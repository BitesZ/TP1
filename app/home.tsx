import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Estilo from '../styles/style';
import BotaoVoltar from '../components/botaoVoltar';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function Home() {
  return (
    <SafeAreaView style={Estilo.container}>
      <Text>Bem-Vindo a Home!</Text>
      <BotaoVoltar />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
