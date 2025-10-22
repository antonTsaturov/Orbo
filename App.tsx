import { SafeAreaView, Modal, TouchableOpacity, View, Text, StyleSheet, Dimensions, Switch, Pressable } from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { useState, useEffect } from 'react';
import { MobileAds } from 'yandex-mobile-ads';
import {InlineBannerScreen} from './components/add/screens/ads';



// Custom components
import RoundButton from './components/roundButton';
import Timer from './components/timer';

import {getButtonsNearby} from './functions/searchNearby';


let {height} = Dimensions.get('window');
let {width} = Dimensions.get('window');
if (width > 500) width = 500;
let timerCommand;

const App = () => {

  useEffect(() => {
      (async () => {
          // Configure the user privacy data policy before init sdk
          await MobileAds.initialize();
      })();
  });

  const [mode, setMode] = useState(9);
  const [modalVisible, setModalVisible] = useState(false);
  const [mixed, setMixed] = useState(false);
  const [status, setStatus] = useState('initial');

  const [mute, setMute] = useState(false);
  const toggleSwitchMute = () => {
    setMute((previousState) => !previousState);
  };

  const [isEMM, setIsEMM] = useState(false); //Extended Mix Mode
  const toggleSwitchEMM = () => {
    setIsEMM((previousState) => !previousState);
  };

  const [colors, setColors] = useState({
    color0:'yellow',
    color1:'#F72C28',
    color2:'green',
    color3:'royalblue',
    color4:'white', //#9B9EAB
    color5:'purple',
    color6:'gold',
    color7:'olive',
    color8:'pink',
    color9:'brown',
    color10:'black',
    color11:'#85CF40',
    color12:'steelblue',
    color13:'violet',
    color14:'orange',
    color15:'turquoise',
    color16:'blueviolet',
    color17:'chocolate',
    color18:'deeppink',
    color19:'darkcyan'
  });

  const [borderColors, setBorderColors] = useState({
    color0:'yellow',
    color1:'#F72C28',
    color2:'green',
    color3:'royalblue',
    color4:'white',
    color5:'purple',
    color6:'gold',
    color7:'olive',
    color8:'pink',
    color9:'brown',
    color10:'black',
    color11:'#85CF40',
    color12:'steelblue',
    color13:'violet',
    color14:'orange',
    color15:'turquoise',
    color16:'blueviolet',
    color17:'chocolate',
    color18:'deeppink',
    color19:'darkcyan'
  });


  const buttons = {
    btns: [
      {key:0, buttonColor:colors.color0, borderColor: borderColors.color0, near:[] },
      {key:1, buttonColor:colors.color1, borderColor: borderColors.color1, near:[] },
      {key:2, buttonColor:colors.color2, borderColor: borderColors.color2, near:[] },
      {key:3, buttonColor:colors.color3, borderColor: borderColors.color3, near:[] },
      {key:4, buttonColor:colors.color4, borderColor: borderColors.color4, near:[] },
      {key:5, buttonColor:colors.color5, borderColor: borderColors.color5, near:[] },
      {key:6, buttonColor:colors.color6, borderColor: borderColors.color6, near:[] },
      {key:7, buttonColor:colors.color7, borderColor: borderColors.color7, near:[] },
      {key:8, buttonColor:colors.color8, borderColor: borderColors.color8, near:[] },
      {key:9, buttonColor:colors.color9, borderColor: borderColors.color9, near:[] },
      {key:10, buttonColor:colors.color10, borderColor: borderColors.color10, near:[] },
      {key:11, buttonColor:colors.color11, borderColor: borderColors.color11, near:[] },
      {key:12, buttonColor:colors.color12, borderColor: borderColors.color12, near:[] },
      {key:13, buttonColor:colors.color13, borderColor: borderColors.color13, near:[] },
      {key:14, buttonColor:colors.color14, borderColor: borderColors.color14, near:[] },
      {key:15, buttonColor:colors.color15, borderColor: borderColors.color15, near:[] },
      {key:16, buttonColor:colors.color16, borderColor: borderColors.color16, near:[] },
      {key:17, buttonColor:colors.color17, borderColor: borderColors.color17, near:[] },
      {key:18, buttonColor:colors.color18, borderColor: borderColors.color18, near:[] },
      {key:19, buttonColor:colors.color19, borderColor: borderColors.color19, near:[] },
    ],

    isSolved: function(mode) {
      let i = 0;
      this.btns
      .filter((data) => data.key < mode)
      .map((data) => {
        if (Object.values(colors)[data.key] == data.borderColor) {
          i++;
        }
      })
      if (status != 'initial') {
        i == mode ? (setStatus('solved'), timerCommand = 'stop') : setStatus('unsolved');
      }
    },

    isMixed: () => {
      return mixed;
    },

    reset: function() {
      if (mixed == true) {
        this.globalSetter({
          color0:'yellow',
          color1:'#F72C28',
          color2:'green',
          color3:'royalblue',
          color4:'white',
          color5:'purple',
          color6:'gold',
          color7:'olive',
          color8:'pink',
          color9:'brown',
          color10:'black',
          color11:'#85CF40',
          color12:'steelblue',
          color13:'violet',
          color14:'orange',
          color15:'turquoise',
          color16:'blueviolet',
          color17:'chocolate',
          color18:'deeppink',
          color19:'darkcyan'
        })

        if (isEMM == true) {
          setBorderColors({
            color0:'yellow',
            color1:'#F72C28',
            color2:'green',
            color3:'royalblue',
            color4:'white',
            color5:'purple',
            color6:'gold',
            color7:'olive',
            color8:'pink',
            color9:'brown',
            color10:'black',
            color11:'#85CF40',
            color12:'steelblue',
            color13:'violet',
            color14:'orange',
            color15:'turquoise',
            color16:'blueviolet',
            color17:'chocolate',
            color18:'deeppink',
            color19:'darkcyan'
          })
        }

        setMixed(false);
        timerCommand = 'reset';
        setStatus('initial');
        console.log('RESETED');
      }
    },

    globalSetter: function(e){setColors(e)},

    colorChanger: function(buttonWhite, buttonPressed) {
      let btnWhite;
      let btnColor;
      Object.keys(this.btns).map((item, key) => {
        if (key == buttonPressed.key) {
          btnColor = `color`+item;
        }
        if (key == buttonWhite.key) {
          btnWhite = `color`+item;
        }
      });
      let e = (prev => ({
        ...prev,
        [btnWhite] : buttonPressed.buttonColor,
        [btnColor] : buttonWhite.buttonColor
      }))
      this.globalSetter(e)
      //console.log(btnColor)
    },

    colorMixer: async function (mode) {

      const delay = (ms) => new Promise (
        resolve => setTimeout(resolve, ms)
      );

      let colorsArray = [];

      this.btns
        .filter((data) => data.key < mode)
        .map((data) => {
          colorsArray.push(data.buttonColor)
        })
      // for (let i = colorsArray.length - 1; i > 0; i--) {
      //   const j = Math.floor(Math.random() * (i + 1));
      //   [colors[i], colors[j]] = [colors[j], colors[i]]; // ES6 swap mix method
      // }
      //
      for (let i = 0; i < 3; i++) {                 //Call 3 times
      colorsArray.sort(() => Math.random() - 0.5); //Another mix method
        for (let i = 0; i < this.btns.length; i++) {
          let color = `color` + i;
          let e = (prev => ({
            ...prev,
            [color] : colorsArray[i],
          }))
          this.globalSetter(e)
        }
        await delay(300);                         //delay betwen calls
      }

      if (isEMM == true) {
        let colorsBorderArray = colorsArray;
        colorsBorderArray.sort(() => Math.random() - 0.5);
        for (let i = 0; i < this.btns.length; i++) {
          let color = `color` + i;
          let e = (prev => ({
            ...prev,
            [color] : colorsBorderArray[i],
          }))
          setBorderColors(e)
        }
        //console.log(colorsBorderArray)
      }

      timerCommand = 'start';
      setMixed(true);
      setStatus('unsolved');
    }
  };

  useEffect(()=> {
    buttons.btns
    .filter((data) => data.key < mode)
    .map((data) => {
      data.near = getButtonsNearby(mode, data.key)
    })
  },[mode, buttons.btns]);

  useEffect(() => {
      buttons.isSolved(mode);
  }, [buttons.btns, mode, status]);

  const handleBtnPress = (command?) => { //processor of calls from RoundButton()
      setModalVisible(true)
  };

  return (
    <SafeAreaView style={{alignSelf:'center', justifyContent:'start', backgroundColor: '#', flex:1, paddingLeft:10, paddingRight:10 }}>
      <View style={{height:50}}>
        <InlineBannerScreen/>
      </View>
      <Timer
        command={timerCommand}
        />

      <RoundButton
        mode={mode}
        dataset={buttons}
        onCustomPress={handleBtnPress}
        status={status}
        muteStatus={mute}
        />
      <Modal                                    //Mode selecting (Setup button)
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
          >
          <View style={styles.modal}>

            <LinearGradient
              //colors={['#C2C4D1', '#9B9EAB']}
              colors={['#f7f2e8', '#adb0ba']}
              style={{
                top: height * 0.54,
                //backgroundColor: '#f7f2e8',
                //height: height * 0.2,
                justifyContent: 'center',
                borderTopLeftRadius: 30,
                borderTopRightRadius: 30,
                padding:15,
                paddingBottom:80
              }}
              >
              <View style={styles.modalTextContainer} >
                <TouchableOpacity
                  onPress={async () => {
                    buttons.reset()
                    setMode(9)
                    }}
                >
                  <Text style={styles.textAstro}>{'3x3'}</Text>
                  <Text style={[styles.textAstro, {fontSize:10}]}>{'LIGHT'}</Text>
                </TouchableOpacity>
                <View style={{borderColor:'#52535E', borderTopWidth:2, width:40, marginTop:15}}/>
                <TouchableOpacity
                  onPress={async () => {
                    buttons.reset()
                    setMode(16)
                    }}
                >
                  <Text style={styles.textAstro}>{'4x4'}</Text>
                  <Text style={[styles.textAstro, {fontSize:10}]}>{'HARD'}</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.modalTextContainer} >
                <TouchableOpacity
                  onPress={async () => {
                    buttons.reset()
                    setMode(12)
                    }}
                >
                  <Text style={styles.textAstro}>{'3x4'}</Text>
                  <Text style={[styles.textAstro, {fontSize:10}]}>{'MEDIUM'}</Text>
                </TouchableOpacity>
                <View style={{borderColor:'#52535E', borderTopWidth:2, width:40, marginTop:15}}/>
                <TouchableOpacity
                  onPress={async () => {
                    buttons.reset()
                    setMode(20)
                    }}
                >
                  <Text style={styles.textAstro}>{'4x5'}</Text>
                  <Text style={[styles.textAstro, {fontSize:10}]}>{'PROFI'}</Text>
                </TouchableOpacity>
              </View>

              <Pressable style={{ borderWidth:0, padding:5}}>
                <View style={{ borderWidth:0, height:40, flexDirection: 'row', justifyContent: 'center', transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }]}}>

                  <View style={{ justifyContent: 'center' }}>
                    <Text style={[styles.textAstro, {fontSize:18, verticalAlign:'center'}]}>EXTENDED MIX MODE: </Text>
                  </View>

                  <Switch
                    trackColor={{false: '#3e3e3e', true: '#3e3e3e'}}
                    thumbColor={isEMM ? '#5d965e' : '#5d965e'}
                    //ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleSwitchEMM}
                    value={isEMM}
                    />

                </View>
              </Pressable>

              <Pressable style={{ borderWidth:0, padding:5}}>
                <View style={{ borderWidth:0, height:40, flexDirection: 'row', justifyContent: 'center', transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }]}}>

                  <View style={{ justifyContent: 'center' }}>
                    <Text style={[styles.textAstro, {fontSize:18, verticalAlign:'center'}]}>MUTE: </Text>
                  </View>

                  <Switch
                    trackColor={{false: '#3e3e3e', true: '#3e3e3e'}}
                    thumbColor={isEMM ? '#5d965e' : '#5d965e'}
                    //ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleSwitchMute}
                    value={mute}
                    />

                </View>
              </Pressable>

            </LinearGradient>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  modal: {
    flex:1,
    elevation:15,
  },
  modalOverlay: {
    flex: 1,
    zIndex:1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    //justifyContent: 'flex-end',
  },
  modalTextContainer: {
    //flex:1,
    flexDirection: 'row',
    columnGap:10,
    alignSelf:'center',
    marginBottom:20,
    borderWidth:0,
  },
  textAstro: {
    textAlign:'center',
    fontWeight:600,
    fontSize:22,
    fontFamily:'Astro',
    color:'#52535E'
  },
  fontSize20: {
    fontSize:20
  }
});

export default App;
