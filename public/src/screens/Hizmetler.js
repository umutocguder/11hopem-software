import React, { Component } from 'react';
import { Text, View, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';

class Hizmetler extends Component {
  state = {
    JsonVeri: []
  };

  Detayver = (item) => {
    alert("Seçtiğiniz Ürün: " + item.acik);
  };

  render() {
    return (
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <ScrollView>
          {this.state.JsonVeri.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={VeriSitil.Str}
              onPress={() => this.Detayver(item)}
            >
              <Text>{item.acik} {item.fiyat} ₺</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  }
}

const VeriSitil = StyleSheet.create({
  Str: {
    backgroundColor: '#2e7d32',
    padding: 10,
    margin: 5,
    borderRadius: 8
  }
});

export default Hizmetler;
