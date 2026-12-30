import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  label: string;
  theme?: 'primary';
  onPress?: () => void;
};

export default function Button({ label, theme, onPress }: Props) {
  const isPrimary = theme === 'primary';

  return (
    <Pressable
      style={[styles.button, isPrimary && styles.primary]}
      onPress={onPress}>
      <Text style={[styles.label, isPrimary && styles.primaryLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 320,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: '#ff3df9',
  },
  label: {
    color: '#fff',
    fontSize: 16,
  },
  primaryLabel: {
    color: '#25292e',
    fontWeight: 'bold',
  },
});