import { View, StyleSheet,Animated,Text } from 'react-native';
import {Ionicons } from '@expo/vector-icons';
import { useEffect,useRef} from 'react';
import { useRouter } from 'expo-router';

export default function SplashScreen() {
   const animatedValue = useRef(new Animated.Value(0)).current;
   const router = useRouter();

   useEffect(() => {
      
       Animated.spring(animatedValue, {
           toValue: 1,
           friction: 6,
           useNativeDriver: true,
       }).start();

       const timer = setTimeout(() => {
           router.replace('/auth');
       },100); //800
       return () => clearTimeout(timer);
   }, []);

   const animatedStyle = {
       opacity: animatedValue,
       transform: [{ scale: animatedValue }],
   };

   return (
       <View style={styles.container}>
           <Animated.View style={[styles.content, animatedStyle]}>
               <Ionicons name="medkit" size={100} color="#fff" />
               <Text style={styles.text}>Medicene Reminder</Text>
           </Animated.View>
       </View>
   );
}

const styles = StyleSheet.create({
   container: {
       flex: 1,
       justifyContent: 'center',
       alignItems: 'center',
       backgroundColor: '#4A90E2',
   },
   content: {
       alignItems: 'center',
   },
   text: {
       fontSize: 32,
       color: '#fff',
       fontWeight: 'bold',
       marginTop: 20,
   },
});
