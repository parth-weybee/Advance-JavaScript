'use strict';

const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};

const imgContainer = document.querySelector('.images');

const createImage = function (imgPath) {
  return new Promise(function (resolve, reject) {
    const img = document.createElement('img');
    img.src = imgPath;

    img.addEventListener('load', function () {
      imgContainer.append(img);
      resolve(img);
    });

    img.addEventListener('error', function () {
      reject(new Error('Image not found'));
    });
  });
};

const loadNPause = async function(url) {
    try{
        let img = await createImage('img-3.jpg');
        console.log('Image 1 Loaded');
        await wait(2);
        img.style.display = 'none';
        await wait(2);
        
        img = await createImage('img-3.jpg');
        console.log('Image 2 Loaded');
        await wait(2);
        img.style.display = 'none';
    }
    catch(err){
        console.log(err.message);
    }
}
loadNPause();

const arr = ['img-3.jpg','img-3.jpg','img-3.jpg','img-3.jpg','img-3.jpg'];

const loadAll = async function name() {
    try
    {
        const imgs = arr.map(async img => await createImage(img).then((img)=>wait(2)).then((img)=>console.log('image Gone')));
        console.log(imgs);
        imgs.push(setTimeout(()=> {
            return new Promise(function(resolve,reject){
                reject(10);
            })
        },1000))
        const responses = Promise.all(imgs);
        console.log(responses);
    }catch(err)
    {
        console.log(err);
    }
}
loadAll();