import SoundPlayer from "react-native-sound-player";

export const sound = async (mode) => {
  let path;
  mode == 'true' ? path = require('../assets/sound/btn_true.mp3') : path = require('../assets/sound/btn_false.mp3') ;

  try {
    let volume = 'normal';
    try {
      SoundPlayer.playAsset(path);
    } catch (err) {
      console.log(`sayWord cannot play file!!!`, err);
    }

  } catch (err) {
    console.log('sayWord error!!:', err);
    Snackbar.show({
      text: err,
      duration: Snackbar.LENGTH_SHORT,
    });
  }
}
