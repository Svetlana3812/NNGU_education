let myFavoriteFilm = {
    name: 'Зеленая миля',
    date:' 10 декабря 1999 года',
    nameAuthor:'Стивен Кинг',
    country:' США',
}
myFavoriteFilm.revenue="$ 286 801 374";
myFavoriteFilm.printName = function() {
    console.log(this.name);
};
delete myFavoriteFilm.date;
myFavoriteFilm.printName();
console.log(myFavoriteFilm)

// ● Реализовать функцию которая будет принимать числовой диапазон в
// качестве параметров [min, max] и будет возвращать случайное целое
// число из данного диапазона.
let getRandomNumber = function(min, max) {
    return Math.floor(Math.random()*(max-min+1))+min
}
console.log(getRandomNumber(10,1000));

// ● Реализовать функцию которая будет определять, в каком регистре
// записан n элемент переданной строки, если в верхнем то вернуть true, в
// противном случае вернуть false.
let getRegister = function(n, str) {
    if (n<0 || n>=str.length) return false;
    return str[n]===str[n].toUpperCase();
}
console.log(getRegister(3, "heLLo my Name is Sveta"))

// ● Реализовать функцию которая заменяет в строке str, все вхождения
// подстроки find, на подстроку replace.
let replaceStr = function (str, find, replace) {
    let strNew='';
    let i=0;
    while (i<str.length) {
        if (str.slice(i, i+find.length)===find) {
            strNew+=replace;
            i+=find.length;
        } else {
            strNew+=str[i];
            i++
        }
        }
       return strNew; 
}
console.log(replaceStr('id Widget with id', 'id', '0'))