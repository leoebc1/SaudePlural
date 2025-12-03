import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
}

export default function Checkbox({ label, checked, onToggle }: CheckboxProps) {
  return (
    <View style={styles.checkboxContainer}>
      <TouchableOpacity 
        style={[styles.checkbox, checked && styles.checkboxChecked]}
        onPress={onToggle}
      >
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>
      <Text style={styles.checkboxLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: colors.buttons.login,
    borderRadius: 3,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.buttons.login,
  },
  checkmark: {
    color: colors.text.light,
    fontSize: 12,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 14,
    color: colors.text.label,
  },
});