import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import { ResumeProvider } from './src/contexts/ResumeContext';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import AnalysisScreen from './src/screens/AnalysisScreen';
import ResumesScreen from './src/screens/ResumesScreen';
import CreateResumeScreen from './src/screens/CreateResumeScreen';
import ViewResumeScreen from './src/screens/ViewResumeScreen';
import type { AuthStackParamList } from './src/types/navigation';
import { ActivityIndicator, View } from 'react-native';

const Stack = createNativeStackNavigator<AuthStackParamList>();

function Navigation() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#FF7043" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {!user ? (
          <>
          
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Analysis" component={AnalysisScreen} />
            <Stack.Screen name="Resumes" component={ResumesScreen} />
            <Stack.Screen name="CreateResume" component={CreateResumeScreen} />
            <Stack.Screen name="ViewResume" component={ViewResumeScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ResumeProvider>
        <Navigation />
      </ResumeProvider>
    </AuthProvider>
  );
}
