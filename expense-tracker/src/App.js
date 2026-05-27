import { useState,useEffect } from "react";
import axios from "axios";
import "./App.css";

function App(){

const API="http://127.0.0.1:8000/expenses"

const [expenses,setExpenses]=useState([])
const [title,setTitle]=useState("")
const [amount,setAmount]=useState("")
const [category,setCategory]=useState("")
const [search,setSearch]=useState("")
const [editId,setEditId]=useState(null)
const [summary,setSummary]=useState({})

const fetchExpenses=async()=>{
const res=await axios.get(API)
setExpenses(res.data)
}

const fetchSummary=async()=>{
const res=await axios.get(`${API}/summary`)
setSummary(res.data)
}

useEffect(()=>{
fetchExpenses()
fetchSummary()
},[])


const addOrUpdate=async()=>{

const data={
title,
amount:Number(amount),
category
}

if(editId!==null){
await axios.put(`${API}/${editId}`,data)
setEditId(null)
}
else{
await axios.post(API,data)
}

setTitle("")
setAmount("")
setCategory("")
fetchExpenses()
fetchSummary()
}

const deleteExpense=async(id)=>{
await axios.delete(`${API}/${id}`)
fetchExpenses()
fetchSummary()
}

const editExpense=(expense)=>{
setTitle(expense.title)
setAmount(expense.amount)
setCategory(expense.category)
setEditId(expense.id)
}

const cancelEdit=()=>{
setTitle("")
setAmount("")
setCategory("")
setEditId(null)
}

const total=expenses.reduce(
(sum,item)=>sum+item.amount,0
)

return(
<div className="container"> 
<div style={{maxWidth:"800px",margin:"auto",padding:"20px"}}>

<h1 className="title">Expense Tracker</h1>

<h2 classname="total">Total: ₹{total}</h2>

<div className="card">
<h2>Category Summary</h2>

{Object.entries(summary).map(([category,total])=>(
<div className="summary-box" key={category}>
<p>{category} : ₹{total}</p>
</div>
))}
</div>


<div className="card">

<input
placeholder="Expense title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<input
placeholder="Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<input
placeholder="Category"
value={category}
onChange={(e)=>setCategory(e.target.value)}
/>

<button onClick={addOrUpdate}>
{editId!==null?"Update Expense":"Add Expense"}
</button>

{editId!==null &&
<button onClick={cancelEdit}>
Cancel
</button>
}
</div>

<div className="card">

<input
placeholder="Search"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>

{expenses
.filter((expense)=>expense.title.toLowerCase().includes(search.toLowerCase()))
.map((expense)=>(
<div classname="expense-card" key={expense.id}>

<h3 className="expense-title" >{expense.title}</h3>
<p>₹{expense.amount}</p>
<p>{expense.category}</p>
<p>{new Date(expense.created_at).toLocaleString()}</p>

<button onClick={()=>editExpense(expense)}>
Edit
</button>

<button onClick={()=>deleteExpense(expense.id)}>
Delete
</button>

</div>
))}

</div>
</div>
)
}

export default App
