import React, { useEffect, useRef, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import Avatar from '../components/Avatar'
import { colors, shadow } from '../theme'
import { greeting, respond, uid } from '../assistant'
import type { Message } from '../types'

const TOP = Platform.OS === 'ios' ? 56 : (StatusBar.currentHeight ?? 24) + 8

export default function PlanScreen({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>([greeting('corporate')])
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const scroller = useRef<ScrollView>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    const t = setTimeout(() => scroller.current?.scrollToEnd({ animated: true }), 60)
    return () => clearTimeout(t)
  }, [messages, typing])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const send = (q: string) => {
    const v = q.trim()
    if (!v) return
    setMessages((p) => [...p, { id: uid('u'), role: 'user', text: v, ts: Date.now() }])
    setText('')
    setTyping(true)
    const replies = respond(v, 'corporate')
    replies.forEach((r, i) => {
      const t = setTimeout(() => {
        if (i === replies.length - 1) setTyping(false)
        setMessages((p) => [...p, r])
      }, 450 + i * 650)
      timers.current.push(t)
    })
  }

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: TOP }]}>
        <Pressable onPress={onBack} hitSlop={10} style={styles.back}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <LinearGradient colors={[colors.brand, colors.violet]} style={styles.ariaAvatar}>
          <Ionicons name="sparkles" size={16} color="#fff" />
        </LinearGradient>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Aria</Text>
          <Text style={styles.subtitle}>Online · planning Frankfurt 🇩🇪</Text>
        </View>
        <Pressable hitSlop={10} style={styles.invite}>
          <Ionicons name="person-add-outline" size={18} color={colors.brand} />
        </Pressable>
      </View>

      {/* Messages */}
      <ScrollView ref={scroller} style={{ flex: 1 }} contentContainerStyle={styles.messages} showsVerticalScrollIndicator={false}>
        {messages.map((m) => (
          <Bubble key={m.id} m={m} onQuick={send} />
        ))}
        {typing && (
          <View style={styles.assistantRow}>
            <LinearGradient colors={[colors.brand, colors.violet]} style={styles.miniAvatar}>
              <Ionicons name="sparkles" size={13} color="#fff" />
            </LinearGradient>
            <View style={styles.typing}>
              <Text style={{ color: colors.muted, fontWeight: '700' }}>· · ·</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Composer */}
      <View style={styles.composer}>
        <Pressable style={styles.composerIcon}>
          <Ionicons name="add" size={22} color={colors.muted} />
        </Pressable>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Message Aria…"
          placeholderTextColor={colors.muted}
          style={styles.input}
          multiline
          onSubmitEditing={() => send(text)}
        />
        <Pressable
          style={[styles.sendBtn, !text.trim() && { opacity: 0.4 }]}
          onPress={() => send(text)}
          disabled={!text.trim()}
        >
          <LinearGradient colors={[colors.brand, colors.violet]} style={styles.sendGrad}>
            <Ionicons name="arrow-up" size={20} color="#fff" />
          </LinearGradient>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  )
}

