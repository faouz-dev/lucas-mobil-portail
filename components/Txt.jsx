import { StyleSheet, useWindowDimensions } from "react-native";
import { Text } from "react-native";

export const Txt = ({children , style}) => {

    let fontSize = style?.fontSize || s.txt.fontSize;
    let height = useWindowDimensions().height
    
    return (
        <Text style={[style, {fontSize: fontSize * 0.0012277 * height}]}>{children}</Text>
    )
  };

const s = StyleSheet.create({
    txt: {
        fontSize: 20,
    }
})

