// let a = 5;



// a = 20;
// a = 50;
// a = 100;
// a = 30000;

// console.log(a);

// const b = 10;
// console.log(b);

// let sum = a + b;
// console.log(sum);

// let a = 100;
// const b = 10;

// let sum = a * b;
// // console.log(sum);

// let name = 'Nurali';
// console.log(name);

// let booleTrue = true;
// let booleFalse = false;
// console.log(booleTrue,booleFalse)

// let nulls = null;
// console.log(nulls);

// let unden = undefined;
// console.log(unden)


// let a = 'Nurali';

// console.log(a === 'Nurali');


// let names = 'Nurali';

// prompt('Кто ты')
// alert(`Привет ` + prompt(`Вы точно Nurali`));

// let names = prompt('Как тебя зовут?');
// alert('Привет: ' + names);


// let num1 = prompt('Введите первое число');
// let num2 = prompt('Введите второе число');

// num1 = Number(num1)
// num2 = Number(num2)

// console.log(num1,num2)


// let result = num1 * num2;

// alert('Сумма чисел: ' + result);


// let num = 10;
// console.log(num);

// num = String(num);
// console.log(num);

// num = Number(num);
// console.log(num);


// let num = 50;
// console.log(num);
// num = String(num);
// console.log(num);

// let str = '100';
// console.log(str);
// str = Number(str)
// console.log(str);


// UROK 2

// Интерполяция
// let names = 'Nik';
// let age = 22;
// console.log(`Imya ${names} age ${age}`);

// length
// let str = 'frontend developer';
// console.log(str);
// let strL = str.length;
// console.log(strL)

// let names = 'Yarik';
// console.log(names);
// let name = names.length;
// console.log(names,name)


// toUpperCase
// let str = 'alex'
// console.log(str);
// let strUp = str.toUpperCase();
// console.log(strUp)
// let strLo = str.toLowerCase();
// console.log(strLo)

// let str = 'frontend'
// console.log(str);
// let strUp = str.toUpperCase();
// console.log(strUp)
// let strLo = str.toLowerCase();
// console.log(strLo)


// slice
// let str = 'Hello world';
// console.log(str);
// let strSl = str.slice(0, 6);
// console.log(strSl);

// let name = 'Yarik';
// console.log(name);
// let names = name.slice(4);
// console.log(names);

// includes
// let str = 'Javascript frontend developer';
// let strIn = str.includes('Java');
// console.log(strIn);

// let names = 'Yarik Zhancik Nurali Muhammed';
// let res = names.includes('M');
// console.log(res);

// Operators
// if else, else if
// let numb1 = Number(prompt('numb1'));
// let numb2 = Number(prompt('numb2'));
// if(numb1 > numb2) {
//     alert('Yes');
// }    else {
//     alert('No');
// }

// let age = 18;
// if(age >= 18) {
//     alert('Yes');
// } else {
//     alert('No!!!');
// }

// calculator
// let numb1 = Number(prompt('numb1'));
// let operation = prompt('(+,-,*,/)');
// let numb2 = Number(prompt('numb2'));
// let result;


// switch(operation) {
//     case '+':
//         result = numb1 + numb2;
//         break;
//     case '-':
//         result = numb1 - numb2;
//         break;
//     case '*':
//         result = numb1 * numb2;
//         break;
//     case '/':
//         result = numb1 / numb2;
//         break;
// }

// alert(result);



// UROK 3
// for, while

// let numb = 5;
// console.log(numb);

// for(let i = 1; i <= numb; i++) {
//     console.log(i);
// }

// let i = 1;
// while(i <= numb) {
//     console.log(i);
//     i++
// }


// Array

// const numbers = [4,6,8,12,16,20];
// console.log(numbers)
// console.log(numbers.length);
// console.log(numbers[3], numbers[5]);

// numbers.push(1000);
// numbers.unshift(200);
// numbers.pop();
// numbers.shift();
// numbers.pop()
// console.log(numbers);

