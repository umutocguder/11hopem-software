import * as React from 'react';
import { Text, View, Button, ScrollView, TouchableOpacity, Image } from 'react-native';
import styles from '../styles';

const Hakkimizda = ({ navigation }) => (
  <View style={styles.HakkimizdaZemin}>
    <ScrollView style={{ flex: 1 }}>
      <Text style={styles.HakkimizdaBaslik}>HAKKIMIZDA</Text>
      <Text style={{ padding: 5, fontSize: 20 }}>
        11 Hope Software; teknoloji odaklı çözümler ve yenilikçi kurumsal yazılımlar geliştiren bir mühendislik şirketidir.
      </Text>
    </ScrollView>
    <View>
      <Text style={{ fontSize: 15, padding: -5, textAlign: 'center' }}>
        Created by 11Hopem
      </Text>
      <Text style={{ fontSize: 15, textAlign: 'center' }}>
        Design by Ferhat KÜÇÜKŞAKALAK
      </Text>
    </View>
    <View style={{ flex: 0.1, alignItems: 'center' }}>
      <TouchableOpacity onPress={() => navigation.navigate('LoginGiris')}>
        <Text style={{ fontSize: 16, color: 'blue' }}>Ana Sayfaya Dön</Text>
      </TouchableOpacity>
    </View>
  </View>
);

Hakkimizda.navigationOptions = {
  header: null
};

export default Hakkimizda;
