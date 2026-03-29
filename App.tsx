import { View,Text,StyleSheet } from "react-native";


const OneBlock = () =>{

  return (

    <View style={design.block}> 
    
    <Text style={design.blockText}>  7</Text>
    
    
    </View>


  )



}

const App = () => {


  return(

    <View style={design.container}>

      <Text style={design.textType}>Game Board Preparing</Text>

      <OneBlock></OneBlock>
      <OneBlock></OneBlock>
      <OneBlock></OneBlock>


    </View> 
  );
};

  const design = StyleSheet.create({


    container:{

    flex: 1,                 
    justifyContent: 'center', 
    alignItems: 'center',     
    backgroundColor: 'black',
    flexDirection:'row',

    },

    textType:{

    color: 'white',          
    fontSize: 24,


    },

    block:{

    width: 50,                
    height: 50,              
    backgroundColor: 'blue',  
    justifyContent: 'center', 
    alignItems: 'center',     
    margin: 5,
    },

    blockText:{

    color: 'white',      
    fontSize: 24,            
    fontWeight: 'bold',

    }


});

export default App;