function Bubble({ m, onQuick }: { m: Message; onQuick: (t: string) => void }) {
  if (m.role === 'user') {
    return (
      <View style={styles.userRow}>
        <View style={styles.userBubble}>
          <Text style={styles.userText}>{m.text}</Text>
        </View>
      </View>
    )
  }
  return (
    <View style={styles.assistantRow}>
      <LinearGradient colors={[colors.brand, colors.violet]} style={styles.miniAvatar}>
        <Ionicons name="sparkles" size={13} color="#fff" />
      </LinearGradient>
      <View style={{ flex: 1 }}>
        <View style={styles.assistantBubble}>
          <Text style={styles.assistantText}>{m.text.replace(/\*\*/g, '')}</Text>
        </View>
        {m.attachment?.kind === 'flights' &&
          m.attachment.items.map((f) => (
            <View key={f.id} style={[styles.card, shadow]}>
              <View style={styles.cardTop}>
                <View style={styles.airlineBadge}>
                  <Text style={styles.airlineCode}>{f.airlineCode}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{f.airline} · {f.cabin}</Text>
                  <Text style={styles.cardSub}>{f.from} → {f.to} · {f.duration} · {f.stops === 0 ? 'Nonstop' : `${f.stops} stop`}</Text>
                </View>
                <Text style={styles.price}>${f.price.toLocaleString()}</Text>
              </View>
              <View style={styles.cardBottom}>
                <Badge ok={f.policyOk} />
                <Pressable style={styles.selectBtn}><Text style={styles.selectText}>Select</Text></Pressable>
              </View>
            </View>
          ))}
        {m.attachment?.kind === 'hotels' &&
          m.attachment.items.map((h) => (
            <View key={h.id} style={[styles.card, shadow]}>
              <View style={styles.cardTop}>
                <View style={[styles.airlineBadge, { backgroundColor: colors.brand50 }]}>
                  <Ionicons name="bed" size={16} color={colors.brand} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle} numberOfLines={1}>{h.name}</Text>
                  <Text style={styles.cardSub}>★ {h.rating} · {h.distanceToOffice}</Text>
                </View>
                <Text style={styles.price}>${h.pricePerNight}<Text style={styles.priceUnit}> /night</Text></Text>
              </View>
              <View style={styles.cardBottom}>
                <Badge ok={h.policyOk} />
                <Pressable style={styles.selectBtn}><Text style={styles.selectText}>Select</Text></Pressable>
              </View>
            </View>
          ))}
        {m.attachment?.kind === 'travelers' && (
          <View style={[styles.card, shadow, { gap: 10 }]}>
            {m.attachment.items.map((t) => (
              <View key={t.id} style={styles.travelerRow}>
                <Avatar name={t.name} color={t.avatarColor} size={34} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{t.name}</Text>
                  <Text style={styles.cardSub}>{t.role}</Text>
                </View>
                <Ionicons name="checkmark-circle" size={20} color={colors.emerald} />
              </View>
            ))}
          </View>
        )}
        {m.attachment?.kind === 'quickReplies' && (
          <View style={styles.chips}>
            {m.attachment.options.map((o) => (
              <Pressable key={o} style={styles.replyChip} onPress={() => onQuick(o)}>
                <Text style={styles.replyChipText}>{o}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </View>
  )
}

function Badge({ ok }: { ok: boolean }) {
  return (
    <View style={[styles.badge, { backgroundColor: ok ? colors.emerald50 : colors.amber50 }]}>
      <Ionicons name={ok ? 'shield-checkmark' : 'warning'} size={11} color={ok ? colors.emerald700 : colors.amber700} />
      <Text style={[styles.badgeText, { color: ok ? colors.emerald700 : colors.amber700 }]}>
        {ok ? 'In policy' : 'Out of policy'}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingBottom: 10, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: colors.border },
  back: { padding: 2 },
  ariaAvatar: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 15, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 12, color: colors.muted },
  invite: { width: 36, height: 36, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },

  messages: { padding: 14, gap: 12 },
  userRow: { alignItems: 'flex-end' },
  userBubble: { maxWidth: '82%', backgroundColor: colors.brand, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18, borderBottomRightRadius: 6 },
  userText: { color: '#fff', fontSize: 14.5, lineHeight: 20 },
  assistantRow: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  miniAvatar: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  assistantBubble: { alignSelf: 'flex-start', maxWidth: '100%', backgroundColor: '#fff', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18, borderTopLeftRadius: 6, borderWidth: 1, borderColor: colors.border },
  assistantText: { color: colors.sub, fontSize: 14.5, lineHeight: 20 },
  typing: { backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 16, borderWidth: 1, borderColor: colors.border },

  card: { backgroundColor: '#fff', borderRadius: 16, padding: 12, marginTop: 8, borderWidth: 1, borderColor: colors.border },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  airlineBadge: { width: 38, height: 38, borderRadius: 10, backgroundColor: colors.slate100, alignItems: 'center', justifyContent: 'center' },
  airlineCode: { fontWeight: '800', fontSize: 12, color: colors.text },
  cardTitle: { fontSize: 14, fontWeight: '800', color: colors.text },
  cardSub: { fontSize: 12, color: colors.muted, marginTop: 1 },
  price: { fontSize: 17, fontWeight: '900', color: colors.text },
  priceUnit: { fontSize: 11, fontWeight: '600', color: colors.muted },
  cardBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  selectBtn: { backgroundColor: colors.brand, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  selectText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  travelerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  replyChip: { backgroundColor: colors.brand50, borderWidth: 1, borderColor: colors.brand100, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  replyChipText: { color: colors.brand700, fontWeight: '700', fontSize: 13 },

  composer: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: colors.border },
  composerIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, maxHeight: 110, backgroundColor: colors.slate100, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 15, color: colors.text },
  sendBtn: { borderRadius: 19 },
  sendGrad: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
})
