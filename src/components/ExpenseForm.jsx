import React, {useState} from 'react'
import Input from './Input'
import Select from './Select'



export default function ExpenseForm({ setExpenses, expense, setExpense, editingRowId, setEditingRowId}) {


const [errors, setErrors] = useState({})

const validationConfig = {
  title: [
  {required: true, message: 'Please enter the title'},
  {minlength: 2, message: 'Title should be at least 2 character long'},
  ],
  category: [
    {required: true, message: 'Please enter the category'},
  ],
  amount: [
    {required: true, 
     message: 'Please enter the amount',
    },
    {
       pattern: /^(0|[1-9]\d*)(\.\d+)?$/,
       message: 'Please Enter a valid number'
    }
  ],
}




const validate = (formData) => {

const errorsData = {}
 

Object.entries(formData).forEach(([key, value]) => {
validationConfig[key].some((rule) => {

    if(rule.required && !value) {
    errorsData[key]= rule.message
    return true
    }
    if(rule.minlength && value.length < rule.minlength) {
      errorsData[key] = rule.message
      return true
    }
    if(rule.pattern && !rule.pattern.test(value)) {
      errorsData[key] = rule.message
       return true
    }
  })
})
setErrors(errorsData)
return errorsData
}

const handleSubmit = (e) => {
    e.preventDefault()

const validateResult = validate(expense)

if (Object.keys(validateResult).length) return

if(editingRowId) {
  setExpenses((prevState) => 
    prevState.map((previousExpense) => {
      if(previousExpense.id === editingRowId) {
         return {...expense, id: editingRowId}
      }
      return previousExpense
    })
  )
  setEditingRowId('')
  setExpense(
    {
      title: '',
      category: '',
      amount: '',
    }
  )
  return
}

  setExpenses((prevState) => 
  [...prevState, {...expense, id: crypto.randomUUID()}]
  )
  setExpense(
    {
      title: '',
      category: '',
      amount: '',
    }
  )
  }
  const handleOnChange = (e) => {
    const {name, value} = e.target
   
   setExpense((prevState) => ({
    ...prevState,
    [name]: value,
    
   }))
   setErrors({})
  }

  return (
    <>
    <form className="expense-form" onSubmit={handleSubmit}>
    <Input 
    label="Title" 
    id='title' 
    name='title'
    value={expense.title} 
    error={errors.title}
    onChange={handleOnChange}
    />
    <Select 
    label='Select Category'
    id='category' 
    name="category"
    value= {expense.category}
    onChange={handleOnChange}
    defaultOption='select category'
    options = {['Grocery', 'Clothes', 'Bills', 'Education', 'Medicine']}
    error={errors.category}
    />
    <Input 
    label="Amount" 
    id='amount' 
    name='amount'
    value={expense.amount} 
    error={errors.amount}
    onChange={handleOnChange}
   />
      <button className="add-btn">{editingRowId? 'Save': 'Add'}</button>
    </form>
 </>
  )
}