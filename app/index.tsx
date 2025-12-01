import { Text, View, Image } from 'react-native';
import Estilo from '../styles/style';
import HorizontalCard from '../components/horizontalCard';
import VerticalCard from '../components/verticalCard';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  const dataHorizontal = [
        { id: '1', title: 'Card 1', image: 'https://img.icons8.com/?id=20909&format=png' },
        { id: '2', title: 'Card 2', image: 'https://img.icons8.com/?id=20909&format=png' },
        { id: '3', title: 'Card 3', image: 'https://img.icons8.com/?id=20909&format=png' },
        { id: '4', title: 'Card 4', image: 'https://img.icons8.com/?id=20909&format=png' },
    ]

    const dataVertical = [
        { id: '1', title: 'Card 1', image: 'https://img.icons8.com/?id=21278&format=png' },
        { id: '2', title: 'Card 2', image: 'https://img.icons8.com/?id=21278&format=png' },
        { id: '3', title: 'Card 3', image: 'https://img.icons8.com/?id=21278&format=png' },
        { id: '4', title: 'Card 4', image: 'https://img.icons8.com/?id=21278&format=png' },
    ]

  return (
    <SafeAreaView style={[Estilo.container]}>

      {/*FlatList horizontal*/}
      <Text style={Estilo.title}>Lista Horizontal</Text>
      <HorizontalCard data={dataHorizontal}/>
      {/*ScrollView vertical*/}
      <Text style={Estilo.title}>Lista Vertical</Text>
      <VerticalCard data={dataVertical}/>

    </SafeAreaView>
  );
}