// numbers.splice(2, 2);
// console.log(numbers);


// let numbers = [5,12,7,15,11];
// console.log(numbers);
// // console.log(numbers[2],numbers[4]);
// numbers.push(8);
// numbers.unshift(22);
// numbers.shift();
// numbers.splice(1,2)
// console.log(numbers);


// for(let num of numbers) {
//     console.log(num);
// }


// numbers.forEach((item, index) => {
//     // console.log(index, item);
//     item += 1;
//     console.log(item);
// })

// let goods = ['laptop', 'tablet', 'ps5', 'xbox'];
// goods.push('pc')
// console.log(goods);

// let search = prompt('Enter product');

// goods.forEach(item => {
//     let res = item.includes(search);
//     if(res) {
//         console.log(item);
//     }
// })




// let search = prompt('Enter name');

// users.forEach(item => {
//     let result = item.name.toUpperCase().includes(search.toUpperCase());
//     if(search === '') {
//         console.log('Empty');
//         return;
//     }
//     if(item.name.toUpperCase() !== search.toUpperCase()) {
//         console.log('Takogo polzovotelya netu')
//         return;
//     };
//     if(result) {
//         console.log(item);
//     };

// })


// UROK 4 

// function
// getResult(5, 5);
// function getResult(a,b) {
//     let res = a + b;
//     console.log(res);
// };

// getResult(4, 5);




// const resultFun = function(a, b, c) {
//     let res = (a + b) / c;
//     console.log(res);
// }

// resultFun(5, 5, 5)


// strelochnya function =>
// const calculator = (a, b) => {
//     let res = a * b
//     console.log(res);

// ;}
// calculator(3, 3);

// function chat(name, msg) {
//     console.log(name + ':' + msg)
// }

// chat('Yarik', ' Hello Nurali');
// chat('Nurali', ' Hi ');
// chat('Yarik', ' Are you go to IT?')
// chat('Nurali', ' Yes go')

// return

// function getRes(a, b) {
//     return a + b;
// };

// console.log(getRes(50, 50));

// let numb = ;

// function getRes() {
//     if(numb % 2 === 0) {
//         console.log(' number event ' + numb / 2);
//     } else {
//         console.log('No event');
//     }
// }

// getRes()

// function calculator() {
//     let numb1 = Number(prompt('Enter numb1'));
//     let operation = prompt('Enter operation (+, -, *, /, %)');
//     let numb2 = Number(prompt('Enter numb2'));

//     let result;

//     if(operation === '+') {
//         result = numb1 + numb2;
//     } else if(operation === '-') {
//         result = numb1 - numb2;
//     } else if(operation === '*') {
//         result = numb1 * numb2;
//     } else if (operation === '/') {
//         result = numb1 / numb2;
//     } else if (operation === '%') {
//         result = numb1 % numb2;
//     }

//     alert(result);
// }

// calculator();


// function converted() {
//     let dollar = 540.0999;
//     let tenge = 
//     let dollars = prompt('Enter $')

//     let resT = dollars * tenge
//     let res = dollars * dollar;
//     let restoLocal = res.toLocaleString('kz', {
//         style: 'currency',
//         currency: 'KZT',
//         maximumFractionDigits: 0
//     });
    
//     alert(restoLocal);
// }

// converted();


// UROK 5
// OBJECT


// let user = {
//     name: 'Yarik',
//     lastname: 'Dovgolopov',
//     age: 30,
//     hobby: {
//         sport: 'Football',
//         play: 'Videogames',
//         food: 'Beshbarmak',
//     },
//     sey: function seyHello() {
//         console.log('Hello. Im Yarik')
//     }
// };

// for(let key in user) {
//     if(typeof user[key] === 'object') {
//         for(let subKey in user[key]) {
//             console.log(user[key][subKey])
//         }
//     } else {
//         console.log(user[MediaKeySystemAccess])
//     }
// }


