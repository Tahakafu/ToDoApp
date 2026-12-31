import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  const productId = 25;

 function openProduct(){
  router.push(
    {
    pathname:'/product-details',
    params:{
      productId
    }
  }
  )
  }


  return (
    <View style={styles.container}>

  <Pressable style={styles.button} onPress={()=> router.push({ pathname:'/signup', params:{productId}})} >
        <Text style={styles.buttonText}>Sign Up</Text>
      </Pressable> 
    

      {/* <Pressable style={styles.button} onPress={openProduct} >
        <Text style={styles.buttonText}>View Product</Text>
      </Pressable> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f1f5f9' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  info: { fontSize: 18, marginBottom: 20 },
  button: { backgroundColor: '#2563eb', padding: 15, borderRadius: 10 },
  buttonText: { color: 'white', fontWeight: 'bold' },
});