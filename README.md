## 33-8 event handler state update and pass state Recap

### we can add event listener on react by using inline event. the event name defferent from html default.In React it will be camelCase. And it is a dynamic

#### ==> function MovieCounter(){
####      const [count, setCount] = useState(5);
  
####      const handleClick = () => setCount(count + 1);
####      return (
####        <div>
####          <button onClick={handleClick}>Add Movie</button>
####          <h3>Number of movies: {count}</h3>
####        </div>
####      )
####    }