// let person = {
//     name: 'Nurali',
//     age: 14,
//     city: 'Almaty',
// }
// person.lastname = 'Nurlanuly'
// person.height = 170
// delete person.age
// delete person.city
// console.log(person);


// let company = {
//     name: 'Samsung',
//     city: 'UK',
//     personal: {
//         director: 'Yarik',
//         assistent: 'Nurali',
//         cleaning: 'Gleb',
//         parking: 'Zhancik',
//     }
// };

// console.log(company.persona)













// rendercard


// const box = document.querySelector('.box');

// let product = [];
// console.log(product)

// for(let i = 1; i <= 100; i++) {
//     product.push({
//         img: 'img/ps5.jpg',
//         title: 'Product' +i,
//         desc: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam.',
//         price: (Math.round(Math.random() * 1000)) * 100,
//         btn: 'Add to cart'
//     });
// }


// product.forEach((prod, index) => {
//     const newCard = document.createElement('div');
//     newCard.className = 'card';

//     const img = document.createElement('img');
//     img.className = 'imgcard';
//     img.src = `${prod.img}`;

//     const ptitle = document.createElement('p');
//     ptitle.className = 'title';
//     ptitle.textContent = `${prod.title}`q

//     const pdesc = document.createElement('p');
//     pdesc.className = 'desc'
//     pdesc.textContent = `${prod.desc}`


//     newCard.appendChild(img);
//     newCard.appendChild(ptitle);
//     newCard.appendChild(pdesc);
//     box.appendChild(newCard);
// })



// UROK 6
// DOM
// getElementbyId, queryselector
// innerHTML, textContent
// style
// containerQuClass.style.back
// createElement, appendChild, remove 

// const containers = document.getElementById('containers');
// console.log(containers);

const containerClass = document.querySelector('.container');
// console.log(containerClass)

// const containerQuId = document.querySelector('#containers');
// console.log(containerQuId)


// containerClass.innerHTML = `<h1>Yarik<h1>`;

// const h1 = document.querySelector('h1');
// console.log(h1);
// h1.textContent = 'Nurali'

// style
// containerClass.style.backgroundColor = '#fff'

// document.querySelector('.title').style.backgroundColor = 'gray'
// const title = document.querySelector('.title');
// title.style.color = '#fff';
// title.style.fontSize = '33px';
// title.style.fontFamily = 'Verdana, sans-serif'
// title.style.padding = '4px 20px';
// title.style.borderRadius = '50px';

// const ul = document.createElement('ul');
// ul.className = 'list';






// const li = document.createElement('li');
// li.className = 'litext';

// const li2 = document.createElement('li2')
// li2.className = 'litext';


// const span = document.createElement('span')
// span.className = 'spanText';
// span.textContent = 'JavaScript';

// const span2 = document.createElement('span')
// span2.className = 'spanTex';
// span2.textContent = 'Css';





// const btn = document.createElement('button')
// btn.className = 'btnDel';
// btn.textContent = 'X';

// const btn2 = document.createElement('button');
// btn2.className = 'btnDel';
// // btn2.textContent = 'X';
// const img = document.createElement('img')
// img.className = 'imgDel';
// img.src = 'img/ps5.jpg'







// li.appendChild(span);
// li.appendChild(btn);
// li2.appendChild(span2);
// li2.appendChild(btn2);
// btn2.appendChild(img)
// ul.appendChild(li);
// ul.appendChild(li2);
// containerClass.appendChild(ul);





// // remove()
// btn.remove();
// li.remove();
// ul.remove();




// card 



// function rendercard() {
//     const card = document.createElement('div');
//     card.className = 'card';
//     card.innerHTML = `
//     <img src="img/ps5.jpg" alt="img" class="imgcard">
//      <h2 class="title">PS5</h2>
//          <p class="desc">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sapiente, quo.</p>
//          <span class="price">599 999T</span>
//          <button class="btn">Add to cart</button>

//     `;


