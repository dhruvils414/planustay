import React from 'react'
import { View, Text, StyleSheet, ScrollView, Pressable, Platform, StatusBar } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import MapView from '../components/MapView'
import Avatar from '../components/Avatar'
import { colors, shadow } from '../theme'
import { trips, frankfurtPins, type TripCard } from '../data'

const TOP = Platform.OS === 'ios' ? 56 : (StatusBar.currentHeight ?? 24) + 12

export default function HomeScreen({
  onPlan,
  onOpenTrip,
}: {
  onPlan: () => void
  onOpenTrip: (t: TripCard) => void
}) {
  return (
    <View style={styles.root}>
      {/* Map fills the screen */}
      <MapView pins={frankfurtPins} />

      {/* Floating top bar */}
      <View style={[styles.topbar, { top: TOP }]}>
        <View style={styles.brand}>
          <LinearGradient colors={[colors.brand, colors.violet]} style={styles.logo}>
            <Ionicons name="airplane" size={16} color="#fff" />
          </LinearGradient>
          <Text style={styles.brandText}>PlanuStay</Text>
        </View>
        <Avatar name="Aanya Mehta" color="bg-rose-500" size={38} ring />
      </View>

      {/* Bottom sheet */}
      <View style={styles.sheet}>
        <View style={styles.grabber} />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 28 }}>
          <Text style={styles.hi}>Good morning, Aanya 👋</Text>

          {/* Where to — the primary action */}
          <Pressable style={styles.whereTo} onPress={onPlan}>
            <View style={styles.searchIcon}>
              <Ionicons name="search" size={18} color={colors.brand} />
            </View>
            <Text style={styles.whereToText}>Where to?</Text>
            <View style={styles.aria}>
              <Ionicons name="sparkles" size={13} color="#fff" />
              <Text style={styles.ariaText}>Ask Aria</Text>
            </View>
          </Pressable>

          {/* Quick chips */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }} contentContainerStyle={{ gap: 8, paddingRight: 16 }}>
            {QUICK.map((q) => (
              <Pressable key={q.label} style={styles.chip} onPress={onPlan}>
                <Ionicons name={q.icon} size={14} color={colors.sub} />
                <Text style={styles.chipText}>{q.label}</Text>
              </Pressable>
            ))}
          </ScrollView>

          {/* Trips */}
          <View style={styles.tripsHead}>
            <Text style={styles.section}>Your trips</Text>
            <Text style={styles.link}>See all</Text>
          </View>

          {trips.map((t) => (
            <Pressable key={t.id} style={[styles.tripCard, shadow]} onPress={() => onOpenTrip(t)}>
              <LinearGradient colors={t.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.tripThumb}>
                <Text style={{ fontSize: 22 }}>{t.flag}</Text>
              </LinearGradient>
              <View style={{ flex: 1 }}>
                <View style={styles.tripTitleRow}>
                  <Text style={styles.tripTitle}>
                    {t.city} · {t.title}
                  </Text>
                  {t.status === 'live' && (
                    <View style={styles.liveBadge}>
                      <View style={styles.liveDot} />
                      <Text style={styles.liveText}>LIVE</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.tripDates}>{t.dates}</Text>
                <Text style={[styles.tripStatus, t.status === 'live' && { color: colors.emerald700 }]}>{t.statusLabel}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  )
}

const QUICK: { label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { label: 'Frankfurt', icon: 'business' },
  { label: 'Find a hotel', icon: 'bed' },
  { label: 'My team', icon: 'people' },
  { label: 'Expenses', icon: 'receipt' },
]

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  topbar: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(255,255,255,0.9)', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 30, ...shadow },
  logo: { width: 28, height: 28, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  brandText: { fontWeight: '800', fontSize: 15, color: colors.text },

  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '58%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 16,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -6 },
    elevation: 12,
  },
  grabber: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: colors.slate200, marginBottom: 10 },
  hi: { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: 12 },

  whereTo: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.slate100, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 14 },
  searchIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  whereToText: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.sub },
  aria: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.brand, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 12 },
  ariaText: { color: '#fff', fontWeight: '700', fontSize: 12 },

  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.slate100, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  chipText: { fontSize: 13, fontWeight: '600', color: colors.sub },

  tripsHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 10 },
  section: { fontSize: 16, fontWeight: '800', color: colors.text },
  link: { fontSize: 13, fontWeight: '700', color: colors.brand },

  tripCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 18, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  tripThumb: { width: 50, height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  tripTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tripTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  tripDates: { fontSize: 12.5, color: colors.muted, marginTop: 1 },
  tripStatus: { fontSize: 12.5, color: colors.sub, marginTop: 2, fontWeight: '600' },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.emerald50, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.emerald },
  liveText: { fontSize: 9, fontWeight: '800', color: colors.emerald700 },
})
