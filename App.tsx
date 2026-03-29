import { View,Text,StyleSheet } from "react-native";

const App = () => {


  return(

    <View style={design.container}>

      <Text style={design.textType}>Game Board Preparing</Text>


    </View> 
  );
};

  const design = StyleSheet.create({


    container:{

      flex: 1,                 
    justifyContent: 'center', 
    alignItems: 'center',     
    backgroundColor: 'black',

    },

    textType:{

    color: 'white',          
    fontSize: 24,


    }
});

export default App;