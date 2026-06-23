import React, { useState } from 'react'
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { Ionicons } from '@expo/vector-icons'
import HomeScreen from './src/screens/HomeScreen'
import PlanScreen from './src/screens/PlanScreen'
import LiveTripScreen from './src/screens/LiveTripScreen'
import { colors } from './src/theme'
import type { TripCard } from './src/data'

type Route = { name: 'home' } | { name: 'plan' } | { name: 'trip'; trip: TripCard }

const BOTTOM = Platform.OS === 'ios' ? 26 : 12

export default function App() {
  const [route, setRoute] = useState<Route>({ name: 'home' })
  const [tab, setTab] = useState<'home' | 'trips'>('home')

  if (route.name === 'plan') {
    return (
      <>
        <StatusBar style="dark" />
        <PlanScreen onBack={() => setRoute({ name: 'home' })} />
      </>
    )
  }
  if (route.name === 'trip') {
    return (
      <>
        <StatusBar style="dark" />
        <LiveTripScreen
          trip={route.trip}
          onBack={() => setRoute({ name: 'home' })}
          onOpenChat={() => setRoute({ name: 'plan' })}
        />
      </>
    )
  }

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <View style={{ flex: 1 }}>
        <HomeScreen
          onPlan={() => setRoute({ name: 'plan' })}
          onOpenTrip={(t) => setRoute({ name: 'trip', trip: t })}
        />
      </View>

      <View style={[styles.tabbar, { paddingBottom: BOTTOM }]}>
        <Tab icon="map" label="Home" active={tab === 'home'} onPress={() => setTab('home')} />
        <Pressable style={styles.fab} onPress={() => setRoute({ name: 'plan' })}>
          <View style={styles.fabInner}>
            <Ionicons name="sparkles" size={24} color="#fff" />
          </View>
          <Text style={styles.fabLabel}>Plan</Text>
        </Pressable>
        <Tab icon="briefcase" label="Trips" active={tab === 'trips'} onPress={() => setTab('trips')} />
      </View>
    </View>
  )
}

function Tab({
  icon,
  label,
  active,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap
  label: string
  active: boolean
  onPress: () => void
}) {
  return (
    <Pressable style={styles.tab} onPress={onPress}>
      <Ionicons name={icon} size={22} color={active ? colors.brand : colors.muted} />
      <Text style={[styles.tabLabel, { color: active ? colors.brand : colors.muted }]}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  tabbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
  },
  tab: { alignItems: 'center', gap: 2, flex: 1 },
  tabLabel: { fontSize: 11, fontWeight: '700' },
  fab: { alignItems: 'center', gap: 2, flex: 1 },
  fabInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -28,
    borderWidth: 4,
    borderColor: '#fff',
    shadowColor: colors.brand,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  fabLabel: { fontSize: 11, fontWeight: '700', color: colors.brand },
})
