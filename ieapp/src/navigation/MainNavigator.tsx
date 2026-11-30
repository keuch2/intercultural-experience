import React from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ProgramsScreen from '../screens/ProgramsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ProgramDetailScreen from '../screens/ProgramDetailScreen';
import ApplicationDetailScreen from '../screens/ApplicationDetailScreen';
import ApplicationConfirmScreen from '../screens/ApplicationConfirmScreen';
import MyApplicationsScreen from '../screens/MyApplicationsScreen';
import MyAssignmentsScreen from '../screens/MyAssignmentsScreen';
import AssignmentDetailScreen from '../screens/AssignmentDetailScreen';
import FormScreen from '../screens/FormScreen';
import RewardsScreen from '../screens/RewardsScreen';
import RewardDetailScreen from '../screens/RewardDetailScreen';
import MyRedemptionsScreen from '../screens/MyRedemptionsScreen';
import PointsHistoryScreen from '../screens/PointsHistoryScreen';
import AuPairDashboardScreen from '../screens/AuPair/AuPairDashboardScreen';
import AuPairDocumentsScreen from '../screens/AuPair/AuPairDocumentsScreen';
import AuPairDocumentUploadScreen from '../screens/AuPair/AuPairDocumentUploadScreen';
import PaymentsScreen from '../screens/Payments/PaymentsScreen';
import PaymentDetailScreen from '../screens/Payments/PaymentDetailScreen';
import PaymentRegisterScreen from '../screens/Payments/PaymentRegisterScreen';
import AuPairEnglishTestScreen from '../screens/AuPair/AuPairEnglishTestScreen';
import AuPairVisaScreen from '../screens/AuPair/AuPairVisaScreen';
import AuPairMatchesScreen from '../screens/AuPair/AuPairMatchesScreen';
import AuPairMatchDetailScreen from '../screens/AuPair/AuPairMatchDetailScreen';
import AuPairSupportScreen from '../screens/AuPair/AuPairSupportScreen';
import AuPairResourcesScreen from '../screens/AuPair/AuPairResourcesScreen';
import AuPairOnboardingScreen from '../screens/AuPair/AuPairOnboardingScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import NotificationDetailScreen from '../screens/NotificationDetailScreen';
import NotificationSettingsScreen from '../screens/NotificationSettingsScreen';
import PushNotificationsManager from '../components/PushNotificationsManager';
import ProgramDashboardScreen from '../screens/Program/ProgramDashboardScreen';
import ProgramDocumentsScreen from '../screens/Program/ProgramDocumentsScreen';
import PersonalInfoScreen from '../screens/Program/PersonalInfoScreen';
import ProgramDocumentUploadScreen from '../screens/Program/ProgramDocumentUploadScreen';
import ProgramEnglishTestScreen from '../screens/Program/ProgramEnglishTestScreen';
import ProgramVisaScreen from '../screens/Program/ProgramVisaScreen';
import ProgramSupportScreen from '../screens/Program/ProgramSupportScreen';
import ProgramResourcesScreen from '../screens/Program/ProgramResourcesScreen';
import ProgramOnboardingScreen from '../screens/Program/ProgramOnboardingScreen';
import JobPoolScreen from '../screens/WorkTravel/JobPoolScreen';
import JobPlacementScreen from '../screens/WorkTravel/JobPlacementScreen';
import { useProgram } from '../contexts/ProgramContext';
import PublicProgramsScreen from '../screens/Public/PublicProgramsScreen';
import PublicProgramDetailScreen from '../screens/Public/PublicProgramDetailScreen';
import { usePublicAuth } from '../contexts/PublicAuthContext';
import { NavigationProvider, useTabNavigation } from '../contexts/NavigationContext';
import BottomTabBar from '../components/BottomTabBar';
import WhatsAppButton from '../components/WhatsAppButton';

/**
 * Stack autenticado. Cuando AppNavigator monta este componente, el user
 * ya está logueado. Pantallas Au Pair específicas se agregan en sprints
 * posteriores (Dashboard, Documents, Payments, etc.).
 */
