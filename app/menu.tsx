import { ScrollView, StyleSheet } from 'react-native';
import BackgroundGradient from '../components/BackgroundGradient';
import Header from '@/components/Header';
import UserMenuBar from '../components/UserMenuBar';
import ModuleItem from '../components/ModuleItem';

const modules = [
  {
    id: '1',
    title: 'INTRODUÇÃO',
    description: 'Conhecendo os Conceitos de Orientação Sexual e Identidade de Gênero + Terminologias e Identidade',
    color: 'red' as const,
  },
  {
    id: '2',
    title: 'UC1',
    description: 'A Luta Pelo Direito à Saúde LGBTQIA+',
    color: 'yellow' as const,
  },
  {
    id: '3',
    title: 'UC2',
    description: 'Orientação Sexual e Identidade de Gênero na Determinação Social de Saúde Integral LGBTQIA+',
    color: 'yellowDark' as const,
  },
  {
    id: '4',
    title: 'UC3',
    description: 'Política Nacional de Saúde Integral LGBTQIA+',
    color: 'green' as const,
  },
  {
    id: '5',
    title: 'UC4',
    description: 'Plano Operacional da Política Nacional de Saúde Integral LGBTQIA+',
    color: 'blue' as const,
  },
  {
    id: '6',
    title: 'UC5',
    description: 'Plano Operacional da Política Nacional de Saúde Integral LGBTQIA+',
    color: 'purple' as const,
  },
];

export default function MenuScreen() {
  return (
    <BackgroundGradient padding={30}>
      <Header paddingBottom={20} />
      
      <UserMenuBar />
      
      <ScrollView 
        style={styles.modulesList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.modulesContent}
      >
        {modules.map((module) => (
          <ModuleItem
            key={module.id}
            title={module.title}
            description={module.description}
            color={module.color}
          />
        ))}
      </ScrollView>
    </BackgroundGradient>
  );
}

const styles = StyleSheet.create({
  modulesList: {
    width: '100%',
    flex: 1,
  },
  modulesContent: {
    paddingBottom: 30,
  },
});