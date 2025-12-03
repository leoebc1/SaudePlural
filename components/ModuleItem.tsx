import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

type ModuleColor = 'red' | 'yellow' | 'yellowDark' | 'green' | 'blue' | 'purple';

interface ModuleItemProps {
  title: string;
  description: string;
  color: ModuleColor;
  icon?: string;
}

export default function ModuleItem({ 
  title, 
  description, 
  color,
  icon = 'book-outline'
}: ModuleItemProps) {
  const getColor = () => {
    return colors.moduleColors[color];
  };

  return (
    <View style={[styles.moduleItem, { borderLeftColor: getColor() }]}>
      <View style={styles.moduleContent}>
        <Text style={styles.moduleTitle}>{title}</Text>
        <Text style={styles.moduleDescription}>{description}</Text>
      </View>
      
      <View style={[styles.moduleIconBox, { borderLeftColor: getColor() }]}>
        <Ionicons name={icon} size={24} color={colors.text.dark} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  moduleItem: {
    flexDirection: 'row',
    backgroundColor: colors.background.menuBar,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: colors.shadow.color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: colors.shadow.opacity.small,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 5,
  },
  moduleContent: {
    flex: 1,
    padding: 15,
    paddingRight: 5,
  },
  moduleTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text.dark,
    marginBottom: 5,
  },
  moduleDescription: {
    fontSize: 12,
    lineHeight: 15.6,
    color: colors.text.dark,
  },
  moduleIconBox: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderLeftWidth: 5,
  },
});