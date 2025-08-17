import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  // quadro: {
  //   width: '80%',
  //   height: 200,

  //   marginTop: 95,
  //   alignSelf: 'center',

  //   backgroundColor: '#004C2A',
  //   borderWidth: 6,
  //   borderColor: '#fff',
  // },

  // textoQuadro: {
  //   fontFamily: 'AnnieUseYourTelescope_400Regular',
  //   fontSize: 48,
  //   color: '#fff',
  //   textAlign: 'center',
  //   lineHeight: 65,

  //   marginTop: 25,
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
    marginTop: 75,
    marginBottom: 45,
    padding: 10,
    // overflow: 'hidden',
  },
  textoQuadro: {
    fontFamily: 'AnnieUseYourTelescope_400Regular',
    fontSize: 48,
    textAlign: 'center',
    color: '#fff',
    lineHeight: 52,
  },

  botaoFechar: {
    position: 'absolute',
    top: -35,
    right: -170,

    width: 42,
    height: 42,

    backgroundColor: '#004C2A',

    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#fff',

    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    textAlignVertical: 'center',
  }
});

export default estilos;