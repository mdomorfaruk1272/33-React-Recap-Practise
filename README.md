## 33-6 Pass data through Props in React
### we can send data from Component Call to Component function by using custom attribute. the attribute name can't be same as HTML default attribute name.
#### Like: <Person src="kjk"> // not getting the data
#### Like: <Person name="Md. Omor Faruk"> // we will get the data

### we can received the attribute by using (props) parameter of component Function. props is a object . The attribute name receive as props key And the attribute value as props key value

#### function Person(props){
####    console.log(props);
####    return(
####        <h3>{props.name}</h3>
####        )
####    }
