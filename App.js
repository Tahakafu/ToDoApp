import { useState } from 'react';
import './global.css';
import { Text, View, TextInput, Button, StyleSheet, Pressable, ScrollView, FlatList } from 'react-native';
import {GoalasList } from './componets/GoalasList'
import {DeleteGoal } from './function/DeleteGoal'
import { AddGoale } from './function/AddGoale';
export default function App() {
 const [golas,setGoals] = useState([])
const [input,setInput] = useState('')
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Your course goal"
          value={input}
          onChangeText={setInput}
          placeholderTextColor="#9B8BB8"
          style={styles.input}
        />
        <Pressable  style={ ({pressed})=> [ styles.PressableStyle,pressed&&{opacity:0.5}]} onPress={()=>AddGoale({input,setInput,setGoals})}>
          <Text style={styles.PressableTextStyle}>Add Goal</Text>
        </Pressable>
      </View>
      <FlatList 
      data={golas}
      ListHeaderComponent={ <Text style={styles.heading}>List of Goals</Text>}
      keyExtractor={(item)=>item.id}
      renderItem={({item,index})=>{
       return <GoalasList text={item.text} onDelete={()=>DeleteGoal({item,setGoals})}/>
      }}
      
      />    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // يجعل الحاوية تملأ كامل مساحة الشاشة
    backgroundColor: '#faf4f8', // خلفية أرجوانية فاتحة ومريحة
    padding: 24, // يضيف مسافة داخلية حول محتويات الشاشة
    paddingTop: 60, // يبعد المحتوى عن أعلى الشاشة
  },

  inputContainer: {
    backgroundColor: '#FFFFFF', // يجعل منطقة الإدخال بيضاء لتمييزها عن الخلفية
    padding: 16, // يضيف مساحة داخلية حول حقل الإدخال والزر
    borderRadius: 16, // يجعل زوايا الحاوية مستديرة
    gap: 12, // يضيف مسافة بين حقل الإدخال والزر
    shadowColor: '#4C1D95', // يحدد لون الظل
    shadowOffset: { width: 0, height: 3 }, // يجعل الظل أسفل الحاوية
    shadowOpacity: 0.12, // يجعل الظل خفيفًا
    shadowRadius: 6, // يجعل حواف الظل ناعمة
  },

  input: {
    borderWidth: 1, // يضيف إطارًا حول حقل الإدخال
    borderColor: '#D8C8F5', // يجعل الإطار أرجوانيًا فاتحًا
    borderRadius: 10, // يجعل زوايا حقل الإدخال مستديرة
    padding: 14, // يضيف مساحة داخلية للنص
    fontSize: 16, // يحدد حجم النص
    color: '#32165E', // يحدد لون النص الذي يكتبه المستخدم
    backgroundColor: '#FAF8FF', // يعطي حقل الإدخال خلفية أفتح قليلًا
  },

  heading: {
    fontSize: 22, // يجعل عنوان القائمة أكبر من النص العادي
    fontWeight: 'bold', // يجعل العنوان بارزًا
    color: '#32165E', // يستخدم لونًا أرجوانيًا داكنًا
    marginTop: 28, // يضيف مسافة بين منطقة الإدخال والعنوان
    textAlign:'center'
  },
  userOutPut:{
  margin:10
  },
  PressableStyle:{
    backgroundColor: 'purple', 
    padding: 12, 
    borderRadius: 8,
    alignItems:"center"
  },
  PressableTextStyle:{
 color: 'white',
 fontWeight: 'bold' 
  },


});