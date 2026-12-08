import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

export default function Logo() {
  return (
    <View style={estilos.container}>
      <View style={estilos.icone}>
        <Ionicons name="checkmark-done" size={22} color={cores.branco} />
      </View>
      <Text style={estilos.nome}>TaskUp</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icone: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nome: {
    fontFamily: fontes.negrito,
    fontSize: 20,
    color: cores.texto,
  },
});
