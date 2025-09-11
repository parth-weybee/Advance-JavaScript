"use strict";

const CarCl = class
{
    constructor(make,speed)
    {
        this.make = make;
        this.speed = speed;
    }
}

class EVCL extends CarCl
{
    #charge;
    constructor(make,speed,charge)
    {
        super(make,speed);

        this.#charge = charge;
    }

    accelerate()
    {
        this.#chargeBattery();
        this.speed+=20;
        this.charge-=1;
        console.log('Your Speed is Increasing');
        return this;
    }

    #chargeBattery()
    {
        console.log('Your battery is Charging');
        return this;
    }
}
const rivian = new EVCL('Rivian',100,50);
console.log(rivian.charge);
rivian.accelerate();

console.log(rivian);