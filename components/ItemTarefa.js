import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

export default function ItemTarefa({ tarefa, onMarcar, onAbrir, onExcluir }) {
  const concluida = tarefa.concluida === 1;
  const urgente = tarefa.etiqueta === 'Urgente';

  return (
    <TouchableOpacity
      style={estilos.cartao}
      onPress={onAbrir}
      onLongPress={onExcluir}
      activeOpacity={0.8}
    >
      <TouchableOpacity
        style={[estilos.marcador, concluida && estilos.marcadorConcluido]}
        onPress={onMarcar}
        hitSlop={10}
      >
        {concluida && <Ionicons name="checkmark" size={16} color={cores.branco} />}
      </TouchableOpacity>

      <View style={estilos.textos}>
        <Text
          style={[estilos.titulo, concluida && estilos.tituloConcluido]}
          numberOfLines={1}
        >
          {tarefa.titulo}
        </Text>
        {!!tarefa.descricao && (
          <Text style={estilos.descricao} numberOfLines={1}>
            {tarefa.descricao}
          </Text>
        )}
      </View>

      <View style={[estilos.etiqueta, urgente && estilos.etiquetaUrgente]}>
        <Text style={[estilos.etiquetaTexto, urgente && estilos.etiquetaTextoUrgente]}>
          {tarefa.etiqueta}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  marcador: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: cores.borda,
    alignItems: 'center',
    justifyContent: 'center',
  },
  marcadorConcluido: {
    backgroundColor: cores.sucesso,
    borderColor: cores.sucesso,
  },
  textos: {
    flex: 1,
    gap: 2,
  },
  titulo: {
    fontFamily: fontes.media,
    fontSize: 15,
    color: cores.texto,
  },
  tituloConcluido: {
    color: cores.textoSecundario,
    textDecorationLine: 'line-through',
  },
  descricao: {
    fontFamily: fontes.regular,
    fontSize: 13,
    color: cores.textoSecundario,
  },
  etiqueta: {
    backgroundColor: cores.fundo,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  etiquetaUrgente: {
    backgroundColor: cores.alertaSuave,
  },
  etiquetaTexto: {
    fontFamily: fontes.media,
    fontSize: 11,
    color: cores.textoSecundario,
  },
  etiquetaTextoUrgente: {
    color: cores.alerta,
  },
});
