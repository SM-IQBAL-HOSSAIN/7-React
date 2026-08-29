import Card from "./components/Card";





const App = () => {
  return (
    <div>
      <h1 className='headStyle'>Todo app</h1>
     <Card  titleText="Love Mother"   deseText="dese 01"/>
     <Card  titleText="Love Father"   deseText="dese 02"/>
     <Card  titleText="Love Sister"   deseText="dese 03"/>
    
  
    </div>
  );
};

export default App;