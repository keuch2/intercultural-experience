import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from '../components/SafeArea';
import { notificationService } from '../services/api';
import { Notification } from '../types';
import { useTabNavigation } from '../contexts/NavigationContext';
import { useOptionalProgram } from '../contexts/ProgramContext';
import { NotificationDestination, refreshesProcess, resolveNotificationDestination } from '../utils/notificationTarget';

export const NOTIFICATION_ICONS: Record<Notification['type'], { icon: keyof typeof Ionicons.glyphMap; color: string }> = {
  info: { icon: 'information-circle', color: '#3B82F6' },
  success: { icon: 'checkmark-circle', color: '#10B981' },
  warning: { icon: 'warning', color: '#F59E0B' },
  error: { icon: 'alert-circle', color: '#EF4444' },
};

/** Texto del botón que lleva a la pantalla relacionada con el aviso. */
const actionLabel = (d: NotificationDestination): string | null => {
  if (!d) return null;
  if (d.kind === 'url') return 'Abrir enlace';
  if (d.name === 'Notifications') return null;
  if (d.name === 'PublicProgramDetail') return 'Ver el programa';
  return 'Ir a la sección';
};

/** Avisos > detalle: el aviso completo. Al abrirlo queda leído. */
const NotificationDetailScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const id = Number(route.params?.id);
  const { refreshUnread } = useTabNavigation();
  const program = useOptionalProgram();
  const [notification, setNotification] = useState<Notification | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setNotification(null);
    setFailed(false);
    notificationService.getNotification(id)
      .then(async n => {
        if (!alive) return;
        setNotification(n);
        if (!n.is_read) {
          try { await notificationService.markAsRead(n.id); } catch {}
          refreshUnread(true);
        }
      })
      .catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, [id, refreshUnread]);

  const destination = notification
    ? resolveNotificationDestination(program?.flow ?? 'none', notification.category, notification.data)
    : null;
  const label = actionLabel(destination);

  const go = useCallback(async () => {
    if (!destination || !notification) return;
    if (destination.kind === 'url') { Linking.openURL(destination.url).catch(() => {}); return; }
    if (program && refreshesProcess(notification.category)) { try { await program.refresh(); } catch {} }
    navigation.navigate(destination.name, destination.params);
  }, [destination, notification, program, navigation]);

  const back = () => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Notifications'));
  const cfg = notification ? (NOTIFICATION_ICONS[notification.type] || NOTIFICATION_ICONS.info) : NOTIFICATION_ICONS.info;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={back} accessibilityLabel="Volver">
          <Ionicons name="arrow-back" size={24} color="#222" />
        </TouchableOpacity>
        <Text style={styles.title}>Aviso</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Notifications')} accessibilityLabel="Ver todos los avisos">
          <Text style={styles.all}>Todos</Text>
        </TouchableOpacity>
      </View>

      {failed ? (
        <View style={styles.center}>
          <Ionicons name="notifications-off-outline" size={40} color="#aaa" />
          <Text style={styles.muted}>No pudimos cargar este aviso.</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Notifications')} style={styles.primary}>
            <Text style={styles.primaryText}>Ver todos los avisos</Text>
          </TouchableOpacity>
        </View>
      ) : !notification ? (
        <ActivityIndicator size="large" color="#E52224" style={{ marginTop: 80 }} />
      ) : (
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.card} testID="notification-detail">
            <View style={styles.row}>
              <Ionicons name={cfg.icon} size={28} color={cfg.color} />
              <Text style={styles.cardTitle}>{notification.title}</Text>
            </View>
            <Text style={styles.date}>
              {new Date(notification.created_at).toLocaleString('es-PY', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </Text>
            <Text style={styles.message} selectable>{notification.message}</Text>
            {label && (
              <TouchableOpacity onPress={go} style={styles.primary} testID="notification-detail-action">
                <Text style={styles.primaryText}>{label}</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f4f5' },
  headerBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, backgroundColor: '#fff' },
  title: { fontSize: 17, fontWeight: '700' },
  all: { color: '#E52224', fontWeight: '700', fontSize: 13 },
  scroll: { padding: 16, paddingBottom: 40 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardTitle: { flex: 1, fontSize: 17, fontWeight: '700', color: '#222' },
  date: { color: '#999', fontSize: 12, marginTop: 8 },
  message: { color: '#333', fontSize: 15, lineHeight: 22, marginTop: 14 },
  primary: { alignSelf: 'flex-start', marginTop: 18, backgroundColor: '#E52224', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 18 },
  primaryText: { color: '#fff', fontWeight: '700' },
  center: { alignItems: 'center', marginTop: 80, gap: 10, paddingHorizontal: 24 },
  muted: { color: '#666' },
});

export default NotificationDetailScreen;
