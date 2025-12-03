import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import Background from '@/components/BackgroundGradient';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';

export default function IntroducaoScreen() {
  return (
    <Background showOverlay={true}>
      <Header />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Card 
          marginTop={20}
          width="100%" 
        >
          <Text style={styles.introText}>
            Este curso pretende ampliar e aperfeiçoar a capacitação de profissionais do serviço de saúde, quanto ao atendimento e acolhimento à comunidade LGBTQIAPNA+, visando diminuir o preconceito e discriminação dentro das unidades básicas de saúde, proporcionando um ambiente de maior conforto e respeito.
          </Text>

          <Text style={[styles.introText, styles.projectInfo]}>
            Como parte do Projeto Integrador, possui o intuito de gerar um impacto social positivo dentro da comunidade, relacionando saúde e diversidade.
          </Text>

          <Text style={[styles.introText, styles.creationInfo]}>
            Criado e desenvolvido pela turma do Técnico de Enfermagem 24.1M, Senac São Leopoldo, 2024.
          </Text>

          <Button
            title="Iniciar"
            variant="start"
            onPress={() => router.push('/menu')}
          />
        </Card>
      </ScrollView>
    </Background>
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
  introText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#333',
    marginBottom: 15,
    textAlign: 'justify',
  },
  projectInfo: {
    fontWeight: 'bold',
  },
  creationInfo: {
    fontSize: 13,
    color: '#555',
    marginBottom: 30,
  },
});