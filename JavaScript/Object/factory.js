function newCar(brand, color, year, isSold) {
  return {
    brand: brand,
    color: color,
    year: year,
    isSold: isSold,
    myCar() {
      return `My brand car is ${this.brand} and it is ${this.color} in color and manufactured in ${this.year}.`;
    },
  };
}

const toyota = newCar("Toyota", "White", 2026, false);
// console.log(toyota);
console.log(toyota.myCar());
const tesla = newCar("Tesla", "Black", 2025, true);
// console.log(tesla);
console.log(tesla.myCar());
const ferrari = newCar("Ferrari", "Red", 2025, false);
// console.log(ferrari);
console.log(ferrari.myCar());
