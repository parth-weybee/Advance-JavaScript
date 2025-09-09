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
    charge;
    constructor(make,speed,charge)
    {
        super(make,speed);

        this.charge = charge;
    }
}

const rivian = new EVCL('Rivian',100,50)

console.log(rivian);