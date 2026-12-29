import { StyleSheet } from "react-native"
import { View , Text , Pressable } from "react-native"

export  function GoalasList({text,onDelete}){
return(
<View  style={styles.goalItem}>
<Text>{text}</Text>
<Pressable onPress={onDelete} title='Remove' style={styles.deleteButton}>
<Text style={styles.deleteButtonText}>Remove</Text>
</Pressable>
</View>
)
}
const styles = StyleSheet.create({
  goalItem: {
  marginTop: 20,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: 'white',
  padding: 12,
  borderRadius: 10,
},
deleteButton: {
  backgroundColor: 'red',
  paddingVertical: 8,
  paddingHorizontal: 14,
  borderRadius: 8,
},

deleteButtonText: {
  color: 'white',
  fontWeight: 'bold',
},
})