export type MainStackParamList = {
  Home: undefined;
  Programs: undefined;
  Profile: undefined;
  ProgramDetail: { programId: number };
  ApplicationDetail: { applicationId: number };
  ApplicationConfirm: { programId: number };
  MyApplications: undefined;
  MyAssignments: undefined;
  AssignmentDetail: { assignmentId: number; assignment?: any };
  FormScreen: { formId: number; programId: number };
  Rewards: undefined;
  RewardDetail: { reward: any; pointsBalance: any };
  MyRedemptions: undefined;
  RedemptionDetail: { redemption: any };
  PointsHistory: undefined;
  // Au Pair (Sprint 2)
  AuPairDashboard: undefined;
  AuPairDocuments: { stage?: 'admission' | 'application_payment1' | 'application_payment2' | 'visa' } | undefined;
  AuPairDocumentUpload: { entry: any };
  // Payments (Sprint 3)
  Payments: undefined;
  PaymentDetail: { paymentId: number };
  PaymentRegister: { applicationId: number };
  // Au Pair Sprint 4
  AuPairEnglishTest: undefined;
  AuPairVisa: undefined;
  AuPairMatches: undefined;
  AuPairMatchDetail: { id: number };
  AuPairSupport: undefined;
  AuPairResources: undefined;
  AuPairOnboarding: { programId?: number } | undefined;
  Notifications: undefined;
  NotificationDetail: { id: number };
  NotificationSettings: { prompt?: boolean } | undefined;
  // Motor de programas
  ProgramDashboard: undefined;
  ProgramDocuments: { group?: string } | undefined;
  ProgramDocumentUpload: { entry: any };
  PersonalInfo: { application_id?: number | null } | undefined;
  ProgramEnglishTest: undefined;
  ProgramVisa: undefined;
  ProgramSupport: undefined;
  ProgramResources: undefined;
  ProgramOnboarding: { programId?: number } | undefined;
  JobPool: undefined;
  JobPlacement: undefined;
  PublicPrograms: undefined;
  PublicProgramDetail: { id: number };
};

const Stack = createNativeStackNavigator<MainStackParamList>();

const AuthenticatedScreenContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeTab, setActiveTab, refreshUnread } = useTabNavigation();
  useFocusEffect(React.useCallback(() => { refreshUnread(); }, [refreshUnread]));
  return (
    <View style={styles.container}>
      {children}
      <WhatsAppButton />
      <BottomTabBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </View>
  );
};

const withTabs = (Component: React.ComponentType<any>) => (props: any) => (
  <AuthenticatedScreenContainer>
    <Component {...props} />
  </AuthenticatedScreenContainer>
);

const HomeWithNav = withTabs(HomeScreen);
const ProgramsWithNav = withTabs(ProgramsScreen);
const ProfileWithNav = withTabs(ProfileScreen);
const ProgramDetailWithNav = withTabs(ProgramDetailScreen);
const ApplicationConfirmWithNav = withTabs(ApplicationConfirmScreen);
const ApplicationDetailWithNav = withTabs(ApplicationDetailScreen);
const MyApplicationsWithNav = withTabs(MyApplicationsScreen);
const MyAssignmentsWithNav = withTabs(MyAssignmentsScreen);
const AssignmentDetailWithNav = withTabs(AssignmentDetailScreen);
const FormScreenWithNav = withTabs(FormScreen);
const RewardsWithNav = withTabs(RewardsScreen);
const MyRedemptionsWithNav = withTabs(MyRedemptionsScreen);
const AuPairDashboardWithNav = withTabs(AuPairDashboardScreen);
const AuPairDocumentsWithNav = withTabs(AuPairDocumentsScreen);
const PaymentsWithNav = withTabs(PaymentsScreen);
const AuPairEnglishTestWithNav = withTabs(AuPairEnglishTestScreen);
const AuPairVisaWithNav = withTabs(AuPairVisaScreen);
const AuPairMatchesWithNav = withTabs(AuPairMatchesScreen);
const AuPairSupportWithNav = withTabs(AuPairSupportScreen);
const AuPairResourcesWithNav = withTabs(AuPairResourcesScreen);
const NotificationsWithNav = withTabs(NotificationsScreen);
const NotificationDetailWithNav = withTabs(NotificationDetailScreen);
const ProgramDashboardWithNav = withTabs(ProgramDashboardScreen);
const ProgramDocumentsWithNav = withTabs(ProgramDocumentsScreen);
const ProgramEnglishTestWithNav = withTabs(ProgramEnglishTestScreen);
const ProgramVisaWithNav = withTabs(ProgramVisaScreen);
const ProgramSupportWithNav = withTabs(ProgramSupportScreen);
const ProgramResourcesWithNav = withTabs(ProgramResourcesScreen);
const JobPoolWithNav = withTabs(JobPoolScreen);
const JobPlacementWithNav = withTabs(JobPlacementScreen);
const PublicProgramsWithNav = withTabs(PublicProgramsScreen);
const PublicProgramDetailWithNav = withTabs(PublicProgramDetailScreen);

// Sin BottomTabBar (vista detalle "modal-like")
const NoTabsContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <View style={styles.container}>
    {children}
    <WhatsAppButton />
  </View>
);

const RewardDetailNoTabs = (props: any) => (
  <NoTabsContainer><RewardDetailScreen {...props} /></NoTabsContainer>
);
const PointsHistoryNoTabs = (props: any) => (
  <NoTabsContainer><PointsHistoryScreen {...props} /></NoTabsContainer>
);

