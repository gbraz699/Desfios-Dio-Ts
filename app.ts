import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'
import { PrimiumAccount } from './class/PrimiumAccount'


const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
console.log(peopleAccount)
peopleAccount.deposit(100);
peopleAccount.withdraw(50);
peopleAccount.getBalance();
//tem que dar 50

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
console.log(companyAccount)
companyAccount.deposit(500);
companyAccount.getLoan(200);
companyAccount.withdraw(100);
companyAccount.getBalance();
// tem que dar 600

const primiumAccount: PrimiumAccount = new PrimiumAccount('DIO', 30)
console.log(primiumAccount)
primiumAccount.deposit(100);
primiumAccount.withdraw(50);
primiumAccount.getBalance();
//tem que dar 60
