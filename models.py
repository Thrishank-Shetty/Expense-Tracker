from database import Base
from sqlalchemy import String,INTEGER,FLOAT,DateTime,Column
from datetime import datetime

class Expense(Base):
    __tablename__= "Expense"
    id=Column(INTEGER,primary_key=True,index=True)
    title=Column(String)
    amount=Column(FLOAT)
    category=Column(String)
    created_at=Column(DateTime,default=datetime.now)