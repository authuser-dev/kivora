import {AppRegistry} from 'react-native';
import {name as appName} from './app.json';
import App from './app/index';
import './global.css';

AppRegistry.registerComponent(appName, () => App);
