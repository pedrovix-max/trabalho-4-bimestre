import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

export default function BotaoPrimario({ titulo, icone, onPress }) {
  return (
    <TouchableOpacity style={estilos.botao} onPress={onPress} activeOpacity={0.85}>
      <Text style={estilos.texto}>{titulo}</Text>
      {icone && <Ionicons name={icone} size={20} color={cores.branco} />}
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: {
    height: 56,
    borderRadius: 16,
    backgroundColor: cores.primaria,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  texto: {
    fontFamily: fontes.seminegrito,
    fontSize: 16,
    color: cores.branco,
  },
});
