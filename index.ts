//1-masala
class Car {
  private _model: string;
  private _year: number;
  private _color: string = "white";

  constructor(model: string, year: number) {
    this._model = model;
    this._year = year;
  }

  changeColor(newColor: string): void {
    this._color = newColor;
  }

  model(): string {
    return this._model;
  }

  year(): number {
    return this._year;
  }

  color(): string {
    return this._color;
  }
}

//2-masala
class Student {
  private _firstName: string;
  private _lastName: string;
  private _grade: number;

  constructor(firstName: string, lastName: string, grade: number) {
    this._firstName = firstName;
    this._lastName = lastName;
    this._grade = grade;
  }

  fullName(): string {
    return this._firstName + " " + this._lastName;
  }

  grade(): number {
    return this._grade;
  }
}

//3-masala
class BankAccount {
  private _balance: number;

  constructor(initialBalance: number) {
    this._balance = initialBalance;
  }

  deposit(amount: number): void {
    this._balance += amount;
  }

  withdraw(amount: number): void {
    if (amount <= this._balance) {
      this._balance -= amount;
    }
  }

  balance(): number {
    return this._balance;
  }
}


//4-masala
class Rectangle {
  private _width: number;
  private _height: number;

  constructor(width: number, height: number) {
    this._width = width;
    this._height = height;
  }

  area(): number {
    return this._width * this._height;
  }

  perimeter(): number {
    return 2 * (this._width + this._height);
  }
}

//5-masala
class Circle {
  private _radius: number;

  constructor(radius: number) {
    this._radius = radius;
  }

  area(): number {
    return parseFloat((Math.PI * this._radius ** 2).toFixed(2));
  }

  circumference(): number {
    return parseFloat((2 * Math.PI * this._radius).toFixed(2));
  }
}

//6-masala
class Counter {
  private static _count: number = 0;
  private _id: number;

  constructor() {
    Counter._count++;
    this._id = Counter._count;
  }

  id(): number {
    return this._id;
  }

  count(): number {
    return Counter._count;
  }
}

//7-masala
class DiscountedProduct {
  private _name: string;
  private _price: number;
  private _discountPercent: number;

  constructor(name: string, price: number, discountPercent: number) {
    this._name = name;
    this._price = price;
    this._discountPercent = discountPercent;
  }

  name(): string {
    return this._name;
  }

  originalPrice(): number {
    return this._price;
  }

  finalPrice(): number {
    const discounted = this._price * (1 - this._discountPercent / 100);
    return parseFloat(discounted.toFixed(2));
  }
}

//8-masala
class UserAccount {
  private _username: string;
  private _password: string;

  constructor(username: string, password: string) {
    this._username = username;
    this._password = password;
  }

  username(): string {
    return this._username;
  }

  checkPassword(pwd: string): boolean {
    return this._password === pwd;
  }

  changePassword(oldPwd: string, newPwd: string): boolean {
    if (this._password === oldPwd) {
      this._password = newPwd;
      return true;
    }
    return false;
  }
}

//9-masala
class Account {
  private _accountNumber: string;
  private _holderName: string;
  private _balance: number;

  constructor(accountNumber: string, holderName: string, balance: number) {
    this._accountNumber = accountNumber;
    this._holderName = holderName;
    this._balance = balance;
  }

  accountNumber(): string {
    return this._accountNumber;
  }

  holderName(): string {
    return this._holderName;
  }

  balance(): number {
    return this._balance;
  }

  deposit(amount: number): void {
    this._balance += amount;
  }

  withdraw(amount: number): void {
    if (amount <= this._balance) {
      this._balance -= amount;
    }
  }
}

//10-masala
class Cat {
  private _name: string;
  private _age: number;

  constructor(name: string, age: number) {
    this._name = name;
    this._age = age;
  }

  name(): string {
    return this._name;
  }

  age(): number {
    return this._age;
  }

  speak(): string {
    return "Meow!";
  }
}
//11-masala
class CarRental {
    private _id: number;
    private _name: string;
    private _pricePerDay: number;
    private _isAvailable: boolean;

    constructor(id: number, name: string, pricePerDay: number) {
        this._id = id;
        this._name = name;
        this._pricePerDay = pricePerDay;
        this._isAvailable = true;
    }

    id(): number {
        return this._id;
    }

    name(): string {
        return this._name;
    }

    pricePerDay(): number {
        return this._pricePerDay;
    }

    totalPrice(days: number): number {
        return this._pricePerDay * days;
    }

    isAvailable(): boolean {
        return this._isAvailable;
    }
}

//12-masala 
class Warrior {
    private _name: string;
    private _health: number;

    constructor(name: string, health: number) {
        this._name = name;
        this._health = health;
    }

    name(): string {
        return this._name;
    }

    health(): number {
        return this._health;
    }

    attack(): string {
        return "Sword Strike: 50 damage";
    }

    defend(): string {
        return "Shield Block: 30 defense";
    }
}

//13-masala
class Mage {
    private _name: string;
    private _health: number;

    constructor(name: string, health: number) {
        this._name = name;
        this._health = health;
    }

    name(): string {
        return this._name;
    }

    health(): number {
        return this._health;
    }

    attack(): string {
        return "Magic Spell: 70 damage";
    }

    defend(): string {
        return "Magic Barrier: 20 defense";
    }
}

//14-masala
class Product {
    private _name: string;
    private _price: number;
    private _category: string;

    constructor(name: string, price: number, category: string) {
        this._name = name;
        this._price = price;
        this._category = category;
    }

    name(): string {
        return this._name;
    }

    price(): number {
        return this._price;
    }

    category(): string {
        return this._category;
    }

    priceWithTax(taxPercent: number): number {
        return parseFloat((this._price * (1 + taxPercent / 100)).toFixed(2));
    }
}