let time;

export function timeHandler(command, value?) {
  if (command == 'save') {
    time = value;
  }
  if (command == 'reset') {
    time = 0;
  }

  return command == 'get' ? time : null;
}