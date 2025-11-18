import { StyleSheet, Text, View } from 'react-native';


export default function HomeScreen() {
  return (
    <View style={styles.wrapper}>
      <Text>DAY 2 IN REACT NATIVE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:{
    flex:1,
    backgroundColor:'green',
    alignItems:'center',
    justifyContent:'center'
  }
});
