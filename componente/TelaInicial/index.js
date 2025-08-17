import { ImageBackground, Text, View, Pressable, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native'
import estilos from '../quiz/estilos';

import background from '../../assets/background.png';
import btnIniciar from '../../assets/btn_iniciar.png';

const mensagem = "Quiz de\nMatemática";

export default function TelaInicial(props) {
  
  const iniciarQuiz = () => {
    props.navigation.navigate('Quiz');
  }

  return (
    <ImageBackground source={background} style={estilos.fundo}>
      <View style={estilos.quadro}>
        <Text style={estilos.textoQuadro}>{mensagem}</Text>
      </View>
      <View style={estilos.areaBotoes}>
        <Pressable style={estilos.botao} onPress={iniciarQuiz}>
          <Image source={btnIniciar} />
        </Pressable>
      </View>
    </ImageBackground>
  )
}