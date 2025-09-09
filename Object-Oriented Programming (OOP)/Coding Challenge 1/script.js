'use strict';

const Car = function(make,speed)
{
    this.make = make;
    this.speed = speed;
}

Car.prototype.accelarate = function()
{
    this.speed += 10;
    console.log(this.make,this.speed);
}

Car.prototype.brake = function()
{
    this.speed -= 5;
    console.log(this.make,this.speed+' km/h');
}

const bmw = new Car('BMW',120);
const mercedes = new Car('Mercedes',95);

bmw.accelarate();
bmw.accelarate();
bmw.brake();
bmw.brake();
mercedes.accelarate();
mercedes.accelarate();
mercedes.brake();
mercedes.brake();

// console.log(bmw.__proto__=== mercedes.__proto__);
console.log(mercedes);