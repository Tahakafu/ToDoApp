
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();

  function goBack() {
   router.back()
  }

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>T</Text>
      </View>

      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.subtitle}>Welcome to your profile.</Text>

      <View style={styles.card}>
        <Text style={styles.info}>Username: {userName}</Text>
        <Text style={styles.info}>Email: {email}</Text>
      </View>

      <Pressable style={styles.button} onPress={goBack}>
        <Text style={styles.buttonText}>Go Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: 'white', fontSize: 36, fontWeight: 'bold' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#172554', marginTop: 18 },
  subtitle: { color: '#64748B', marginTop: 8 },
  card: {
    backgroundColor: 'white',
    width: '100%',
    padding: 20,
    borderRadius: 14,
    marginVertical: 25,
    gap: 15,
  },
  info: { color: '#334155', fontSize: 15 },
  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontWeight: 'bold' },
});
