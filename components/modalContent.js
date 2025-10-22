import { Text, View } from 'react-native';

import { timeHandler } from '../functions/timeStorage';

export const Score = ({data}) => {

  return (
    <View>
      <Text style={{ fontSize: 20, textAlign: 'left', fontFamily: 'Toxigen', color:'#52535E' }}>{'BEST RESULTS'}{'\n'}{'\n'}{data}</Text>
    </View>
  )
};

export const Success = ({time}) => {

  return (
    <View style={{alignItems: 'center'}}>
      <Text style={{fontSize:34,textAlign:'center', fontFamily:'Helmet'}}>
      Great! {'\n\n'}
      </Text>

      <Text style={{fontSize:24,textAlign:'center', fontFamily:'Helmet'}}>
      Your result is {'\n'}
      </Text>

      <Text style={{fontSize:44,textAlign:'center', fontFamily:'Helmet'}}>
      {timeHandler('get')}
      </Text>
    </View>
  )
};