const MainNavigator: React.FC = () => {
  // Si el visitante llegó desde "Postular Au Pair" y completó login/register,
  // arrancamos en AuPairOnboarding (se le crea la Application). Sino, dashboard.
  const { authRequest } = usePublicAuth();
  const { ready } = useProgram();
  // Ruta inicial: onboarding pedido desde el catálogo público (Au Pair o motor) o el
  // home del flujo resuelto (Au Pair → AuPairDashboard; motor / sin postulación → ProgramDashboard).
  const onboardingRequested = authRequest?.programId && (authRequest?.redirectTo === 'AuPairOnboarding' || authRequest?.redirectTo === 'ProgramOnboarding');
  // Tras el login siempre se entra al Home general; 'Mi proceso' (tab) abre el dashboard del flujo.
  const initial = onboardingRequested ? authRequest!.redirectTo! : 'Home';

  // Solo la primera resolución bloquea el montaje. Si el stack se desmontara en cada recarga
  // (cambio de postulación, pull-to-refresh) se perdería la navegación y volvería a Inicio.
  if (!ready && !onboardingRequested) {
    return <View style={styles.container} />;
  }

  return (
  <NavigationProvider>
    <PushNotificationsManager />
    <Stack.Navigator key={initial} initialRouteName={initial as any} screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PublicPrograms" component={PublicProgramsWithNav} />
      <Stack.Screen name="PublicProgramDetail" component={PublicProgramDetailWithNav} />
      {/* Motor de programas (Work & Travel y programas configurables) */}
      <Stack.Screen name="ProgramDashboard" component={ProgramDashboardWithNav} />
      <Stack.Screen name="ProgramDocuments" component={ProgramDocumentsWithNav} />
      <Stack.Screen name="ProgramDocumentUpload" component={ProgramDocumentUploadScreen} />
      <Stack.Screen name="PersonalInfo" component={PersonalInfoScreen} />
      <Stack.Screen name="ProgramEnglishTest" component={ProgramEnglishTestWithNav} />
      <Stack.Screen name="ProgramVisa" component={ProgramVisaWithNav} />
      <Stack.Screen name="ProgramSupport" component={ProgramSupportWithNav} />
      <Stack.Screen name="ProgramResources" component={ProgramResourcesWithNav} />
      <Stack.Screen name="JobPool" component={JobPoolWithNav} />
      <Stack.Screen name="JobPlacement" component={JobPlacementWithNav} />
      <Stack.Screen
        name="ProgramOnboarding"
        component={ProgramOnboardingScreen}
        initialParams={authRequest?.programId ? { programId: authRequest.programId } : undefined}
      />
      {/* Au Pair (flujo específico, intacto) */}
      <Stack.Screen name="AuPairDashboard" component={AuPairDashboardWithNav} />
      <Stack.Screen name="AuPairDocuments" component={AuPairDocumentsWithNav} />
      <Stack.Screen name="AuPairDocumentUpload" component={AuPairDocumentUploadScreen} />
      <Stack.Screen name="Payments" component={PaymentsWithNav} />
      <Stack.Screen name="PaymentDetail" component={PaymentDetailScreen} />
      <Stack.Screen name="PaymentRegister" component={PaymentRegisterScreen} />
      <Stack.Screen name="AuPairEnglishTest" component={AuPairEnglishTestWithNav} />
      <Stack.Screen name="AuPairVisa" component={AuPairVisaWithNav} />
      <Stack.Screen name="AuPairMatches" component={AuPairMatchesWithNav} />
      <Stack.Screen name="AuPairMatchDetail" component={AuPairMatchDetailScreen} />
      <Stack.Screen name="AuPairSupport" component={AuPairSupportWithNav} />
      <Stack.Screen name="AuPairResources" component={AuPairResourcesWithNav} />
      <Stack.Screen name="Home" component={HomeWithNav} />
      <Stack.Screen name="Programs" component={ProgramsWithNav} />
      <Stack.Screen name="ProgramDetail" component={ProgramDetailWithNav} />
      <Stack.Screen name="ApplicationConfirm" component={ApplicationConfirmWithNav} />
      <Stack.Screen name="ApplicationDetail" component={ApplicationDetailWithNav} />
      <Stack.Screen name="MyApplications" component={MyApplicationsWithNav} />
      <Stack.Screen name="MyAssignments" component={MyAssignmentsWithNav} />
      <Stack.Screen name="AssignmentDetail" component={AssignmentDetailWithNav} />
      <Stack.Screen name="FormScreen" component={FormScreenWithNav} />
      <Stack.Screen name="Rewards" component={RewardsWithNav} />
      <Stack.Screen name="RewardDetail" component={RewardDetailNoTabs} />
      <Stack.Screen name="MyRedemptions" component={MyRedemptionsWithNav} />
      <Stack.Screen name="PointsHistory" component={PointsHistoryNoTabs} />
      <Stack.Screen name="Profile" component={ProfileWithNav} />
      <Stack.Screen
        name="AuPairOnboarding"
        component={AuPairOnboardingScreen}
        initialParams={authRequest?.programId ? { programId: authRequest.programId } : undefined}
      />
      <Stack.Screen name="Notifications" component={NotificationsWithNav} />
      <Stack.Screen name="NotificationDetail" component={NotificationDetailWithNav} />
      <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} />
    </Stack.Navigator>
  </NavigationProvider>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, position: 'relative' },
});

export default MainNavigator;
