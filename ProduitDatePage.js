import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';

function ProduitDatePage({ route, navigation }) {
  const { produit } = route.params; //ça c pour récup les détails du produit depuis les paramètres
  const [dateper, setdateper] = useState(produit.dateDePeremption ? new Date(produit.dateDePeremption) : new Date()); //gère la date de péremption
  const [calendrier, setcalendrier] = useState(false); // gère l'affichage du datepicker

const formatDate = (date) => {
    const day = date.getDate().toString().padStart(2, '0'); //fonction trouvée sur reddit pour gérer le format de la date
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const saveproduits = async () => {

    

    //on créer un nouvel objet produit avec la nouvelle date de péremption
    const produitmaj = { ...produit, dateDePeremption: dateper.toISOString() }; //on copie toutes les propriétés d'objet dans produitmaj en ajoutant dateper (la date de péremption) on enregistre la date en format ISO = format texte standardisé pour enregistrer une date

    //récupérer les produits existants depuis AsyncStorage
    try {
      const savedProduits = await AsyncStorage.getItem('mesProduits');
      let produits = [];
      if (savedProduits !== null) {
        produits = JSON.parse(savedProduits);
      }

      //ajoute le produit mis à jour à la liste
      await AsyncStorage.setItem('mesProduits', JSON.stringify([...produits, produitmaj]));
      //pour naviguer vers la page mesproduits avec le nouveau produit ajouté
      navigation.navigate('MesProduits');
    } catch (error) {
      console.error('Erreur!!! = ', error);
    }
  };

  //fonction pour afficher le sélecteur de date
  const calendrierr = () => {
    setcalendrier(true); //afficher le datepicker
  };

  //fonction pour gérer la sélection de la date
  const changerdate = (event, selectedDate) => {
    const datedemtn = selectedDate || dateper;
    setcalendrier(false); //ferme le datepicker après avoir sélectionné la date
    setdateper(datedemtn); //met à jour la date de péremption
  };

  return (
    <SafeAreaView style={styles.container}>

      <TouchableOpacity 
        style={styles.retour} 
        onPress={() => navigation.goBack()} //flèche retour
      >
        <Text style={styles.retourtexte}>←</Text>
      </TouchableOpacity>

      <Text style={styles.titre}>{produit.nom}</Text>
      <Text style={styles.categories}>Catégorie : {produit.categorie}</Text>
      <Text style={styles.emoji}>{produit.emoji}</Text>

<Text style={styles.entredate}> Date de péremption du produit : </Text>
 <TouchableOpacity onPress={calendrierr} style={styles.boutondate}>
        {/* Affiche la date formatée */}
        
        <Text style={styles.boutondatetexte}>
          {formatDate(dateper)}
        </Text>
      </TouchableOpacity>
         
  

      {calendrier && (
        <DateTimePicker
          value={dateper}
          mode="date"
          display="default"
          onChange={changerdate}
        />
      )}

      <TouchableOpacity style={styles.boutonok} onPress={saveproduits }>
        <Text style={styles.boutonoktexte}>Enregistrer le produit</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  entredate : {
    backgroundColor : '#aae3a3',
    borderRadius: 50,
    fontWeight : 'bold',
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
  titre: {
    fontSize: 30,
    fontWeight: '600',
  },
  categories: {
    fontSize: 20,
    color: '#555',
  },
  emoji: {
    fontSize: 50,
    marginTop: 10,
  },
  boutondate: {
    backgroundColor: '#d3d3d3',  
    borderRadius: 12,
    paddingVertical: 10, 
    paddingHorizontal: 15, 
    marginTop: 20,
    alignSelf: 'center', 
  },
  boutondatetexte: {
    fontSize: 16,
    color: '#333',  
  },
  boutonok: {
    backgroundColor: '#34c759',
    padding: 15,
    borderRadius: 12,
    marginTop: 30,
  },
  boutonoktexte: {
    color: '#fff',
    fontSize: 18,
  },
});


export default ProduitDatePage;





