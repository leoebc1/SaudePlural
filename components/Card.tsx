import { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

interface CardProps {
  children: ReactNode;
  width?: string | number;
  maxWidth?: number;
  padding?: number;
  marginTop?: number;
  marginBottom?: number;
  backgroundColor?: string;
}

export default function Card({ 
  children, 
  width = '85%',
  maxWidth = 320,
  padding = 30,
  marginTop = 0,
  marginBottom = 0,
  backgroundColor = colors.background.card 
}: CardProps) {
  return (
    <View style={[
      styles.card,
      { 
        width,
        maxWidth,
        padding,
        marginTop,
        marginBottom,
        backgroundColor,
      }
    ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    alignSelf: 'center',
    shadowColor: colors.shadow.color,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: colors.shadow.opacity.xlarge,
    shadowRadius: 25,
    elevation: 10,
  },
});