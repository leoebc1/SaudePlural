import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface UserMenuBarProps {
  userName?: string;
  onMenuPress?: () => void;
  onProfilePress?: () => void;
}

export default function UserMenuBar({ 
  userName = 'Nome do usuário aqui',
  onMenuPress,
  onProfilePress 
}: UserMenuBarProps) {
  return (
    <View style={styles.userMenuBar}>
      <TouchableOpacity style={styles.menuIcon} onPress={onMenuPress}>
        <Ionicons name="menu" size={24} color="#333" />
      </TouchableOpacity>
      
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{userName}</Text>
      </View>
      
      <TouchableOpacity style={styles.profileIcon} onPress={onProfilePress}>
        <Ionicons name="person-outline" size={24} color="#333" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  userMenuBar: {
    width: '100%', 
    maxWidth: 480, 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20, 
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
    borderRadius: 25,
    marginBottom: 20,
    marginHorizontal: 'auto', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2, 
    shadowRadius: 8,
    elevation: 5,
  },
  menuIcon: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 6,
  },
  userInfo: {
    flex: 1,
    paddingHorizontal: 15, 
  },
  userName: {
    fontSize: 16, 
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  profileIcon: {
    padding: 6,
  },
});