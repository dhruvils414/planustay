import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { colorFor, initials } from '../theme'

export default function Avatar({
  name,
  color,
  size = 40,
  ring,
}: {
  name: string
  color: string
  size?: number
  ring?: boolean
}) {
  return (
    <View
      style={[
        styles.a,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: colorFor(color),
          borderWidth: ring ? 2 : 0,
          borderColor: '#fff',
        },
      ]}
    >
      <Text style={[styles.t, { fontSize: size * 0.36 }]}>{initials(name)}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  a: { alignItems: 'center', justifyContent: 'center' },
  t: { color: '#fff', fontWeight: '800' },
})
