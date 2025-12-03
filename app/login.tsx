import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import BackgroundGradient from '../components/BackgroundGradient';
import Header from '@/components/Header';
import Card from '../components/Card';
import Input from '../components/Input';
import Checkbox from '../components/Checkbox';
import Button from '../components/Button';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [salvarSenha, setSalvarSenha] = useState(false);

  return (
    <BackgroundGradient>
      <Header />
      
      <Card marginTop={40}>
        <Input
          label="E-mail"
          placeholder="Digite seu e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        
        <Input
          label="Senha"
          placeholder="Digite sua senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />
        
        <Checkbox
          label="Salvar senha?"
          checked={salvarSenha}
          onToggle={() => setSalvarSenha(!salvarSenha)}
        />
        
        <Button
          title="Entrar"
          variant="login"
          onPress={() => router.push('/menu')}
        />
      </Card>
    </BackgroundGradient>
  );
}