import React from 'react'
import { View, Text, StyleSheet, ScrollView, Pressable, Platform, StatusBar } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import MapView from '../components/MapView'
import Avatar from '../components/Avatar'
import { colors, shadow } from '../theme'
import { frankfurtCrew } from '../data'
import type { ArrivalState } from '../types'
import type { Pin, TripCard } from '../data'

const TOP = Platform.OS === 'ios' ? 52 : (StatusBar.currentHeight ?? 24) + 8

const stateColor: Record<ArrivalState, string> = {
  arrived: colors.emerald,
  'in-transit': colors.sky,
  delayed: colors.rose,
  scheduled: colors.muted,
}
const stateLabel: Record<ArrivalState, string> = {
  arrived: 'Arrived',
  'in-transit': 'In transit',
  delayed: 'Delayed',
  scheduled: 'Scheduled',
}

// Scatter crew across the map by arrival state (arrived → near centre).
const POS: Record<ArrivalState, [number, number][]> = {
  arrived: [[48, 46], [58, 52]],
  'in-transit': [[24, 30], [74, 28]],
  delayed: [[80, 60]],
  scheduled: [[16, 66]],
}

export default function LiveTripScreen({
  trip,
  onBack,
  onOpenChat,
}: {
  trip: TripCard
  onBack: () => void
  onOpenChat: () => void
}) {
  const arrived = frankfurtCrew.filter((m) => m.arrival?.state === 'arrived').length
  const pct = Math.round((arrived / frankfurtCrew.length) * 100)

  // build person pins
  const used: Record<ArrivalState, number> = { arrived: 0, 'in-transit': 0, delayed: 0, scheduled: 0 }
  const pins: Pin[] = frankfurtCrew
    .filter((m) => m.arrival)
    .map((m) => {
      const st = m.arrival!.state
      const slots = POS[st]
      const [x, y] = slots[used[st] % slots.length]
      used[st]++
      return { id: m.id, x, y, kind: 'person', label: m.name.split(' ')[0], color: stateColor[st] }
    })

  return (
    <View style={styles.root}>
      <View style={styles.mapArea}>
        <MapView pins={pins} />
        <Pressable onPress={onBack} style={[styles.backBtn, { top: TOP }]} hitSlop={10}>
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </Pressable>
        <View style={[styles.mapBadge, { top: TOP }]}>
          <View style={styles.liveDot} />
          <Text style={styles.mapBadgeText}>LIVE · {trip.city}</Text>
        </View>
      </View>

      {/* Bottom sheet */}
      <View style={styles.sheet}>
        <View style={styles.grabber} />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 28 }}>
          <Text style={styles.title}>{trip.city} · {trip.title}</Text>
          <Text style={styles.dates}>{trip.flag} {trip.dates} · {frankfurtCrew.length} travelers</Text>

          {/* Next step — Uber-style ETA card */}
          <LinearGradient colors={[colors.brand, colors.violet]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.eta}>
            <View style={styles.etaIcon}>
              <Ionicons name="car-sport" size={20} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.etaTitle}>Group meetup in 42 min</Text>
              <Text style={styles.etaSub}>Steigenberger Hof lobby · 13:00</Text>
            </View>
            <Ionicons name="navigate" size={20} color="#fff" />
          </LinearGradient>

          {/* progress */}
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Arrivals</Text>
            <Text style={styles.progressCount}>{arrived} of {frankfurtCrew.length} landed</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${pct}%` }]} />
          </View>

          {/* crew list */}
          <View style={{ marginTop: 16, gap: 8 }}>
            {frankfurtCrew.map((m) => {
              const st = m.arrival?.state ?? 'scheduled'
              return (
                <View key={m.id} style={[styles.crewRow, shadow]}>
                  <View>
                    <Avatar name={m.name} color={m.avatarColor} size={42} />
                    <View style={[styles.statusDot, { backgroundColor: stateColor[st] }]} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.crewName}>{m.name}</Text>
                    <Text style={styles.crewSub}>
                      {m.arrival ? `${m.arrival.flight} · ${m.arrival.from}` : m.role}
                    </Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <View style={[styles.pill, { backgroundColor: stateColor[st] + '22' }]}>
                      <Text style={[styles.pillText, { color: stateColor[st] }]}>{stateLabel[st]}</Text>
                    </View>
                    <Text style={styles.crewNote}>{m.arrival?.note ?? ''}</Text>
                  </View>
                </View>
              )
            })}
          </View>

          {/* actions */}
          <View style={styles.actions}>
            <Pressable style={styles.actionPrimary} onPress={onOpenChat}>
              <Ionicons name="sparkles" size={16} color="#fff" />
              <Text style={styles.actionPrimaryText}>Ask Aria</Text>
            </Pressable>
            <Pressable style={styles.actionGhost}>
              <Ionicons name="chatbubbles-outline" size={16} color={colors.brand} />
              <Text style={styles.actionGhostText}>Message team</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  mapArea: { height: '46%' },
  backBtn: { position: 'absolute', left: 16, width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.95)', alignItems: 'center', justifyContent: 'center', ...shadow },
  mapBadge: { position: 'absolute', right: 16, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.95)', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 20, ...shadow },
  mapBadgeText: { fontSize: 11, fontWeight: '800', color: colors.text },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.emerald },

  sheet: { flex: 1, marginTop: -24, backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 16, paddingTop: 8 },
  grabber: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: colors.slate200, marginBottom: 10 },
  title: { fontSize: 21, fontWeight: '900', color: colors.text },
  dates: { fontSize: 13, color: colors.muted, marginTop: 2 },

  eta: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 18, padding: 14, marginTop: 14 },
  etaIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  etaTitle: { color: '#fff', fontSize: 15.5, fontWeight: '800' },
  etaSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12.5, marginTop: 1 },

  progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 },
  progressLabel: { fontSize: 15, fontWeight: '800', color: colors.text },
  progressCount: { fontSize: 13, color: colors.sub, fontWeight: '600' },
  track: { height: 10, borderRadius: 5, backgroundColor: colors.slate100, marginTop: 8, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5, backgroundColor: colors.emerald },

  crewRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 16, padding: 10, borderWidth: 1, borderColor: colors.border },
  statusDot: { position: 'absolute', bottom: -1, right: -1, width: 13, height: 13, borderRadius: 7, borderWidth: 2, borderColor: '#fff' },
  crewName: { fontSize: 14.5, fontWeight: '800', color: colors.text },
  crewSub: { fontSize: 12, color: colors.muted, marginTop: 1 },
  pill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  pillText: { fontSize: 11, fontWeight: '800' },
  crewNote: { fontSize: 10.5, color: colors.muted, marginTop: 3 },

  actions: { flexDirection: 'row', gap: 10, marginTop: 18 },
  actionPrimary: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: colors.brand, paddingVertical: 14, borderRadius: 16 },
  actionPrimaryText: { color: '#fff', fontWeight: '800', fontSize: 14.5 },
  actionGhost: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: colors.brand50, paddingVertical: 14, borderRadius: 16 },
  actionGhostText: { color: colors.brand, fontWeight: '800', fontSize: 14.5 },
})
