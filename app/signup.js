
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
export default function SignUp() {
const router = useRouter();
const [userName,setUserName] = useState('')
const [passWord,setPassWord] = useState('')
const [error,setError] = useState(null)
const [result, setResult] = useState(null);
async function  registerUser(){
setError(null);
if(!userName.trim()){console.log('UserName is required'); return;}
if(!passWord.trim()){console.log('PassWord  is required'); return;}
const url = 'https://dummyjson.com/users/add'
const user = {
username:userName,
password:passWord
}
try{
const response = await fetch(url,{
method:'POST',
headers:{
'Content-Type':'application/json',
},
body:JSON.stringify(user)
})
if(!response.ok) {
throw new Error(` HTTP status ${response.status} `)
}
const data = await response.json()
console.log(`username : ${data.username} ,  password : ${data.password}`)
setResult(data)
}
catch(error){
console.log(error.message);
setError(error.message)
}
}
  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Sign up to get started
        </Text>

        <Text style={styles.label}>Username</Text>
        <TextInput
          placeholder="Enter your username"
          style={styles.input}
          onChangeText={setUserName}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter your password"
          secureTextEntry
          style={styles.input}
          onChangeText={setPassWord}
        />

        <Pressable onPress={registerUser} style={styles.button}>
          <Text style={styles.buttonText}>Create Account</Text>
        </Pressable>
        <Pressable onPress={()=>router.back()} style={styles.button}>
          <Text style={styles.buttonText}>Go Back</Text>
        </Pressable>
        <Text style={{ margin:10,   color:'red' }}>{error}</Text>
      </View>

      {result && (
  <View>
    <Text>Registration successful!</Text>
    <Text>Username: {result.username}</Text>
    <Text>User ID: {result.id}</Text>
  </View>
)}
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
  form: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
