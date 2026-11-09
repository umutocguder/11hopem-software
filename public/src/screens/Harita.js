import * as React from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import styles from '../styles';

const Harita = ({ navigation }) => (
  <View style={styles.HaritaZemin}>
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 18 }}>📍 Konum: 38.3246814, 26.7208725</Text>
    </View>
    <View style={{ flex: 0.1, alignItems: 'center' }}>
      <TouchableOpacity onPress={() => navigation.navigate('LoginGiris')}>
        <Text style={{ fontSize: 16, color: 'blue' }}>Ana Sayfaya Dön</Text>
      </TouchableOpacity>
    </View>
  </View>
);

Harita.navigationOptions = {
  header: null,
};

export default Harita;
