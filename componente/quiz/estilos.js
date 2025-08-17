import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  fundo: {
    width: '100%',
    height: '100%',

    justifyContent: 'space-between',
  },
  // quadro: {
  //   width: '80%',
  //   height: 200,

  //   backgroundColor: '#004C2A',
  //   borderWidth: 6,
  //   borderColor: '#fff',

  //   justifyContent: 'center',
  //   alignSelf: 'center',
  //   marginTop: 40,
  //   marginBottom: 45,

  //   padding: 10,
  //   overflow: 'hidden',
  // },
  // textoQuadro: {
  //   fontFamily: 'AnnieUseYourTelescope_400Regular',
  //   fontSize: 48,
  //   textAlign: 'center',
  //   color: '#fff',
  //   lineHeight: 65
  // },
  // inputResposta: {
  //   width: '80%',
  //   marginTop: -30,
  //   alignSelf: 'center',
  //   fontFamily: 'AnnieUseYourTelescope_400Regular',
  //   fontSize: 48,
  //   color: '#fff',
  //   borderBottomWidth: 4,
  //   borderBottomColor: '#fff',
  // },
  quadro: {
  width: '80%',
  height: 240,
  backgroundColor: '#004C2A',
  borderWidth: 6,
  borderColor: '#fff',
  justifyContent: 'space-around', 
  alignItems: 'center',           
  alignSelf: 'center',
  marginTop: 40,
  marginBottom: 45,
  padding: 10,
  overflow: 'hidden',
},
textoQuadro: {
  fontFamily: 'AnnieUseYourTelescope_400Regular',
  fontSize: 48, 
  textAlign: 'center',
  color: '#fff',
  lineHeight: 42,
},

inputResposta: {
  width: '80%', 
  marginTop: 10, 
  fontFamily: 'AnnieUseYourTelescope_400Regular',
  fontSize: 48, 
  color: '#fff',
  borderBottomWidth: 4,
  borderBottomColor: '#fff',
  textAlign: 'center',
},

  areaBotoes: {
    position: 'relative',
    bottom: 40,

    width: '100%',

    alignItems: 'center',
  },
  botao: {
    marginVertical: 15,
  },
});

export default estilos;