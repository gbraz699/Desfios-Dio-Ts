export abstract class DioAccount {
  private readonly name: string
  private readonly accountNumber: number
  balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  getName = (): string => {
    return this.name
  }

  // Implementar os métodos de depósito (deposit) e saque (withdraw) na classe DioAccount
  // - Os valores dos saldos devem ser alterados, de acordo com o valor informado para depósito
  // - Apenas contas com o status true e saldo (balance) maior que o valor solicitado podem fazer saques

  deposit = (valorDeposito: number): void => {
    if(this.validateStatus()){
      this.balance += valorDeposito;
      console.log('Deposito realizado com sucesso!')
    }
  }

  withdraw = (valorSaque: number): void => {
    if(this.validateStatus() && this.balance > valorSaque){
      this.balance -= valorSaque;
      console.log('Saque realizado com sucesso!')
    }
  }

  getBalance = (): void => {
    console.log(this.balance)
  }

  validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}
