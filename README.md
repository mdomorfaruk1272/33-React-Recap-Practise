## 33-7 33-7 How to write and destructure usestate

### if any component state will be change then there we need to call or call useState() hook 
### This hook 1st param is initial/default state or initial/default data 
### This hook return an array. 1st item is the data. And 2nd item is a function that will change/update the current data on state

### We need to import useState() from react
#### ==> import {useState} from 'react';
#### ==> const [count, setCount] = useState(0);