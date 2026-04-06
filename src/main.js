import { AppRegistry } from 'react-native';
import App from './components/App';
import "./Chat.js";

AppRegistry.registerComponent('App', () => App);
AppRegistry.runApplication('App', {
  rootTag: document.getElementById('root')
});

