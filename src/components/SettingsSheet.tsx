import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Linking, Modal, Platform, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { setLargeText, useLargeText } from '../state/settings';
import { radius, useTheme } from '../theme';
import { PressableScale } from './motion';
import { Text } from './Text';
import { ThemePicker } from './ThemePicker';

const LINKS = [
  { label: 'Resmi kaynak: e-Devlet, TİTCK Nöbetçi Eczane Sorgulama', url: 'https://www.turkiye.gov.tr/saglik-titck-nobetci-eczane-sorgulama' },
  { label: 'Gizlilik politikası', url: 'https://github.com/Cc2DotCom/Eczane-/blob/main/docs/gizlilik.md' },
];

export function SettingsSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const large = useLargeText();

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: t.bg }}>
        <View style={[styles.header, { paddingTop: Platform.OS === 'android' ? insets.top + 12 : 20 }]}>
          <Text style={[styles.title, { color: t.text }]}>Ayarlar</Text>
          <PressableScale onPress={onClose} hitSlop={12} accessibilityLabel="Kapat">
            <Ionicons name="close" size={24} color={t.textMuted} />
          </PressableScale>
        </View>
        <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 4, gap: 22, paddingBottom: insets.bottom + 32 }}>
          <View style={{ gap: 10 }}>
            <Text style={[styles.label, { color: t.textMuted }]}>Renk</Text>
            <ThemePicker />
          </View>

          <View style={[styles.row, { backgroundColor: t.card, borderColor: t.border }]}>
            <Ionicons name="text-outline" size={20} color={t.primary} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowTitle, { color: t.text }]}>Büyük yazı</Text>
              <Text style={[styles.rowSub, { color: t.textMuted }]}>Tüm yazıları daha okunaklı yapar</Text>
            </View>
            <Switch
              value={large}
              onValueChange={(v) => {
                Haptics.selectionAsync().catch(() => {});
                setLargeText(v);
              }}
              trackColor={{ true: t.primary, false: t.border }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Text style={[styles.foot, { color: t.textMuted }]}>
            Nöbet listeleri her gün e-Devlet'teki resmi kaynaktan, hastane bilgileri OpenStreetMap gönüllülerinden gelir.
          </Text>
          <Text style={[styles.foot, { color: t.textMuted }]}>
            Bu bağımsız bir uygulamadır. Hiçbir devlet kurumunu temsil etmez; e-Devlet, TİTCK, Sağlık Bakanlığı ya da eczacı
            odalarıyla bağlantısı yoktur. Tıbbi cihaz değildir ve tıbbi tavsiye vermez.
          </Text>
          {LINKS.map((l) => (
            <PressableScale key={l.url} onPress={() => Linking.openURL(l.url).catch(() => {})} accessibilityRole="link">
              <Text style={[styles.foot, { color: t.primary, textDecorationLine: 'underline' }]}>{l.label}</Text>
            </PressableScale>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 12 },
  title: { fontSize: 22, fontWeight: '800' },
  label: { fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.3 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: radius.md, borderWidth: 1 },
  rowTitle: { fontSize: 16, fontWeight: '600' },
  rowSub: { fontSize: 13, marginTop: 2 },
  foot: { fontSize: 12, lineHeight: 17 },
});
