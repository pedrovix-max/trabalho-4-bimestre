import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

const tarefasExemplo = [
  { id: '1', titulo: 'Estudar para a prova', etiqueta: 'Estudos', concluida: true },
  { id: '2', titulo: 'Entregar o relatório', etiqueta: 'Urgente', concluida: false },
  { id: '3', titulo: 'Treino às 18h', etiqueta: 'Pessoal', concluida: false },
];

export default function CartaoPrevia() {
  return (
    <View style={estilos.cartao}>
      <View style={estilos.cabecalho}>
        <Text style={estilos.titulo}>Hoje</Text>
        <View style={estilos.contador}>
          <Text style={estilos.contadorTexto}>1 de 3 concluídas</Text>
        </View>
      </View>

      <View style={estilos.barra}>
        <View style={estilos.barraPreenchida} />
      </View>

      {tarefasExemplo.map((tarefa) => (
        <View key={tarefa.id} style={estilos.tarefa}>
          <View style={[estilos.marcador, tarefa.concluida && estilos.marcadorConcluido]}>
            {tarefa.concluida && <Ionicons name="checkmark" size={14} color={cores.branco} />}
          </View>
          <Text
            style={[estilos.tarefaTexto, tarefa.concluida && estilos.tarefaTextoConcluida]}
            numberOfLines={1}
          >
            {tarefa.titulo}
          </Text>
          <View
            style={[
              estilos.etiqueta,
              tarefa.etiqueta === 'Urgente' && estilos.etiquetaUrgente,
            ]}
          >
            <Text
              style={[
                estilos.etiquetaTexto,
                tarefa.etiqueta === 'Urgente' && estilos.etiquetaTextoUrgente,
              ]}
            >
              {tarefa.etiqueta}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    backgroundColor: cores.superficie,
    borderRadius: 24,
    padding: 20,
    gap: 14,
    borderWidth: 1,
    borderColor: cores.borda,
    boxShadow: '0 12px 32px rgba(15, 23, 42, 0.08)',
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titulo: {
    fontFamily: fontes.negrito,
    fontSize: 18,
    color: cores.texto,
  },
  contador: {
    backgroundColor: cores.primariaSuave,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  contadorTexto: {
    fontFamily: fontes.media,
    fontSize: 12,
    color: cores.primaria,
  },
  barra: {
    height: 6,
    borderRadius: 999,
    backgroundColor: cores.borda,
    overflow: 'hidden',
  },
  barraPreenchida: {
    width: '33%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: cores.primaria,
  },
  tarefa: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  marcador: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: cores.borda,
    alignItems: 'center',
    justifyContent: 'center',
  },
  marcadorConcluido: {
    backgroundColor: cores.sucesso,
    borderColor: cores.sucesso,
  },
  tarefaTexto: {
    flex: 1,
    fontFamily: fontes.media,
    fontSize: 15,
    color: cores.texto,
  },
  tarefaTextoConcluida: {
    color: cores.textoSecundario,
    textDecorationLine: 'line-through',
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
