import { useState, useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BotaoVoltar from '../components/BotaoVoltar';
import CampoTexto from '../components/CampoTexto';
import BotaoPrimario from '../components/BotaoPrimario';
import { UsuarioContexto } from '../contexto/UsuarioContexto';
import { entrar } from '../database/banco';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

export default function Login({ navigation }) {
  const { setUsuario } = useContext(UsuarioContexto);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function fazerLogin() {
    if (!email.trim() || !senha) {
      Alert.alert('Campos vazios', 'Preencha o e-mail e a senha.');
      return;
    }

    const usuario = entrar(email.trim().toLowerCase(), senha);

    if (!usuario) {
      Alert.alert('Não foi possível entrar', 'E-mail ou senha incorretos.');
      return;
    }

    setUsuario(usuario);
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <KeyboardAvoidingView
        style={estilos.tela}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={estilos.conteudo}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <BotaoVoltar onPress={() => navigation.goBack()} />

          <View style={estilos.textos}>
            <Text style={estilos.titulo}>Bem-vindo de volta</Text>
            <Text style={estilos.subtitulo}>
              Entre na sua conta para ver as suas tarefas.
            </Text>
          </View>

          <View style={estilos.formulario}>
            <CampoTexto
              rotulo="E-mail"
              icone="mail-outline"
              placeholder="seuemail@exemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <CampoTexto
              rotulo="Senha"
              icone="lock-closed-outline"
              placeholder="Digite sua senha"
              senha
              value={senha}
              onChangeText={setSenha}
            />
          </View>

          <BotaoPrimario titulo="Entrar" icone="log-in-outline" onPress={fazerLogin} />

          <TouchableOpacity onPress={() => navigation.replace('Cadastro')}>
            <Text style={estilos.link}>
              Não tem uma conta? <Text style={estilos.linkDestaque}>Cadastre-se</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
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
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 28,
  },
  textos: {
    gap: 8,
  },
  titulo: {
    fontFamily: fontes.negrito,
    fontSize: 28,
    color: cores.texto,
  },
  subtitulo: {
    fontFamily: fontes.regular,
    fontSize: 15,
    lineHeight: 22,
    color: cores.textoSecundario,
  },
  formulario: {
    gap: 18,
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
