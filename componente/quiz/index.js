import { useState } from 'react';
import { ImageBackground, Text, View, TextInput, Pressable, Image } from 'react-native';
import estilos from './estilos';

import background from '../../assets/background.png';
import { retornaQuestao, verificaRespostaCerta } from '../../servicos/geraQuestao';

import btn_responder from '../../assets/btn_responder.png';
import btn_proxima from '../../assets/btn_proxima.png';
import ModalResposta from '../modalResposta';

export default function Quiz() {

  const [ mensagem, setMensagem ] = useState();
  const [ modalVisibilidade, setModalVisibilidade ] = useState(false);

  const [ respostaDigitada, setRespostaDigitada ] = useState();
  const [ questao, setQuestao ] = useState(retornaQuestao());

  const exibeMensagemAcerto = () => {
    setMensagem('Parabéns\nVocê acertou!');
    setModalVisibilidade(true);
  }

  const exibeMensagemErro = () => {
    setMensagem('Poxa\nVocê errou!');
    setModalVisibilidade(true);
  }

  const RespondeQuestao = () => {
    const respondeuCerto = verificaRespostaCerta(respostaDigitada, questao.Resultado);

    if (respondeuCerto) {
      exibeMensagemAcerto();
    } else {
      exibeMensagemErro();
    }

    ProximaQuestao();
  }

  const ProximaQuestao = () => {
    const novaQuestao = retornaQuestao();

    setQuestao(novaQuestao);
    setRespostaDigitada('');
  }

  return (
    <ImageBackground source={background} style={estilos.fundo}>
      <View>
        <View style={estilos.quadro}>
          <Text style={estilos.textoQuadro}>Pergunta</Text>
          <Text style={estilos.textoQuadro}>{questao.Pergunta}</Text>

          <TextInput
            style={estilos.inputResposta}
            defaultValue=''
            keyboardType='number-pad'
            onChangeText={valorInput => setRespostaDigitada(valorInput.replace(/[^0-9]/g, ''))}
            value={respostaDigitada}
          />
        </View>
      </View>
      <View style={estilos.areaBotoes}>
        <Pressable style={estilos.botao} onPress={RespondeQuestao}>
          <Image source={btn_responder} />
        </Pressable>
        <Pressable style={estilos.botao} onPress={ProximaQuestao}>
          <Image source={btn_proxima} />
        </Pressable>
      </View>
      <ModalResposta mensagem={mensagem} modalVisibilidade={modalVisibilidade} setModalVisibilidade={setModalVisibilidade} />
    </ImageBackground>
  )
}