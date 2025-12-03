import { View, Text, Image, StyleSheet } from 'react-native';

interface HeaderProps {
  showLogo?: boolean;
  title?: string;
  paddingTop?: number;
  paddingBottom?: number;
}

export default function Header({ 
  showLogo = true, 
  title = 'Saúde Plural',
  paddingTop = 40,
  paddingBottom = 20 
}: HeaderProps) {
  return (
    <View style={[styles.header, { paddingTop, paddingBottom }]}>
      {showLogo && (
        <Image
          source={require('../assets/images/logo_lgbtqia_saude.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      )}
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20, 
    paddingLeft: 0,
    paddingRight: 30 
  },
  logo: {
    width: 100, 
    height: 50,
    marginRight: 8, 
  },
  title: {
    fontSize: 22, 
    fontWeight: 'bold',
    color: '#000000',
  },
});