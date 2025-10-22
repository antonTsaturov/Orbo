export const getButtonsNearby = (mode, target) => {

  const  numbersMap = {
    coordinates20: [
      {key:0, x:1, y:1},
      {key:1, x:1, y:2},
      {key:2, x:1, y:3},
      {key:3, x:1, y:4},
      {key:4, x:1, y:5},

      {key:5, x:2, y:1},
      {key:6, x:2, y:2},
      {key:7, x:2, y:3},
      {key:8, x:2, y:4},
      {key:9, x:2, y:5},

      {key:10, x:3, y:1},
      {key:11, x:3, y:2},
      {key:12, x:3, y:3},
      {key:13, x:3, y:4},
      {key:14, x:3, y:5},

      {key:15, x:4, y:1},
      {key:16, x:4, y:2},
      {key:17, x:4, y:3},
      {key:18, x:4, y:4},
      {key:19, x:4, y:5},
    ],
    coordinates16: [
      {key:0, x:1, y:1},
      {key:1, x:1, y:2},
      {key:2, x:1, y:3},
      {key:3, x:1, y:4},

      {key:4, x:2, y:1},
      {key:5, x:2, y:2},
      {key:6, x:2, y:3},
      {key:7, x:2, y:4},
      
      {key:8, x:3, y:1},
      {key:9, x:3, y:2},
      {key:10, x:3, y:3},
      {key:11, x:3, y:4},
      
      {key:12, x:4, y:1},
      {key:13, x:4, y:2},
      {key:14, x:4, y:3},
      {key:15, x:4, y:4},
    ],
    coordinates12: [
      {key:0, x:1, y:1},
      {key:1, x:1, y:2},
      {key:2, x:1, y:3},
      {key:3, x:1, y:4},

      {key:4, x:2, y:1},
      {key:5, x:2, y:2},
      {key:6, x:2, y:3},
      {key:7, x:2, y:4},
      
      {key:8, x:3, y:1},
      {key:9, x:3, y:2},
      {key:10, x:3, y:3},
      {key:11, x:3, y:4},      
    ],
    coordinates9: [
      {key:0, x:1, y:1},
      {key:1, x:1, y:2},
      {key:2, x:1, y:3},

      {key:3, x:2, y:1},
      {key:4, x:2, y:2},
      {key:5, x:2, y:3},

      {key:6, x:3, y:1},
      {key:7, x:3, y:2},
      {key:8, x:3, y:3},
    ]
  }

  let buttonsNearby = [];
  let resultX = [];
  let resultY = [];

  function getCoordinates(num, mode) {
    let x;
    let y;
    Object.values(numbersMap).map((data) =>{
      if (data.length == mode) {
        data.map((item, index) => {
          if (index == num) {
            x = item.x;
            y = item.y;
          }
        });
      }
    })
    return {x, y};
  }

  function isSquare(num) {
    const sqrt = Math.sqrt(num);
    return sqrt === Math.floor(sqrt);
  }

  function getCoordinatesNearby(num, mode) {
    //const {x, y} = mode == 16? numbersMap.coordinates16[num] : numbersMap.coordinates9[num];
    const {x, y} = getCoordinates(num, mode);
    
    function writeXY(i, array){

      if (isSquare(i) == true) {
        if (i == 1) {
          array.push(i, (i + 1));
        } else if (i == Math.sqrt(mode)) {
          array.push(i, (i - 1));
        } else {
          array.push((i - 1), i, (i + 1));
        } 
      } else {
        if (i == 1) {
          array.push(i, (i + 1));
        } else if (i == 4 || i == 5) {
          array.push(i, (i - 1));
        } else {
          array.push((i - 1), i, (i + 1));
        } 
      }
    }
    writeXY(x, resultX);
    writeXY(y, resultY);
  }

  getCoordinatesNearby(target, mode)

  function getButtonsNearby(mode) {
    let coordinates;
    Object.entries(numbersMap).map((data) => {
      if (data[0].slice(11) == mode) {
        coordinates = data[1];
      }
    })

    for (let i = 0; i < resultX.length; i++) {
      for (let ii = 0; ii < resultY.length; ii++) {
        coordinates
          // .filter((data) => data.key < mode)
          .map((data) => {
            if (data.x == resultX[i] && data.y == resultY[ii] && data.key != target) {
              buttonsNearby.push(data.key)
            }
        })
      }
    }
  }

  getButtonsNearby(mode);
  return buttonsNearby;
  //console.log(buttonsNearby)
}