// //     containerClass.appendChild(card);
// // }

// // rendercard();

// UROK 7

// const btn = document.querySelector('.btnCount');
// let count = 0;

// function countsplus() {
//     count--;
//     console.log(count);
// }


// btn.addEventListener('click', (event) => {
//     console.log(event);
// })


// document.addEventListener('mousemove', (e) => {
//     console.log(e.pageX);
// });


// document.addEventListener('keydown', (e) => {
//     console.log(e.key);
// })


// document.addEventListener('mousemove', (e) => {

// })


 


// const muha = document.querySelector('.imgMuha');


// document.addEventListener('mousemove', (e) => {
//     muha.style.top = e.pageY + 'px';
//     muha.style.left = e.pageX + 'px';
//     document.body.style.cursor = 'none';
    
// });


// const inputTask = document.querySelector('.inputTask');
// const btnAddtask = document.querySelector('.btnAddtask');
// const listed = document.querySelector('.listed');


// btnAddtask.addEventListener('click', () => {
//     const inputValue = inputTask.value.trim();
    

//     if(inputTask.value === '') return;

    
//     const li = document.createElement('li');
//     li.className = 'liTask';


//     const span = document.createElement('span');
//     span.className = 'spanText';
//     span.textContent = inputValue;

//     const btn = document.createElement('button');
//     btn.className = 'btnDelete';
//     btn.textContent = 'X';
//     btn.addEventListener('click', () => {
//         li.remove();
//     })




    
//     li.appendChild(span);
//     li.appendChild(btn);
//     listed.appendChild(li);
    

//     inputTask.value = '';
// })



// UROK 8
// setTimeout, setInterval
// requestAnimationFrame
// Ochistka taimerov
// Rabota s (Date)


// setTimeout(() => {
//     console.log('2 seconds');
// }, 5000)

// const timoutId = setTimeout(() => {
//     alert('Data: name, age');
// }, 3000);

// clearTimeout(timoutId);


let count = 0;
// setInterval(() => {
//     count++
//     if(count >= 5) {
//         return;
//     }
//     console.log(count);
// }, 1000)


// const timers = setInterval(() => {
//     count++
//     if(count === 5) {
//         clearInterval(timers);
//     }
//     console.log(count);    
// }, 1000);


// Date
// const now = new Date();
// console.log(now);

// console.log('Year: ', now.getFullYear());
// console.log('Month: ', now.getMonth()+1);
// console.log('Day: ', now.getDate());
// console.log('Hours: ', now.getHours());
// console.log('Monutes: ', now.getMinutes());
// console.log('Second: ', now.getSeconds());



// const player2 = document.querySelector('.box2');
// const player3 = document.querySelector('.box3');



// let player2Pos = 0;
// let player3Pos = 0;


// const move = setInterval(() => {
//     player2Pos += 7;
//     player3Pos += 7;

//     player2.style.left = `${player2Pos}px`
//     player3.style.left = `${player3Pos}px`

    // if(player2Pos >= 1400) {
    //     clearInterval(move);
    // }
//      if(player3Pos >= 1400) {
//         clearInterval(move);
//         alert('Win')
//     }





// }, 60)




// UROK 9

const login = document.querySelector('.login');
const btnSub = document.querySelector('.btn');
const checkbox = document.querySelector('.checkBox');
const email = document.querySelector('.email');
const password = document.querySelector('.inputPass');
const dataForm = document.querySelector('.dataForm')




btnSub.addEventListener('click' , (e) => {
    e.preventDefault();

    if(password.value.length >= 8 && checkbox.checked === true) {
        const data = {
            login: login.value,
            password: password.value,
            email: email.value,
            check: checkbox.checked
        }

    console.log(data);

    setTimeout(() => {
        alert('Данные отправлены!');
    }, 1500);
    
    dataForm.reset();

    } else {
        alert('Error...');
    }
    // console.log(login.value);
    // console.log(checkbox.checked)
})

