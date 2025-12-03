import { ImageBackground, StyleSheet, View, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface BackgroundProps {
  children: ReactNode;
  showOverlay?: boolean;
  contentPadding?: number;
  contentMaxWidth?: number;
}

export default function Background({ 
  children, 
  showOverlay = true,
  contentPadding = 40,
  contentMaxWidth = 400
}: BackgroundProps) {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/images/background.png')}
        style={styles.background}
        resizeMode="cover"
      >
        {/* Overlay */}
        {showOverlay && (
          <LinearGradient
            colors={[
              'rgba(255, 0, 0, 0.25)', 
              'rgba(33, 150, 243, 0.25)', 
              'rgba(76, 175, 80, 0.25)', 
              'rgba(249, 240, 107, 0.25)', 
              'rgba(255, 115, 115, 0.25)', 
              'rgba(142, 68, 173, 0.25)'
            ]}
            style={styles.gradient}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
          />
        )}
        
        {/* Conteúdo centralizado */}
        <View style={[
          styles.content, 
          { 
            paddingHorizontal: contentPadding,
            maxWidth: contentMaxWidth 
          }
        ]}>
          {children}
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  background: {
    flex: 1,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between', 
  },
});