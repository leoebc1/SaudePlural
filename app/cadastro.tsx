import { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import BackgroundGradient from '../components/BackgroundGradient';
import Header from '@/components/Header';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

export default function CadastroScreen() {
  const [form, setForm] = useState({
    nome: '',
    sobrenome: '',
    email: '',
    senha: '',
    profissao: '',
  });

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  return (
    <BackgroundGradient>
      <Header />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Card marginTop={30}>
          <View style={styles.row}>
            <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
              <Input
                placeholder="Nome"
                value={form.nome}
                onChangeText={(value) => handleChange('nome', value)}
              />
            </View>
            
            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Input
                placeholder="Sobrenome"
                value={form.sobrenome}
                onChangeText={(value) => handleChange('sobrenome', value)}
              />
            </View>
          </View>

          <Input
            placeholder="E-mail"
            value={form.email}
            onChangeText={(value) => handleChange('email', value)}
            keyboardType="email-address"
          />

          <Input
            placeholder="Senha"
            value={form.senha}
            onChangeText={(value) => handleChange('senha', value)}
            secureTextEntry
          />

          <Input
            placeholder="Profissão"
            value={form.profissao}
            onChangeText={(value) => handleChange('profissao', value)}
          />

          <Button
            title="Cadastrar"
            variant="register"
            onPress={() => router.push('/menu')}
          />
        </Card>
      </ScrollView>
    </BackgroundGradient>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: 30,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  inputContainer: {
    marginBottom: 0,
  },
});