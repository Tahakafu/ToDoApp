export function AddGoale({input,setInput,setGoals}){
if(input.trim()!==''){
setGoals((previousGoals)=>[...previousGoals ,{text:input.trim(),id:Math.random().toString()}])
 setInput('');
}
}