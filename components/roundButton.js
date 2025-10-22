import { TouchableOpacity, TouchableWithoutFeedback, Text, StyleSheet, View, Modal, Dimensions, Pressable, Animated } from 'react-native';
import { useState, useRef} from 'react';
import { LinearGradient } from 'react-native-linear-gradient';

import {Score, Success} from './modalContent';

import { timeHandler } from '../functions/timeStorage'
import {sound} from '../functions/sound'

const {height} = Dimensions.get('window');
let {width} = Dimensions.get('window');
if (width > 500) width = 500;

let margin = 5;
const result = {
  resultLog9: [],
  resultLog12: [],
  resultLog16: [],
  resultLog20: []
}
let logName;


const RoundButton = ({dataset, mode, onCustomPress, status, muteStatus}) => {

  const [scales] = useState(() =>
    dataset.btns.map(() => new Animated.Value(1))
  );

  const handlePressIn = (index) => {
    Animated.spring(scales[index], {
      toValue: 0.8,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (index) => {
    Animated.spring(scales[index], {
      toValue: 1,
      friction: 5,
      tension: 10,
      useNativeDriver: true,
    }).start();
  };

  const [successVisible, setSuccessVisible] = useState(false);
  const [score, setScore] = useState(false);

  const BUTTON_PADDING = margin;
  const BORDER_SIZE =  (Math.sqrt(((width - 7) ** 2 )/mode)) - (margin*2) - BUTTON_PADDING;
  const BUTTON_SIZE = Math.round(BORDER_SIZE - 25) ;

  const searchNearWhite = async (buttonPressed) => {
    let buttonWhite;
    let count = 0;
    await dataset.btns.map((data) => {
      for (let i = 0; i < buttonPressed.near.length; i++) {
        if (data.key == buttonPressed.near[i] &&  data.buttonColor == 'white') {
          buttonWhite = data;
          dataset.colorChanger(buttonWhite, buttonPressed)
          if (muteStatus == false) {
            sound('true');
            count++;
          }
        }
      }
    })
    if (count == 0 && muteStatus == false) await sound('false')
  }


  function writeResult(data) {
    //Get log name for current game mode
    Object.entries(result).map((data) => {
      if (data[0].slice(9) == mode) logName = data[0];
    })

    if (typeof result[logName] !== 'undefined') {
      //Sort for accending
      result[logName].sort((a,b) => {return a - b});

      //Split if amount of values > 5
      if (result[logName].length > 5) {
        result[logName].splice(-1, resultLog.length - 4)
      }
      //Chesk is the new value in previous results
      if (!result[logName].includes(data)) {
        result[logName].push(data)
      }
    } else {
      result[logName].push(data)
    }
  }

  function resultPrepare() {
    let records = '';
    Object.entries(result).map((data) => {
      if (data[0].slice(9) == mode) {
        logName = data[0];
      }
    })

    if (typeof result[logName] !== 'undefined' || result[logName].length < 1) {
      result[logName].sort((a,b) => {return a - b});

      for (let i = 0; i < result[logName].length; i++ ) {
        records += (i + 1) + '. \u0009\u0009' + result[logName][i] + ' sec.\n';
        if (i == 4) break;
      }
    }
    return records == '' ? records = 'No records...' : records;
  };

  if (status == 'solved' && successVisible == false) {
    writeResult(timeHandler('get'));
    setSuccessVisible(true);
  }

  return (
    <View>
      <Modal //Success or Score
        visible={successVisible}
        animationType="fade"
        transparent={true}
        >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSuccessVisible(false)}
          >
          <TouchableWithoutFeedback>
            <View style={styles.successContainer}>
              {score == false ? <Success /> : <Score data={resultPrepare()}/>}
              <View style={{flex:1, justifyContent:'flex-end',paddingBottom:20}}>
                <TouchableOpacity
                  onPress={()=> {
                    //onCustomPress('reset timer')
                    dataset.reset()
                    setSuccessVisible(false)
                    setScore(false)
                  }}
                >
                  <Text style={[styles.textAstro, styles.fontSize20]}>CLOSE</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </Modal>

      <View                                                 //Container
        style={[
          styles.container,
          //styles.containerBackground,
          mode == 9 && styles.containerSquare,
          mode == 16 && styles.containerSquare,
          mode == 12 && styles.containerRectangle,
          mode == 20 && styles.containerRectangle,
        ]}
        >

        {dataset.btns                                         //Game field
          .filter((data) => data.key < mode)
          .map((data) => (
          <LinearGradient
            key={data.key}
            colors={[data.borderColor, data.borderColor]} //'rgba(238, 238, 238, 0.8)'
            //start={{ x: 0.1, y: 0.2 }}
            end={{ x: 0.1, y: 0.2 }}
            locations={[0, 1]}
            style={[
              styles.externalBorder,
              {
                width: BORDER_SIZE,
                height: BORDER_SIZE,
              },
            ]}
          >
            <View
              style={{position:'absolute', borderColor:'gray', backgroundColor:'#d5d6db', borderRadius:50,  borderWidth:5, width: BUTTON_SIZE+9, height: BUTTON_SIZE+9}}
            />

            <Pressable
              key={data.key}
              activeOpacity={1}
              onPressIn={() => data.buttonColor != 'white' && handlePressIn(data.key)}
              onPressOut={() => data.buttonColor != 'white' && handlePressOut(data.key)}
              android_disableSound={true}
              onPress={() => {
                if (data.buttonColor != 'white') {
                  searchNearWhite(data)
                  dataset.isSolved(mode)

                } else {
                  null
                }
              }}
            >
              <Animated.View
                key={data.key}
                style={{
                  transform:  [{ scale: scales[data.key]}] ,
                }}
              >

                <LinearGradient
                  key={data.key}
                  colors={['#ecf0f1', data.buttonColor]}
                  style={[
                    styles.button,
                    {
                      backgroundColor: data.buttonColor,
                      width: BUTTON_SIZE, // Button diameter
                      height: BUTTON_SIZE, // Button diameter
                    },
                  ]}
                />
              </Animated.View>
            </Pressable>
          </LinearGradient>
        ))}
      </View>

      <View style={styles.setupbuttons} /* Mix, Setup and Score */>
        <TouchableOpacity
          onPress={ () => {
            if (dataset.isMixed() != true) {
              dataset.colorMixer(mode);
            }
          }}
          >
          <Text style={[styles.textAstro, styles.fontSize20]}>MIX</Text>
        </TouchableOpacity>
        <View style={{borderWidth:1, height:10, alignSelf:'center', marginTop:2, borderColor:'#52535E'}}/>
        <TouchableOpacity
          onPress={() =>onCustomPress()} //pass call to App()
          >
          <Text style={[styles.textAstro, styles.fontSize20]}>SETUP</Text>
        </TouchableOpacity>
        <View style={{borderWidth:1, height:10, alignSelf:'center', marginTop:2, borderColor:'#52535E'}}/>
        <TouchableOpacity
          onPress={async () => {
            if (dataset.isMixed() != true) {
              await setScore(true),
              await setSuccessVisible(true)
              dataset.reset()
            }
          }}
          >
            <Text style={[styles.textAstro, styles.fontSize20]}>SCORE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    //flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    borderRadius:20,
    borderWidth:1,
    alignSelf:'center',
    elevation:5,
    borderColor:'gray',
    backgroundColor:'#d5d6db',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  containerSquare: {
    height:width-9,
    width:width-9,
    padding: margin, // = BUTTON_PADDING
  },
  containerRectangle: {
    height:width+60,
    width:width-10,
    paddingLeft: width*0.08,
    paddingRight:width*0.08,
  },
  button: {
    borderRadius: 50,
    //borderWidth:3,
    //borderColor:'gray',
  },
  externalBorder: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: margin,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  setupbuttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    columnGap:15,
    padding:10,
    width:width-10
  },
  modalOverlay: {
    flex: 1,
    zIndex:10,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    //justifyContent: 'flex-end',
  },
  successContainer: {
    marginTop: height*0.3,
    height: width*0.9,
    width: width*0.8,
    backgroundColor: '#f7f2e8',
    borderRadius:40,
    alignItems: 'center',
    alignSelf: 'center',
    elevation:15,
    borderWidth:1,
    borderColor:'gray',
    paddingTop:width*0.08,
  },
  textAstro: {
    textAlign:'center',
    fontWeight:600,
    fontSize:22,
    fontFamily:'Astro',
    color:'#52535E',
    padding:1
    //borderWidth:1
  },
  fontSize20: {
    fontSize:20
  }
});

export default RoundButton;
