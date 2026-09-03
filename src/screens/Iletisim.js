import * as React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import styles from '../styles';

const Iletisim = ({ navigation }) => (
  <View style={styles.IletisimZemin}>
    <View style={{ flex: 1.1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>11 Hopem Software İletişim</Text>
      <Text style={{ fontSize: 18, marginTop: 10 }}>📞 0(507)-490-2605</Text>
      <Text style={{ fontSize: 16, marginTop: 5 }}>✉️ umutocgdr@gmail.com</Text>
    </View>
    <View style={{ flex: 0.1, alignItems: 'center' }}>
      <TouchableOpacity onPress={() => navigation.navigate('LoginGiris')}>
        <Text style={{ fontSize: 16, color: 'blue' }}>Ana Sayfaya Dön</Text>
      </TouchableOpacity>
    </View>
  </View>
);

Iletisim.navigationOptions = {
  header: null,
  title: 'İletişim'
};

export default Iletisim;
