
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const router = useRouter();

  function openProfile() {
   router.push('/profile')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Application preferences</Text>

      <View style={styles.card}>
        <Text style={styles.item}>Notifications</Text>
        <Text style={styles.item}>Language</Text>
        <Text style={styles.item}>Privacy</Text>
      </View>

      <Pressable style={styles.button} onPress={openProfile}>
        <Text style={styles.buttonText}>Go to Profile</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    padding: 24,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#172554' },
  subtitle: { color: '#64748B', marginTop: 8, marginBottom: 25 },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 14,
    marginBottom: 25,
    gap: 22,
  },
  item: { fontSize: 16, color: '#334155' },
  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontWeight: 'bold' },
});
