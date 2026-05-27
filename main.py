from fastapi import FastAPI,Depends,HTTPException
from fastapi.middleware.cors import CORSMiddleware
import models
from schema import Expense
from database import get_db,engine
from sqlalchemy.orm import Session


app=FastAPI()

app.add_middleware(
CORSMiddleware,
allow_origins=["http://localhost:3000"],
allow_credentials=True,
allow_methods=["*"],
allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

@app.post("/expenses")
def create_expense(expense:Expense,db:Session=Depends(get_db)):
    new_expense=models.Expense(
        title=expense.title,
        amount=expense.amount,
        category=expense.category
    )
    db.add(new_expense)
    db.commit()
    db.refresh(new_expense)
    return new_expense

@app.get("/expenses")
def get_expense(db:Session=Depends(get_db)):
    obj=db.query(models.Expense).all()
    if not obj:
        return []
    else:
        return obj
    
@app.get("/expenses/summary")
def expense_summary(db:Session=Depends(get_db)):
    summary:dict={}
    expenses=db.query(models.Expense).all()
    for expense in expenses:
        summary.setdefault(
            expense.category,0
        )
        summary[expense.category]+=expense.amount
    return summary

@app.get("/expenses/{expense_id}")
def get_expenseid(expense_id:int,db:Session=Depends(get_db)):
    obj=db.query(models.Expense).filter(models.Expense.id==expense_id).first()
    if not obj:
        raise HTTPException(status_code=404,detail="Expense not found")
    else:
        return obj
    
@app.delete("/expenses/{expense_id}")
def delete_expense(expense_id:int,db:Session=Depends(get_db)):
    obj=db.query(models.Expense).filter(models.Expense.id==expense_id).first()
    if not obj:
        raise HTTPException(status_code=404,detail="Expense not found")
    else:
       db.delete(obj)
       db.commit()

@app.put("/expenses/{expense_id}")
def update_expense(expense_id:int,expense:Expense,db:Session=Depends(get_db)):
    obj=db.query(models.Expense).filter(models.Expense.id==expense_id).first()
    if not obj:
        raise HTTPException(status_code=404,detail="Expense not found")
    obj.title=expense.title
    obj.amount=expense.amount
    obj.category=expense.category
    db.commit()
    db.refresh(obj)
    return obj


