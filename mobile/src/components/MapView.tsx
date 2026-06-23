import React from 'react'
import { View, StyleSheet, Text } from 'react-native'
import Svg, { Defs, LinearGradient, Stop, Rect, Path, Line, Ellipse, Circle } from 'react-native-svg'
import { Ionicons } from '@expo/vector-icons'
import { colors } from '../theme'
import type { Pin } from '../data'

const pinIcon: Record<Pin['kind'], keyof typeof Ionicons.glyphMap> = {
  flight: 'airplane',
  hotel: 'bed',
  meeting: 'business',
  person: 'person',
}

/** Stylized, dependency-light map (abstract streets/river/parks) with overlaid
 * pins. Swap for react-native-maps later without changing the pin API. */
export default function MapView({
  pins = [],
  dark = false,
}: {
  pins?: Pin[]
  dark?: boolean
}) {
  return (
    <View style={styles.fill}>
      <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={dark ? '#1e293b' : '#eef2ff'} />
            <Stop offset="0.5" stopColor={dark ? '#0f172a' : '#f5f3ff'} />
            <Stop offset="1" stopColor={dark ? '#020617' : '#fdf2f8'} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100" height="100" fill="url(#bg)" />
        {/* parks */}
        <Ellipse cx="22" cy="26" rx="15" ry="11" fill={dark ? '#16341f' : '#bbf7d0'} opacity={0.55} />
        <Ellipse cx="82" cy="76" rx="17" ry="12" fill={dark ? '#16341f' : '#bbf7d0'} opacity={0.5} />
        {/* river */}
        <Path d="M-5 64 C20 54, 36 80, 60 66 S96 58, 110 72" stroke={dark ? '#1e40af' : '#93c5fd'} strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
        {/* streets */}
        {[16, 40, 64, 84].map((y) => (
          <Line key={`h${y}`} x1="0" y1={y} x2="100" y2={y} stroke={dark ? '#334155' : '#cbd5e1'} strokeWidth={0.7} opacity={0.7} />
        ))}
        {[18, 46, 72, 90].map((x) => (
          <Line key={`v${x}`} x1={x} y1="0" x2={x} y2="100" stroke={dark ? '#334155' : '#cbd5e1'} strokeWidth={0.7} opacity={0.7} />
        ))}
        {/* route between first pins */}
        {pins.length > 1 && (
          <Path
            d={`M ${pins.map((p) => `${p.x} ${p.y}`).join(' L ')}`}
            stroke={colors.brand}
            strokeWidth={1.1}
            strokeDasharray="3 2.5"
            fill="none"
            strokeLinecap="round"
          />
        )}
        {/* faux blocks */}
        {[[28, 20], [60, 24], [34, 56], [76, 48]].map(([cx, cy], i) => (
          <Circle key={i} cx={cx} cy={cy} r={1.2} fill={dark ? '#475569' : '#e2e8f0'} />
        ))}
      </Svg>

      {/* overlaid pins */}
      {pins.map((p) => (
        <View key={p.id} style={[styles.pinWrap, { left: `${p.x}%`, top: `${p.y}%` }]}>
          <View style={[styles.pin, { backgroundColor: p.color ?? colors.brand }]}>
            <Ionicons name={pinIcon[p.kind]} size={15} color="#fff" />
          </View>
          <View style={[styles.pinTail, { borderTopColor: p.color ?? colors.brand }]} />
          {!!p.label && (
            <View style={styles.pinLabel}>
              <Text style={styles.pinLabelText}>{p.label}</Text>
            </View>
          )}
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden' },
  pinWrap: { position: 'absolute', alignItems: 'center', transform: [{ translateX: -16 }, { translateY: -40 }] },
  pin: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  pinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -1,
  },
  pinLabel: {
    marginTop: 2,
    backgroundColor: 'rgba(15,23,42,0.9)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  pinLabelText: { color: '#fff', fontSize: 9, fontWeight: '700' },
})
