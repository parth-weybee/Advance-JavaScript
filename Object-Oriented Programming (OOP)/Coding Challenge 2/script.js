'use strict';

const CarCl = class {
    constructor(make,speed)
    {
        this.make = make;
        this.speed = speed;
    }
    get speedUS()
    {
        return this.speed/1.6;
    }
    set speedUS(speed)
    {
        this.speed = speed*1.6;
    }
}

const ford = new CarCl('Ford',120);
ford.speedUS = 50;

console.log(ford);