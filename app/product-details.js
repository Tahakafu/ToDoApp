import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams , useRouter } from 'expo-router';
import { useEffect,useState } from 'react';

export default function ProductDetails() {
const router = useRouter()
const [product,setProduct] = useState(null)
const [error,setError] = useState(null)
const {productId} = useLocalSearchParams()
const url= `https://dummyjson.com/products/${productId}`
  function goBack() {
   router.back()
  }
async function getProduct()
{
setError(null)
try {
const respone = await fetch(url)
if(!respone.ok){
throw new Error(`Http Error ${respone.status} `)
}
const data = await respone.json()
setProduct(data)
console.log(data)
console.log(respone.status)
}
catch(erorr)
{
setError(erorr.message)
console.log(erorr.message)
}
}
useEffect(()=>{getProduct()}
,[productId]
)
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product Details</Text>

      <Text style={styles.info}>
        Product ID: {productId}
      </Text>
    {
        product? ( 
        <View>
        <Text>{product.price}</Text>
         <Text>{product.description}</Text>
          </View>
        ) 
         : error? (
            <Text>{error}</Text>
         )
         :  <Text>loading ...</Text>
    }


   <Pressable style={styles.button} onPress={()=>router.back()}>
    <Text>Go Back</Text>
    </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f1f5f9' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  info: { fontSize: 20, color: '#2563eb' },
 button: { backgroundColor: '#2563eb', padding: 15, borderRadius: 10,margin:10 },

});