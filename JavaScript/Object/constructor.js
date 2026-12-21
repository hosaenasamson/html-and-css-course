function HadshCar(brand, color, year, isSold) {
  this.brand = brand;
  this.color = color;
  this.year = year;
  this.isSold = isSold;
  this.myCar = function () {
    return `My brand car is ${this.brand} and it is ${this.color} in color and manufactured in ${this.year}.`;
  };
}

const toyota = new HadshCar("Toyota", "White", 2026, false);
console.log(toyota.myCar());


const tesla = new HadshCar("Tesla", "Black", 2025, true);
console.log(tesla.myCar());


