import { SafeAreaView, Modal, TouchableOpacity, View, Text, StyleSheet, Dimensions } from 'react-native';


import useTimer from '../hooks/useTimer';

const Timer = ({command}) => {

  const [time, setTime] = useTimer('');

  if (command == 'reset') {
    setTime(command)
  }
  if (command == 'start' || command == 'stop') {
    setTime(command)
  }


  return (
    <View style={{flexDirection:'row', justifyContent:'center', borderWidth:0}}>
      <View >
        <Text style={[styles.timer, {borderWidth:0, width:80,textAlign:'right',}]}>
          {time}
        </Text>
      </View>
      <View >
        <Text style={[styles.timer, {borderWidth:0, width:80}]}>
          {' sec.'}
        </Text>
      </View>
    </View>
  )
}

export default Timer;

const styles = StyleSheet.create({
  timer: {
    fontFamily:'Toxigen',
    fontSize:20,
    height:35,
    marginTop:0,
    color:'#52535E',
  }
});
