## 33-10 Render multiple component from an array recap

### we can use map() for create multiple component by according array item.

#### ==> function App(){
####      const nayoks = [{name: 'Jasim', age: 56}, {name: 'Deepjol', age: 61}, {name: 'BappaRaz', age: 15}, {name: 'Omor Sani', age: 35}];
  
####      return (
####        <div>
####            {
####                 nayoks.map(nk => <Nayok name={nk.name} age={nk.age}></Nayok>)
####            }
####        </div>
####      )
####    }