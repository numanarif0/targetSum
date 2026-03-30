import { View, Text, StyleSheet } from "react-native";
import { colors } from "../constants/colors"; // Renkleri diğer dosyadan çektik

interface BlockProps {
  value: number;
}

const OneBlock = (props: BlockProps) => {
  const blockColor = colors[props.value];

  return (
    <View style={[design.block, { backgroundColor: blockColor }]}> 
      <Text style={design.blockText}>
        {props.value === 0 ? '' : props.value}
      </Text>
    </View>
  );
};

const design = StyleSheet.create({
  block: {
    width: 40, 
    height: 40,              
    justifyContent: 'center', 
    alignItems: 'center',     
    margin: 2,
  },
  blockText: {
    color: 'white',      
    fontSize: 20,            
    fontWeight: 'bold',
  },
});

export default OneBlock; 