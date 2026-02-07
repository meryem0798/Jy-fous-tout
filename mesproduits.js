import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert, RefreshControl, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

function mesProduitsScreen({ route, navigation }) {
  const [produits, setProduits] = useState([]);
  const [chargement, setChargement] = useState(false);
  const [recherche, setRecherche] = useState('');
  const [produitsFiltres, setProduitsFiltres] = useState([]);

  //charger les produits depuis AsyncStorage
  useEffect(() => {
    AsyncStorage.getItem('mesProduits') //on lit ce qui a été enregistré
      .then(produitsEnregistres => { //si des produits ont bien été enregistrés
        if (produitsEnregistres) {
          const produitsChargees = JSON.parse(produitsEnregistres); //on convertit la chaine produitsChargees en tableau d'objets (avec JSON.parse)
          setProduits(produitsChargees); //on met à jour l'état des produits avec les données chargées 
          setProduitsFiltres(produitsChargees); //afficher tous les produits par défaut
        }
      })
      .catch(error => console.log('ERREUR = ', error)); //en cas d'erreur donc si asyncstorage marche pas on met une erreur dans la console.
  }, []); //[] = on exécute ça qu'une seule fois, au démarrage (au moment du chargement de la page)

  //fonction de recherche
  const rechercher = (motRecherche) => {
    setRecherche(motRecherche); //mettre à jour la recherche
    const produitsFiltresParRecherche = produits.filter(produit => 
      produit.nom.toLowerCase().includes(motRecherche.toLowerCase()) //filtrer par nom
    );
    setProduitsFiltres(produitsFiltresParRecherche); //mettre à jour les produits filtrés
  };

  //fonction de rafraîchissement (pull to refresh)
  const rafraichir = async () => { 
    setChargement(true); 
    try {
      const produitsEnregistres = await AsyncStorage.getItem('mesProduits'); //on récupère les produits enregistrés dans le stockage local (donc asyncstorage) + on utilise await = on attend que la récupération soit terminée avant de continuer.
      if (produitsEnregistres !== null) { //si on trouve des trucs
        const produitsChargees = JSON.parse(produitsEnregistres); //on convertit str en tableau d'objets (javascript)
        setProduits(produitsChargees); //on met à jour l'état produits avec les données rechargées 
        setProduitsFiltres(produitsChargees); //on maj l'état produitsfiltres pour afficher les produits sans filtre
      }
    } catch (error) {
      console.error('Erreur lors du rafraîchissement des produits :', error); //s'il y a une erreur dans la console
    }
    setChargement(false); //on désactive l'indicateur de chargement une fois que tout est terminé (ou s'il y a eu une erreur)
  };

  //fonction pour afficher la page des détails du produit (resultatsproduits)
  const afficherDetailsProduit = (produit) => {
    navigation.navigate('ResultatsProduits', { produit });
  };

  //fonction pour obtenir l'emoji en fonction de la date de péremption
  const getEmojiDate = (dateDePeremption) => {
    const dateActuelle = new Date();
    const dateExpiration = new Date(dateDePeremption);

    dateActuelle.setHours(0, 0, 0, 0);
    dateExpiration.setHours(0, 0, 0, 0);

    if (dateExpiration < dateActuelle) {
      return '😞'; //date passée
    } else if (dateExpiration.toDateString() === dateActuelle.toDateString()) {
      return '😐'; //aujd
    } else {
      return '😄'; //date future
    }
  };

const regrouperParCategorie = (produits) => {
  const acc = {}; //tableau vide pour ranger les produits par catégories

  //on parcourt chaque produit
  for (let i = 0; i < produits.length; i++) {
    const produit = produits[i]; //produit actuel
    const categorie = produit.categorie; //catégorie du produit

    //si la catégorie n'existe pas dans l'objet acc, on l'ajoute
if (!acc[categorie]) {
  acc[categorie] = [];
}
acc[categorie].push(produit);
  }

  return acc; //on retourne l'objet acc contenant les produits regroupés par catégorie
};


  const produitsParCategorie = regrouperParCategorie(produitsFiltres);

  // onction de suppression du produit
const supprimerProduit = async (produitASupprimer) => {
  Alert.alert(
    'Confirmer la suppression',
    'Êtes-vous sûr de vouloir supprimer ce produit ?',
    [
      {
        text: 'Annuler',
        style: 'cancel',
      },
      {
        text: 'Oui',
        onPress: async () => {
          const produitsMisAJour = produits.filter(
            p => !(p.nom === produitASupprimer.nom && p.categorie === produitASupprimer.categorie)
          );

          try {
            await AsyncStorage.setItem('mesProduits', JSON.stringify(produitsMisAJour));
            setProduits(produitsMisAJour);
            setProduitsFiltres(produitsMisAJour);
          } catch (error) {
            console.error('Erreur!', error);
          }
        },
      },
    ]
  );
};

  return (
    <SafeAreaView style={styles.body}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={<RefreshControl refreshing={chargement} onRefresh={rafraichir} />}
      >
        <Text style={styles.titre}>Mes Produits</Text>

        //barre de recherche
        <TextInput
          style={styles.barre}
          placeholder="Rechercher un produit"
          placeholderTextColor="#888"
          value={recherche}
          onChangeText={rechercher}
        />

        <View style={styles.boutonCategorie}>
          <TouchableOpacity onPress={() => rechercher(recherche)}>
            <Text style={styles.boutonCategorieText}>OK</Text>
          </TouchableOpacity>
        </View>

        {Object.keys(produitsParCategorie).map((categorie) => ( //on récupère toutes les clés (catégorie) de produitsparcatégorie 
        //produitsparcategorie = les produits sont rangés par catégorie et la catégorie c'est la clé
          <View key={categorie} style={styles.categorieSection}>  //chaque view doit avoir une clé unique 
            <Text style={styles.titrecat}>{categorie}</Text>
            <View style={styles.grid}>
              {produitsParCategorie[categorie].map((produit, index) => ( //pour chaque catégorie on accède à son tableau de produits 
                <View key={index} style={styles.item}> //index = chaque produit est identifié de manière unique
                  <TouchableOpacity style={styles.boutonprod} onPress={() => afficherDetailsProduit(produit)}> //quand on clique sur le bouton du produit on a unepage de détails qui s'affiche
                    <Text style={styles.emoji}>{produit.emoji}</Text>
                    <Text style={styles.label}>{produit.nom}</Text>
                    <Text style={styles.etatemoji}>
                      {produit.dateDePeremption && getEmojiDate(produit.dateDePeremption)}
                    </Text>
                  </TouchableOpacity>
<TouchableOpacity
  style={styles.supp}
  onPress={() => supprimerProduit(produit)}
>
  <Text style={styles.supptexte}>Supprimer</Text>
</TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => navigation.navigate('mesProduits')}>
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
  body: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingBottom: 100,
  },
  titre: {
    fontSize: 30,
    fontWeight: '700',
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginBottom: 10,
  },
  barre: {
    width: '90%',
    height: 40,
    backgroundColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  boutonCategorie: {
    backgroundColor: '#34c759',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  boutonCategorieText: {
    color: '#fff',
    fontSize: 16,
  },
  categorieSection: {
    width: '90%',
    marginBottom: 30,
  },
  titrecat: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    color: '#333',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  item: {
    width: '45%',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 12,
    marginHorizontal: '2%',
  },
  boutonprod: {
    padding: 10,
    
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  emoji: {
    fontSize: 40,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
  },
  etatemoji: {
    fontSize: 30,
    marginTop: 10,
  },
  supp: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#ff4d4d',
    borderRadius: 8,
  },
  supptexte: {
    color: '#fff',
    fontSize: 14,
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

export default mesProduitsScreen;
































