
export function DeleteGoal({item,setGoals}){
 setGoals((goals)=>goals.filter(goal=>goal.id!==item.id))
}