// Variant 1. Class "Plane": name, fuel tank volume in litres, number of passengers
class Plane {
  constructor(id, name, passengers, fuelCapacity) {
    this.id = id;
    this.name = name;
    this.passengers = passengers;
    this.fuelCapacity = fuelCapacity;
  }
}

const PLANES = [
  new Plane(1, 'Boeing 737-800', 189, 26000),
  new Plane(2, 'Airbus A320neo', 180, 23700),
  new Plane(3, 'Antonov An-148', 85, 12050),
  new Plane(4, 'Cessna Citation CJ4', 10, 3300),
  new Plane(5, 'Embraer E195', 120, 16150),
  new Plane(6, 'Bombardier CRJ900', 90, 10900),
  new Plane(7, 'Boeing 787-9 Dreamliner', 290, 126350),
];
