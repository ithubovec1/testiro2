class BankAccount {
  constructor(initialBalance = 0) {
    if (initialBalance < 0) {
      throw new Error("Начальный баланс не может быть отрицательным");
    }
    this._balance = initialBalance;
    this._isOpen = true;
  }

  get balance() {
    return this._balance;
  }

  get isOpen() {
    return this._isOpen;
  }

  deposit(amount) {
    if (!this._isOpen) {
      throw new Error("Операция невозможна: счет закрыт");
    }
    if (typeof amount !== 'number' || amount <= 0) {
      throw new Error("Сумма пополнения должна быть положительным числом");
    }
    this._balance += amount;
    return this._balance;
  }

  withdraw(amount) {
    if (!this._isOpen) {
      throw new Error("Операция невозможна: счет закрыт");
    }
    if (typeof amount !== 'number' || amount <= 0) {
      throw new Error("Сумма снятия должна быть положительным числом");
    }
    if (amount > this._balance) {
      throw new Error("Недостаточно средств на счете");
    }
    this._balance -= amount;
    return this._balance;
  }

  close() {
    if (!this._isOpen) {
      throw new Error("Счет уже закрыт");
    }
    if (this._balance !== 0) {
      throw new Error("Нельзя закрыть счет с ненулевым балансом. Сначала обнулите баланс.");
    }
    this._isOpen = false;
    return true;
  }
}

module.exports = BankAccount;