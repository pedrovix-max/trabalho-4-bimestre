import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import BoasVindas from './screens/BoasVindas';
import Login from './screens/Login';
import Cadastro from './screens/Cadastro';
import Tarefas from './screens/Tarefas';
import FormularioTarefa from './screens/FormularioTarefa';
import Perfil from './screens/Perfil';
import { UsuarioContexto } from './contexto/UsuarioContexto';
import { iniciarBanco } from './database/banco';
import { cores } from './Estilos/cores';
import { fontes } from './Estilos/fontes';

iniciarBanco();

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Abas() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSecundario,
        tabBarLabelStyle: { fontFamily: fontes.media, fontSize: 12 },
        tabBarStyle: { backgroundColor: cores.superficie, borderTopColor: cores.borda },
      }}
    >
      <Tab.Screen
        name="Tarefas"
        component={Tarefas}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="checkbox-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={Perfil}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [usuario, setUsuario] = useState(null);

  const [fontesCarregadas] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontesCarregadas) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <UsuarioContexto.Provider value={{ usuario, setUsuario }}>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            {usuario ? (
              <>
                <Stack.Screen name="Principal" component={Abas} />
                <Stack.Screen name="FormularioTarefa" component={FormularioTarefa} />
              </>
            ) : (
              <>
                <Stack.Screen name="BoasVindas" component={BoasVindas} />
                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="Cadastro" component={Cadastro} />
              </>
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </UsuarioContexto.Provider>
    </SafeAreaProvider>
  );
}
