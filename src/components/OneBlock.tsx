import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { colors } from "../constants/colors";

interface BlockProps {
  value: number;
  isSelected?: boolean; 
  onPress?: () => void; 
}

const OneBlock = (props: BlockProps) => {
  const blockColor = colors[props.value];

  if (props.value === 0) {
    return <View style={[design.block, { backgroundColor: 'transparent' }]} />;
  }

  return (
    <TouchableOpacity 
      activeOpacity={0.7} 
      onPress={props.onPress} 
      style={[
        design.block, 
        { backgroundColor: blockColor },
        props.isSelected ? design.selectedBlock : null 
      ]}
    > 
      <Text style={design.blockText}>
        {props.value}
      </Text>
    </TouchableOpacity>
  );
};

const design = StyleSheet.create({
  block: {
    width: 40, 
    height: 40,              
    justifyContent: 'center', 
    alignItems: 'center',     
    margin: 2,
    borderRadius: 5, 
  },
  blockText: {
    color: 'white',      
    fontSize: 20,            
    fontWeight: 'bold',
  },
  selectedBlock: {
    borderWidth: 3,
    borderColor: 'white',
  }
});

export default OneBlock;