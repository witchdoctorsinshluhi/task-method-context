import { EventEmitter } from './EventEmitter';

export const obj = {
  count: 0,
  subscribe() {
    EventEmitter.on('click', handleClick);
  },
  unsubscribe() {
    EventEmitter.off('click', handleClick);
  },
};

function handleClick() {
  obj.count += 1;
}

export const obj1 = {
  first(...args) {
    return this.second(...args.reverse());
  },
  second() {
    // Метод подменяется в тестах.
  },
};
