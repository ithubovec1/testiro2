const BankAccount = require('./bankAccount');

describe('BankAccount Unit Tests', () => {

  // Инициализация и Конструктор

  test('1. Создание счета с положительным балансом (Happy Path)', () => {
    const account = new BankAccount(1000);
    expect(account.balance).toBe(1000);
    expect(account.isOpen).toBe(true);
  });

  test('2. Создание счета с нулевым балансом (Boundary Value)', () => {
    // Граничное значение: 0
    const account = new BankAccount(0);
    expect(account.balance).toBe(0);
  });

  test('3. Ошибка при создании счета с отрицательным балансом', () => {
    // Класс эквивалентности: невалидные данные
    expect(() => new BankAccount(-500)).toThrow("Начальный баланс не может быть отрицательным");
  });
// Операции ввода/вывода (Deposit/Withdraw)

  test('4. Внесение средств (Deposit) увеличивает баланс', () => {
    const account = new BankAccount(100);
    account.deposit(50);
    expect(account.balance).toBe(150);
  });

  test('5. Ошибка при внесении отрицательной суммы (Equivalence Partitioning)', () => {
    const account = new BankAccount(100);
    expect(() => account.deposit(-10)).toThrow("Сумма пополнения должна быть положительным числом");
  });

  test('6. Снятие средств (Withdraw) уменьшает баланс', () => {
    const account = new BankAccount(100);
    account.withdraw(30);
    expect(account.balance).toBe(70);
  });

  test('7. Ошибка при снятии суммы больше баланса (Insufficient Funds)', () => {
    const account = new BankAccount(50);
    expect(() => account.withdraw(100)).toThrow("Недостаточно средств на счете");
  });

  // Закрытие счета и статус

  test('8. Успешное закрытие счета с нулевым балансом', () => {
    const account = new BankAccount(0);
    const result = account.close();
    expect(result).toBe(true);
    expect(account.isOpen).toBe(false);
  });
test('9. Ошибка при закрытии счета с деньгами', () => {
    const account = new BankAccount(100);
    expect(() => account.close()).toThrow("Нельзя закрыть счет с ненулевым балансом");
  });

  test('10. Ошибка при операции на закрытом счете', () => {
    const account = new BankAccount(0);
    account.close();
    expect(() => account.deposit(10)).toThrow("Операция невозможна: счет закрыт");
  });
});

describe('BankAccount Functional Tests (Scenarios)', () => {

  test('1. Сценарий: Полный жизненный цикл счета (Создание -> Пополнение -> Снятие -> Закрытие)', () => {
    // Предусловие
    const account = new BankAccount(0);

    // Клиент вносит зарплату
    account.deposit(5000);

    // Клиент снимает часть денег
    account.withdraw(2000);

    // Проверка промежуточного состояния
    expect(account.balance).toBe(3000);

    // Клиент снимает остаток
    account.withdraw(3000);

    // Клиент закрывает счет
    const isClosed = account.close();

    // Результат
    expect(isClosed).toBe(true);
    expect(account.isOpen).toBe(false);
  });

  test('2. Сценарий: Попытка закрыть счет до обнуления баланса (Business Logic Flow)', () => {
    const account = new BankAccount(1000);

    // Попытка закрыть сразу должна провалиться
    expect(() => account.close()).toThrow();

    // Снимаем только часть
    account.withdraw(500);

    // Попытка закрыть снова должна провалиться (баланс 500)
    expect(() => account.close()).toThrow();

    // Снимаем всё до копейки
    account.withdraw(500);

    // Теперь закрытие успешно
    expect(account.close()).toBe(true);
  });

});