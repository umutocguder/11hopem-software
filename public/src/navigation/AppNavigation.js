import { createStackNavigator } from 'react-navigation';
import LoginGiris from '../screens/LoginGiris';
import Hakkimizda from '../screens/Hakkimizda';
import Harita from '../screens/Harita';
import Iletisim from '../screens/Iletisim';
import Urunler from '../screens/Urunler';
import Hizmetler from '../screens/Hizmetler';

export default createStackNavigator(
  {
    LoginGiris,
    Hakkimizda,
    Harita,
    Iletisim,
    Urunler,
    Hizmetler,
  },
  {
    initialRouteName: 'LoginGiris',
  }
);
