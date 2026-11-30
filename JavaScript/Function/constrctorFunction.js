
function Greeting(name) {
  this.name = name;
  this.selamta = function (){
    return `Welcome ${this.name}!`
  };
  this.askAge = () => `${this.name}, how old are you?`
}

const name1 = new Greeting('Alice');
console.log(name1);
console.log(name1.selamta());
console.log(name1.name);
console.log(name1.askAge());
