import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native'; 

export default function Scanner({ navigation }) { 
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity 
        style={styles.retour} 
        onPress={() => navigation.goBack()} 
      >
        <Text style={styles.retourtexte}>←</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.text}>Ecran en construction...</Text>
      </View>

//footer(pied de page)
 <View style={styles.footer}>
        <TouchableOpacity onPress={() => navigation.navigate('MesProduits')}>
          <Text style={styles.footertexte}>☰</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Scanner')}>
          <Text style={styles.footertexte}>📷</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={styles.footertexte}>🔍</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  retour: {
    position: 'absolute',
    top: 70,
    left: 20,
    padding: 10,
    backgroundColor: '#ddd',
    borderRadius: 50,
  },
  retourtexte: {
    fontSize: 24,
    color: '#333',
  },
  content: { 
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80, 
  },
  text: {
    fontSize: 18,
    color: '#555',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#34c759',
    paddingTop: 20,
    paddingBottom: 15,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  footertexte: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
});


