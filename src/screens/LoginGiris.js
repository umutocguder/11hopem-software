import * as React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import styles from '../styles';

const LoginGiris = ({ navigation }) => (
  <View style={styles.LoginAnaZemin}>
    <Text style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 30 }}>11 HOPEM SOFTWARE</Text>
    
    <TouchableOpacity style={styles.AnaGirisHucre1} onPress={() => navigation.navigate('Urunler')}>
      <Text style={styles.HucreText}>ÜRÜNLER</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.AnaGirisHucre1} onPress={() => navigation.navigate('Hizmetler')}>
      <Text style={styles.HucreText}>HİZMETLER</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.AnaGirisHucre1} onPress={() => navigation.navigate('Harita')}>
      <Text style={styles.HucreText}>HARİTA & KONUM</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.AnaGirisHucre1} onPress={() => navigation.navigate('Hakkimizda')}>
      <Text style={styles.HucreText}>HAKKIMIZDA</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.AnaGirisHucre1} onPress={() => navigation.navigate('Iletisim')}>
      <Text style={styles.HucreText}>İLETİŞİM</Text>
    </TouchableOpacity>
  </View>
);

LoginGiris.navigationOptions = {
  header: null
};

export default LoginGiris;
