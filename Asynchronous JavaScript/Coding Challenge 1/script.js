"use strict";
/*
const whereami = function (lat,lon) {
  // const request = new XMLHttpRequest();
  // request.open('GET',`https://geocode.xyz/${lat},${lon}?geoit=json`);
  // request.send();
  // request.addEventListener('load',()=>
  // {
  //     const js = JSON.parse(request.response);
  //     console.log(js);
  // })
  fetch(`https://geocode.xyz/${lat},${lon}?geoit=json`).then((res) => {
    console.log(res);
    return res.json();
}).then(data => {
    console.log(data);
}).catch((err)=>{console.log(err)});
};

const btn = document.querySelector(".btn-country");
btn.addEventListener("click", () => {
//   whereami('germany');
whereami('52.508','13.381')
});*/
// const whereAmI = function (lat, lng) {
//   fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`)
//     .then(res => {
//       if (!res.ok) throw new Error(`Problem with geocoding ${res.status}`);
//       return res.json();
//     })
//     .then(data => {
//       console.log(data);
//       console.log(`You are in ${data.city}, ${data.countryCode}`);

//       return fetch(`https://restcountries.com/v2/name/${data.country}`);
//     })
//     .then(res => {
//       if (!res.ok) throw new Error(`Country not found (${res.status})`);

//       return res.json();
//     })
//     .then(data => renderCountry(data[0]))
//     .catch(err => console.error(`${err.message} 💥`));
// };

// const btn = document.querySelector('.btn-country');
// btn.addEventListener('click',()=>
// {
//     whereAmI(52.508, 13.381);
// })

// whereAmI(19.037, 72.873);
// whereAmI(-33.933, 18.474);


const whereAmI = function(lat,lon)
{
  fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}`)
  .then((res)=> {
    if(!res) throw new Error('Big data Cloud Got Error');
    return res.json()})
  .then((data)=>{
    console.log(data);
    const countryName = data.countryName; 
    console.log(countryName)
    return fetch(`https://restcountries.com/v2/name/${countryName}`);
  })
  .then(res => {
    if(!res) throw new Error('Big data Cloud Got Error');
    return res.json()})
    .then((data)=> console.log(data))
    .catch(err => console.log(err));
}

const btn = document.querySelector('.btn-country');
btn.addEventListener('click',()=>
{
  whereAmI( 19.037, 72.873);
});

