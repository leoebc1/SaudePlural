import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';

type ButtonVariant = 'primary' | 'secondary' | 'login' | 'register' | 'start';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export default function Button({ 
  title, 
  onPress, 
  variant = 'primary',
  fullWidth = true 
}: ButtonProps) {
  const getButtonStyle = () => {
    switch(variant) {
      case 'primary':
        return styles.btnPrimary;
      case 'secondary':
        return styles.btnSecondary;
      case 'login':
      case 'register':
        return styles.btnSolid;
      case 'start':
        return styles.btnStart;
      default:
        return styles.btnPrimary;
    }
  };

  const getGradientColors = () => {
    switch(variant) {
      case 'primary':
        return [colors.buttons.primaryLight, colors.buttons.primaryDark];
      case 'secondary':
        return [colors.buttons.secondaryLight, colors.buttons.secondaryDark];
      case 'start':
        return [colors.buttons.startLight, colors.buttons.startDark];
      default:
        return ['transparent', 'transparent'];
    }
  };

  const getTextStyle = () => {
    switch(variant) {
      case 'login':
      case 'register':
        return styles.btnSolidText;
      default:
        return styles.btnText;
    }
  };

  if (variant === 'login' || variant === 'register') {
    return (
      <TouchableOpacity 
        style={[getButtonStyle(), fullWidth && styles.fullWidth]}
        onPress={onPress}
      >
        <Text style={getTextStyle()}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity 
      style={[getButtonStyle(), fullWidth && styles.fullWidth]}
      onPress={onPress}
    >
      <LinearGradient
        colors={getGradientColors()}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={getTextStyle()}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btnPrimary: {
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: colors.shadow.color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: colors.shadow.opacity.medium,
    shadowRadius: 8,
    elevation: 5,
  },
  btnSecondary: {
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: colors.shadow.color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: colors.shadow.opacity.medium,
    shadowRadius: 8,
    elevation: 5,
  },
  btnSolid: {
    backgroundColor: colors.buttons.login,
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    shadowColor: colors.shadow.color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: colors.shadow.opacity.medium,
    shadowRadius: 6,
    elevation: 4,
  },
  btnStart: {
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: colors.shadow.color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: colors.shadow.opacity.small,
    shadowRadius: 8,
    elevation: 4,
  },
  gradient: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  btnText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text.dark,
  },
  btnSolidText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text.light,
  },
  fullWidth: {
    width: '100%',
  },
});