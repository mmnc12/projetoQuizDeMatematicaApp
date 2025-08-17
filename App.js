
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useFonts, AnnieUseYourTelescope_400Regular } from '@expo-google-fonts/annie-use-your-telescope';

import TelaInicial from './componente/TelaInicial';
import Quiz from './componente/quiz';

const Stack = createStackNavigator();


export default function App() {

  const [loaded] = useFonts({ AnnieUseYourTelescope_400Regular })

  if (loaded) {
    return (
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name='Inicio' component={ TelaInicial } />
          <Stack.Screen name='Quiz' component={ Quiz } />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
}