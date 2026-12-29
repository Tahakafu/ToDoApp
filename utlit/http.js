import axios from "axios";
export function storeData(userData){
axios.post(
    'https://react-native-backend-1aa59-default-rtdb.firebaseio.com/userdata.json',
    userData
)
}