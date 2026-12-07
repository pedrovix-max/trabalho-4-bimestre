import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Logo from '../components/Logo';
import CartaoPrevia from '../components/CartaoPrevia';
import BotaoPrimario from '../components/BotaoPrimario';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

export default function BoasVindas({ navigation }) {
  return (
    <SafeAreaView style={estilos.tela}>
      <ScrollView
        contentContainerStyle={estilos.conteudo}
        showsVerticalScrollIndicator={false}
      >
        <Logo />

        <View style={estilos.centro}>
          <CartaoPrevia />

          <View style={estilos.textos}>
            <Text style={estilos.titulo}>Suas tarefas, sempre em ordem.</Text>
            <Text style={estilos.subtitulo}>
              Organize o seu dia, defina prioridades e acompanhe tudo o que precisa
              ser feito em um só lugar.
            </Text>
          </View>
        </View>

        <View style={estilos.acoes}>
          <BotaoPrimario
            titulo="Começar"
            icone="arrow-forward"
            onPress={() => navigation.navigate('Cadastro')}
          />

          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={estilos.link}>
              Já tem uma conta? <Text style={estilos.linkDestaque}>Entrar</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 32,
  },
  centro: {
    gap: 32,
  },
  textos: {
    gap: 12,
  },
  titulo: {
    fontFamily: fontes.negrito,
    fontSize: 30,
    lineHeight: 38,
    color: cores.texto,
  },
  subtitulo: {
    fontFamily: fontes.regular,
    fontSize: 16,
    lineHeight: 24,
    color: cores.textoSecundario,
  },
  acoes: {
    gap: 16,
  },
  link: {
    fontFamily: fontes.regular,
    fontSize: 14,
    color: cores.textoSecundario,
    textAlign: 'center',
  },
  linkDestaque: {
    fontFamily: fontes.seminegrito,
    color: cores.primaria,
  },
});
