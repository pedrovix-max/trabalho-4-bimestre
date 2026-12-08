import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../Estilos/cores';

export default function BotaoVoltar({ onPress }) {
  return (
    <TouchableOpacity style={estilos.botao} onPress={onPress} activeOpacity={0.7}>
      <Ionicons name="arrow-back" size={22} color={cores.texto} />
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
