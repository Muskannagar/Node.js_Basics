import { EventEmitter } from 'node:events';

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();
myEmitter.on('Waterfull', () => {
  console.log('turn off the motor!');
  setTimeout(()=>{
      console.log('please turn off the motor! Its a gentle reminder');
  },3000)
});
myEmitter.emit('Waterfull');