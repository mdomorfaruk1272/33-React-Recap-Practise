## 33-11 load data from API using useEffect recap-

### useEffect() hook is used to load data or anything form outside of application / from serverside. we need to import this hook from react

### The 1st param is the call back function. In this function we can load data or do anything.
### The 2nd param is empty array []. the means the useEffect will call one time not more time.

#### ==> useEffect(()=>{
####    fetch('https://jsonplaceholder.typicode.com/users')
####    .then(res => res.json())
####    .then(data => {
####      setNayoks(data)
####    });
####  }, []);

### We need to add a unique key props in looped component

#### ==> {
####        nayoks.map(nayok => <Nayok key={nayok.id}></Nayok>)
####     }