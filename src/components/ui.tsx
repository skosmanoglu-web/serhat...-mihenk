import React, { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { palette, space } from '../theme';

export function Screen({ children }: PropsWithChildren) { return <View style={s.screen}>{children}</View>; }
export function Card({ children }: PropsWithChildren) { return <View style={s.card}>{children}</View>; }
export function Title({ children }: PropsWithChildren) { return <Text style={s.title}>{children}</Text>; }
export function Body({ children, muted = false }: PropsWithChildren<{ muted?: boolean }>) { return <Text style={[s.body, muted && s.muted]}>{children}</Text>; }
export function Button({ title, onPress, secondary = false }: { title: string; onPress(): void; secondary?: boolean }) { return <Pressable accessibilityRole="button" onPress={onPress} style={[s.button, secondary && s.secondary]}><Text style={[s.buttonText, secondary && s.secondaryText]}>{title}</Text></Pressable>; }
export function Input(props: TextInputProps) { return <TextInput placeholderTextColor={palette.muted} {...props} style={[s.input, props.style]} />; }

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.paper, padding: space.lg, gap: space.md },
  card: { backgroundColor: palette.card, borderColor: palette.line, borderWidth: 1, borderRadius: 18, padding: space.md, gap: space.sm },
  title: { color: palette.ink, fontSize: 28, fontWeight: '800', letterSpacing: -.5 },
  body: { color: palette.ink, fontSize: 16, lineHeight: 23 }, muted: { color: palette.muted },
  button: { minHeight: 48, borderRadius: 14, paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.copper },
  secondary: { backgroundColor: 'transparent', borderWidth: 1, borderColor: palette.line },
  buttonText: { color: palette.white, fontWeight: '700', fontSize: 16 }, secondaryText: { color: palette.ink },
  input: { minHeight: 50, borderWidth: 1, borderColor: palette.line, borderRadius: 14, padding: 14, color: palette.ink, backgroundColor: palette.white, fontSize: 16 }
});

