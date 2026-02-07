import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StyleSheet, ScrollView, RefreshControl } from 'react-native';

const ResultatsProduits = ({ route, navigation }) => {
  const { produit } = route.params;

  const [actualisation, setactualisation] = useState(false);

  const actualiser = () => {
    setactualisation(true);

    setTimeout(() => {
      setactualisation(false);
    }, 1000); //simule un petit délai de chargement
  };

  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options); //pour que la date soit en jj/mmmm/aaaa
  };

const estPerime = (dateStr) => {
  const datePeremption = new Date(dateStr);
  const aujourdHui = new Date();

  // On met les deux dates à minuit pour ignorer l'heure
  datePeremption.setHours(0, 0, 0, 0);
  aujourdHui.setHours(0, 0, 0, 0);

  return datePeremption < aujourdHui;
};
  const produitexpire = estPerime(produit.dateDePeremption);  //variable produit expiré ( < à la date d'aujourd'hui)
  const productState = produitexpire ? 'Périmé' : 'Consommable'; 

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.retour} onPress={() => navigation.goBack()}> //bouton de retour
        <Text style={styles.retourtexte}>←</Text>
      </TouchableOpacity>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={actualisation} onRefresh={actualiser} />
        }
      >
        <Text style={styles.nomproduit}>{produit.nom}</Text>
        <Text style={styles.emoji}>{produit.emoji}</Text>

        {/*date de péremption et état du produit!!!!!*/}
        <View style={styles.enpile}>
          <View style={styles.conteneur}>
            <Text style={styles.soustitres}>date de péremption :</Text>
            <Text style={styles.texte}>{formatDate(produit.dateDePeremption)}</Text>
          </View>
          <View style={styles.conteneur}>
            <Text style={styles.soustitres}>état du produit :</Text>
            <Text style={[styles.texte, productState === "Consommable" ? styles.consommable : styles.perime]}>
              {productState === "Consommable" ? "🟢 consommable" : "😵 périmé"}
            </Text>
          </View>
        </View>

    {produitexpire && produit.conseils && ( //le bloc des conseils d'utilisation n'existera pas si le produit est consommable
      <>
    <Text style={styles.conseils}>
      <Text style={styles.conseilstexte}>Conseils D’utilisation</Text>
    </Text>
    <View style={styles.blocconseils}>
      <Text style={styles.trucconseils}>{produit.conseils}</Text>
    </View>
  </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FFF9',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  retour: {
    position: 'absolute',
    top: 70,
    left: 20,
    padding: 10,
    zIndex: 1,
    backgroundColor: '#ddd',
    borderRadius: 50,
  },
  retourtexte: {
    fontSize: 24,
  },
  nomproduit: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 60,
    marginBottom: 10,
  },
  emoji: {
    fontSize: 100,
    marginBottom: 20,
  },
  enpile: {
  flexDirection: 'column', 
  justifyContent: 'center',
  width: '100%',
  marginBottom: 20,
  alignItems: 'center',  /* Centrer les éléments horizontalement */
},

  conteneur:{
  backgroundColor: '#d0ebd7',
  paddingVertical: 5, 
  paddingHorizontal: 10, 
  borderRadius: 20,
  alignItems: 'center',
  justifyContent: 'center',
  marginVertical: 5, 
  alignSelf: 'center', /* Centre chaque bloc horizontalement */
  flexShrink: 1, /* Empêche l'extension excessive du fond */
},

  soustitres: {
    fontSize: 12,
    color: '#444',
  },
  texte: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  consommable: {
    color: 'green',
  },
  perime: {
    color: 'red',
  },
  conseils: {
    backgroundColor: '#f58220',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginVertical: 15,
  },
  conseilstexte: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  blocconseils: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 10,
  },
  trucconseils: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 10,
    margin: 5,
    fontSize: 14,
  }
});

export default ResultatsProduits;







