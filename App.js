import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useState, useEffect } from 'react'; //Code à tester directement sur téléphone/avec l'émulateur (version web non fonctionnelle par exemple avec le datepicker)
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  RefreshControl, 
} from 'react-native';

import MesProduits from './mesproduits';
import Scanner from './scanner';
import ProduitDatePage from './ProduitDatePage';
import ResultatsProduits from './ResultatsProduits';

const Stack = createNativeStackNavigator();

const produits = [ //(listes générée par ChatGPT)
  //FRUITS ET LEGUMES 
  { "nom": "Ail", "categorie": "Fruits & Légumes", "emoji": "🧄", "conseils": "faites-le confire dans l’huile pour éviter qu’il ne germe." },
  { "nom": "Artichaut", "categorie": "Fruits & Légumes", "emoji": "🌿", "conseils": "retirez les feuilles abîmées et cuisinez-le rapidement à la vapeur." },
  { "nom": "Asperge", "categorie": "Fruits & Légumes", "emoji": "🌱", "conseils": "faites-en une soupe pour masquer le ramollissement." },
  { "nom": "Aubergine", "categorie": "Fruits & Légumes", "emoji": "🍆", "conseils": "utilisez-la en caviar ou dans une ratatouille bien cuite." },
  { "nom": "Avocat", "categorie": "Fruits & Légumes", "emoji": "🥑", "conseils": "écrasez-le en guacamole si la texture est trop molle." },
  { "nom": "Banane", "categorie": "Fruits & Légumes", "emoji": "🍌", "conseils": "parfaites pour un banana bread ou des pancakes." },
  { "nom": "Betterave", "categorie": "Fruits & Légumes", "emoji": "🧃", "conseils": "râpez-la ou mixez-la en soupe si elle est un peu molle." },
  { "nom": "Brocoli", "categorie": "Fruits & Légumes", "emoji": "🥦", "conseils": "faites-en une soupe ou une purée s’il commence à flétrir." },

  { "nom": "Carotte", "categorie": "Fruits & Légumes", "emoji": "🥕", "conseils": "utilisez-les en soupe ou purée si elles sont ramollies." },
  { "nom": "Céleri", "categorie": "Fruits & Légumes", "emoji": "🌿", "conseils": "parfait en velouté ou bouillon quand il commence à se ramollir." },
  { "nom": "Chou", "categorie": "Fruits & Légumes", "emoji": "🥬", "conseils": "en soupe ou bien cuit en poêlée si les feuilles sont flétries." },
  { "nom": "Chou-fleur", "categorie": "Fruits & Légumes", "emoji": "🥦", "conseils": "à mixer en soupe ou purée si les bouquets sont fatigués." },
  { "nom": "Citron", "categorie": "Fruits & Légumes", "emoji": "🍋", "conseils": "zestez-le ou pressez-le rapidement en jus." },
  { "nom": "Clémentine", "categorie": "Fruits & Légumes", "emoji": "🍊", "conseils": "faites-en un jus ou une compote si elle devient molle." },
  { "nom": "Épinard", "categorie": "Fruits & Légumes", "emoji": "🥬", "conseils": "parfaits cuits en soupe ou dans une omelette s'ils sont flétris." },
  { "nom": "Fenouil", "categorie": "Fruits & Légumes", "emoji": "🧅", "conseils": "à cuire au four ou à mijoter si les tiges sont sèches." },
  { "nom": "Figue", "categorie": "Fruits & Légumes", "emoji": "🍈", "conseils": "transformez-les en confiture ou compote." },
  { "nom": "Fraise", "categorie": "Fruits & Légumes", "emoji": "🍓", "conseils": "à cuire en coulis, confiture ou compote si elles sont trop mûres." },
  { "nom": "Haricot vert", "categorie": "Fruits & Légumes", "emoji": "🫘", "conseils": "faites-les revenir à la poêle, même s’ils ne sont plus très croquants." },
  { "nom": "Kiwi", "categorie": "Fruits & Légumes", "emoji": "🥝", "conseils": "mixez-le en smoothie ou compote s’il est trop mou." },
  { "nom": "Laitue", "categorie": "Fruits & Légumes", "emoji": "🥬", "conseils": "si elle est flétrie, mixez-la en soupe ou smoothie." },
  { "nom": "Mandarine", "categorie": "Fruits & Légumes", "emoji": "🍊", "conseils": "faites-en un jus ou une compote si elle est trop molle." },
  { "nom": "Melon", "categorie": "Fruits & Légumes", "emoji": "🍈", "conseils": "en smoothie ou en soupe sucrée si trop mûr." },
  { "nom": "Navet", "categorie": "Fruits & Légumes", "emoji": "🥗", "conseils": "à cuire en purée ou en soupe s’il devient mou." },
  { "nom": "Noix", "categorie": "Fruits & Légumes", "emoji": "🌰", "conseils": "à toaster ou mixer en pâte si elles ramollissent." },
  { "nom": "Oignon", "categorie": "Fruits & Légumes", "emoji": "🧅", "conseils": "à caraméliser ou cuire en soupe s’il germe." },
  { "nom": "Orange", "categorie": "Fruits & Légumes", "emoji": "🍊", "conseils": "en jus, confiture ou zeste si la peau s’abîme." },
  { "nom": "Tomates", "categorie": "Fruits & Légumes", "emoji": "🍅", "conseils": "à cuire en sauce ou confire si elles ramollissent." },
  { "nom": "Épinards", "categorie": "Fruits & Légumes", "emoji": "🥬", "conseils": "à cuire en poêlée ou soupe s’ils sont flétris." },
  { "nom": "Courgettes", "categorie": "Fruits & Légumes", "emoji": "🥒", "conseils": "en soupe, galettes ou gratin si elles deviennent molles." },
  { "nom": "Salade", "categorie": "Fruits & Légumes", "emoji": "🥗", "conseils": "à mixer en soupe ou pesto si elle flétrit." },
  { "nom": "Choux de Bruxelles", "categorie": "Fruits & Légumes", "emoji": "🥦", "conseils": "rôtis ou en soupe s’ils sont un peu défraîchis." },
  { "nom": "Poireaux", "categorie": "Fruits & Légumes", "emoji": "🧅", "conseils": "en fondue ou soupe si fanes abîmées." },
  { "nom": "Céleri", "categorie": "Fruits & Légumes", "emoji": "🌿", "conseils": "en purée ou soupe si un peu mou." },
  { "nom": "Concombres", "categorie": "Fruits & Légumes", "emoji": "🥒", "conseils": "en gaspacho ou tzatziki s’ils ramollissent." },
  { "nom": "Poire", "categorie": "Fruits & Légumes", "emoji": "🍐", "conseils": "en compote ou pochée si trop mûre." },
  { "nom": "Pomme", "categorie": "Fruits & Légumes", "emoji": "🍏", "conseils": "en compote, tarte ou chips si flétrie." },
  { "nom": "Framboises", "categorie": "Fruits & Légumes", "emoji": "🍓", "conseils": "en coulis ou confiture si écrasées." },
  { "nom": "Mûres", "categorie": "Fruits & Légumes", "emoji": "🫐", "conseils": "en confiture ou smoothie si trop mûres." },
  { "nom": "Cerises", "categorie": "Fruits & Légumes", "emoji": "🍒", "conseils": "en clafoutis ou confiture si abîmées." },
  { "nom": "Coings", "categorie": "Fruits & Légumes", "emoji": "🍐", "conseils": "en gelée ou compote si abîmés." },
  { "nom": "Marrons", "categorie": "Fruits & Légumes", "emoji": "🌰", "conseils": "en purée ou soupe s’ils sont secs." },
  { "nom": "Rhubarbe", "categorie": "Fruits & Légumes", "emoji": "🍃", "conseils": "en compote ou tarte si ramollie." },
  { "nom": "Abricots", "categorie": "Fruits & Légumes", "emoji": "🍑", "conseils": "en confiture ou clafoutis s’ils s’abîment." },
  { "nom": "Pommes de terre", "categorie": "Fruits & Légumes", "emoji": "🥔", "conseils": "en purée ou rissolées si flétries." },
  { "nom": "Patates douces", "categorie": "Fruits & Légumes", "emoji": "🍠", "conseils": "en purée ou soupe si ramollies." },
  { "nom": "Topinambours", "categorie": "Fruits & Légumes", "emoji": "🌰", "conseils": "en purée ou velouté si un peu mous." },
  { "nom": "Blette", "categorie": "Fruits & Légumes", "emoji": "🍂", "conseils": "en soupe ou gratin si feuilles flétries." },
  { "nom": "Cresson", "categorie": "Fruits & Légumes", "emoji": "🌱", "conseils": "en soupe ou pesto si fanes flétries." },
  { "nom": "Salsifis", "categorie": "Fruits & Légumes", "emoji": "🍂", "conseils": "en gratin ou soupe s’ils ramollissent." },
  { "nom": "Chou kale", "categorie": "Fruits & Légumes", "emoji": "🥬", "conseils": "en chips ou smoothie si feuilles fatiguées." },
  { "nom": "Panais", "categorie": "Fruits & Légumes", "emoji": "🌿", "conseils": "en soupe ou purée s’ils sont flétris." },
  { "nom": "Rutabaga", "categorie": "Fruits & Légumes", "emoji": "🍠", "conseils": "en soupe ou purée si un peu ramolli." },
  { "nom": "Lentilles", "categorie": "Fruits & Légumes", "emoji": "🌱", "conseils": "en soupe ou dhal si cuisson trop longue." },
  { "nom": "Pois chiches", "categorie": "Fruits & Légumes", "emoji": "🍲", "conseils": "en houmous ou curry si trop cuits." },
  { "nom": "Courges", "categorie": "Fruits & Légumes", "emoji": "🎃", "conseils": "en soupe ou purée si chair ramollie." },
  { "nom": "Potimarron", "categorie": "Fruits & Légumes", "emoji": "🎃", "conseils": "en purée ou gratin s’il s’abîme." },
  { "nom": "Butternut", "categorie": "Fruits & Légumes", "emoji": "🎃", "conseils": "en soupe ou rôti si un peu mou." },
  { "nom": "Châtaignes", "categorie": "Fruits & Légumes", "emoji": "🌰", "conseils": "en crème ou poêlées si sèches." },
  { "nom": "Asperges", "categorie": "Fruits & Légumes", "emoji": "🥒", "conseils": "en soupe ou risotto si tiges molles." },


  //PRODUITS LAITIERS
  { "nom": "Lait concentré", "categorie": "Laitiers", "emoji": "🥫", "conseils": "si périmé, peut être utilisé pour préparer des desserts comme flan ou riz au lait, mais à vérifier pour toute altération du goût." },
  { "nom": "Mascarpone", "categorie": "Laitiers", "emoji": "🍰", "conseils": "si périmé, peut être encore utilisé dans des recettes comme tiramisu, mais assure-toi qu'il n'ait pas une texture granuleuse ou un goût acide." },
  { "nom": "Ricotta", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, peut être utilisé pour des lasagnes ou légumes farcis, mais à vérifier si la texture est encore lisse." },
  { "nom": "Mozzarella", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, essaie de l'utiliser dans des gratins ou pizzas, mais si elle a une odeur désagréable, il est préférable de ne pas la consommer." },
  { "nom": "Lait fermenté", "categorie": "Laitiers", "emoji": "🥤", "conseils": "si périmé, peut être utilisé en marinade ou dans des recettes comme des pancakes, mais vérifie qu'il n'ait pas un goût aigre trop fort." },
  { "nom": "Crème liquide", "categorie": "Laitiers", "emoji": "🥛", "conseils": "si périmée, peut être utilisée dans des sauces ou des flans, mais seulement si elle n'a pas tourné ou caillé." },
  { "nom": "Kéfir", "categorie": "Laitiers", "emoji": "🧋", "conseils": "si périmé, utilise-le dans des smoothies, mais si l'odeur devient trop forte ou le goût trop acide, évite de le boire." },
  { "nom": "Fromage blanc", "categorie": "Laitiers", "emoji": "🍶", "conseils": "si périmé, peut être utilisé dans des sauces ou dips salés, mais vérifie si sa texture est encore lisse et qu'il ne sent pas trop fort." },
  { "nom": "Petit-suisse", "categorie": "Laitiers", "emoji": "🍼", "conseils": "si périmé, utilise-le dans des recettes comme le cheesecake, mais à tester d'abord pour vérifier qu'il n'a pas un goût amer." },
  { "nom": "Yaourt nature", "categorie": "Laitiers", "emoji": "🍦", "conseils": "si périmé, peut être utilisé dans des smoothies ou des sauces, mais à vérifier si la texture est encore crémeuse et s'il n'a pas de moisissure." },
  { "nom": "Yaourt aux fruits", "categorie": "Laitiers", "emoji": "🍓", "conseils": "si périmé, à consommer dans des recettes comme des sauces ou desserts cuits, mais s'il a une consistance ou un goût anormal, jette-le." },
  { "nom": "Crème fraîche", "categorie": "Laitiers", "emoji": "🥄", "conseils": "si périmée, peut être utilisée dans des gratins ou sur des légumes cuits, mais si elle a tourné, elle ne doit pas être consommée." },
  { "nom": "Fromage de chèvre", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, peut être utilisé dans des sauces ou salades, mais à vérifier si l'odeur n'est pas trop forte ou si des moisissures se sont formées." },
  { "nom": "Cottage cheese", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, peut être utilisé dans des dips ou salades, mais si la texture est trop grumeleuse ou l'odeur forte, il vaut mieux ne pas le consommer." },
  { "nom": "Comté", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, peut être utilisé dans des gratins ou fondu, mais à vérifier pour toute moisissure ou dégradation de la texture." },
  { "nom": "Camembert", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, peut encore être utilisé dans des croquettes ou sauces, mais l'odeur doit être contrôlée pour s'assurer qu'il ne soit pas trop fort." },
  { "nom": "Brie", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, peut être encore consommé sur du pain ou en quiche, mais à tester pour l'odeur et la texture." },
{ "nom": "Roquefort", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, peut être utilisé dans des salades ou sur des toasts, mais à vérifier qu'il n'y a pas de moisissures autres que celles présentes habituellement sur ce fromage." },
  { "nom": "Gruyère", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, idéal pour une fondue ou des gratins, mais à vérifier qu'il n'a pas un goût trop fort ou de moisissures." },
  { "nom": "Emmental", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, peut être utilisé dans une raclette ou un sandwich, mais vérifie qu'il n'a pas de moisissures." },
  { "nom": "Chèvre frais", "categorie": "Laitiers", "emoji": "🧀", "conseils": "si périmé, peut être utilisé sur des tartines, en salade ou en quiche, mais à vérifier qu'il ne soit pas trop acide ou caillé." },
  { "nom": "Beurre doux", "categorie": "Laitiers", "emoji": "🧈", "conseils": "si périmé, peut être utilisé pour cuisiner ou tartiner, mais vérifie son goût et son odeur, il ne doit pas être rance." },
  { "nom": "Beurre salé", "categorie": "Laitiers", "emoji": "🧈", "conseils": "si périmé, peut encore être utilisé pour cuisiner ou dans des recettes salées, mais à vérifier pour toute altération du goût." },
  { "nom": "Crème épaisse", "categorie": "Laitiers", "emoji": "🥄", "conseils": "si périmée, peut être utilisée pour des sauces ou desserts crémeux, mais si elle a caillé ou tourné, il vaut mieux la jeter." },
  { "nom": "Crème à fouetter", "categorie": "Laitiers", "emoji": "🥛", "conseils": "si périmée, peut être utilisée pour des chantilly ou desserts, mais à vérifier qu'elle ne soit pas caillée ou trop acide." },
  { "nom": "Yaourt à boire", "categorie": "Laitiers", "emoji": "🥤", "conseils": "si périmé, peut être utilisé dans des smoothies ou à boire tel quel, mais à vérifier l'odeur et le goût." },
  { "nom": "Lait d'amande", "categorie": "Laitiers", "emoji": "🥛", "conseils": "si périmé, peut être utilisé pour des recettes ou en boisson, mais à tester pour vérifier qu'il n'a pas un goût altéré." },
  { "nom": "Lait de coco", "categorie": "Laitiers", "emoji": "🥥", "conseils": "si périmé, peut être utilisé dans des currys ou desserts exotiques, mais à vérifier qu'il ne soit pas devenu trop épais ou avec un goût rance." },
  { "nom": "Lait de soja", "categorie": "Laitiers", "emoji": "🥛", "conseils": "si périmé, peut être utilisé dans des recettes ou en boisson, mais à vérifier s'il n'a pas une texture étrange ou un goût aigre." },
  { "nom": "Yaourt grec", "categorie": "Laitiers", "emoji": "🍶", "conseils": "si périmé, peut être utilisé en dessert avec du miel ou en sauce pour salades, mais à vérifier pour toute texture ou goût altéré." },
  { "nom": "Lait entier", "categorie": "Laitiers", "emoji": "🥛", "conseils": "si périmé, peut être utilisé pour la cuisson ou à boire, mais vérifie qu'il n'a pas tourné ou qu'il ne sent pas mauvais." },
  { "nom": "Lait demi-écrémé", "categorie": "Laitiers", "emoji": "🥛", "conseils": "si périmé, peut être utilisé pour la cuisson ou à boire, mais vérifie qu'il n'a pas une odeur ou un goût désagréable." },
  { "nom": "Lait écrémé", "categorie": "Laitiers", "emoji": "🥛", "conseils": "si périmé, peut être utilisé pour des recettes allégées ou à boire, mais à vérifier pour toute altération." },
  { "nom": "Lait cru", "categorie": "Laitiers", "emoji": "🥛", "conseils": "si périmé, peut être utilisé par ceux qui apprécient le lait non pasteurisé, mais doit être vérifié pour la sécurité alimentaire (odeur, goût)."},


  //Viande poissons & oeufs
  { "nom": "Dinde", "categorie": "VPO", "emoji": "🦃", "conseils": "ne pas consommer, peut être compostée ou donnée aux animaux si les conditions sont sûres." },
  { "nom": "Thon en conserve", "categorie": "VPO", "emoji": "🐟", "conseils": "à composter. L’huile de la conserve peut être utilisée comme engrais naturel pour les plantes." },
  { "nom": "Sardines", "categorie": "VPO", "emoji": "🐠", "conseils": "ne pas consommer si périmé. L’huile peut être utilisée pour fertiliser les plantes ou pour enrichir le compost." },
  { "nom": "Rillettes", "categorie": "VPO", "emoji": "🥖", "conseils": "à composter. Peut aussi être donnée aux animaux si les conditions sont sûres." },
  { "nom": "Foie gras", "categorie": "VPO", "emoji": "🦆", "conseils": "à composter. Ne jamais consommer." },
  { "nom": "Boudin", "categorie": "VPO", "emoji": "🖤", "conseils": "à composter, mais à éviter pour la consommation." },
  { "nom": "Lardons", "categorie": "VPO", "emoji": "🥓", "conseils": "à composter. Le gras peut être utilisé pour nourrir certains animaux, comme les oiseaux." },
  { "nom": "Filet de poisson", "categorie": "VPO", "emoji": "🐠", "conseils": "à composter." },
  { "nom": "Rôti", "categorie": "VPO", "emoji": "🍖", "conseils": "à composter." },
  { "nom": "Oeufs de caille", "categorie": "VPO", "emoji": "🥚", "conseils": "ne pas consommer. Utiliser pour enrichir le compost." },
  { "nom": "Poulet", "categorie": "VPO", "emoji": "🍗", "conseils": "à composter. Ne jamais consommer après expiration." },
  { "nom": "Agneau", "categorie": "VPO", "emoji": "🐑", "conseils": "à composter." },
  { "nom": "Porc", "categorie": "VPO", "emoji": "🐖", "conseils": "à composter." },
  { "nom": "Boeuf", "categorie": "VPO", "emoji": "🐄", "conseils": "à composter." },
  { "nom": "Veau", "categorie": "VPO", "emoji": "🐂", "conseils": "à composter." },
  { "nom": "Canard", "categorie": "VPO", "emoji": "🦆", "conseils": "ne pas consommer. Compostage possible." },
  { "nom": "Caille", "categorie": "VPO", "emoji": "🐦", "conseils": "à composter." },
  { "nom": "Crevettes", "categorie": "VPO", "emoji": "🦐", "conseils": "à composter." },
  { "nom": "Saint-Jacques", "categorie": "VPO", "emoji": "🐚", "conseils": "à composter. Ne jamais consommer." },
  { "nom": "Loup de mer", "categorie": "VPO", "emoji": "🐟", "conseils": "à composter." },
  { "nom": "Sole", "categorie": "VPO", "emoji": "🐟", "conseils": "à composter." },
  { "nom": "Colin", "categorie": "VPO", "emoji": "🐟", "conseils": "à composter." },
  { "nom": "Morue", "categorie": "VPO", "emoji": "🐟", "conseils": "à composter." },
  { "nom": "Saumon", "categorie": "VPO", "emoji": "🐟", "conseils": "à composter." },
  { "nom": "Anguille", "categorie": "VPO", "emoji": "🐍", "conseils": "à composter. Ne jamais consommer." },
  { "nom": "Truite", "categorie": "VPO", "emoji": "🐟", "conseils": "à composter." },
  { "nom": "Oeufs de poule", "categorie": "VPO", "emoji": "🥚", "conseils": "à composter." },


  //CONDIMENTS
  { "nom": "Pesto", "categorie": "Condiments", "emoji": "🌿", "conseils": "Si périmé, utiliser comme base pour un masque capillaire nourrissant ou pour fertiliser les plantes." },
  { "nom": "Tapenade", "categorie": "Condiments", "emoji": "🫒", "conseils": "Si périmé, peut être compostée ou utilisée comme engrais pour les plantes." },
  { "nom": "Vinaigre balsamique", "categorie": "Condiments", "emoji": "🧴", "conseils": "Si périmé, peut être utilisé pour nettoyer les surfaces (dégraissant naturel) ou comme ingrédient dans des produits de soin maison." },
  { "nom": "Wasabi", "categorie": "Condiments", "emoji": "🌶️", "conseils": "Si périmé, utiliser pour nettoyer des outils ou pour créer des répulsifs contre les insectes." },
  { "nom": "Miso", "categorie": "Condiments", "emoji": "🟤", "conseils": "Si périmé, peut être utilisé pour nourrir les plantes ou dans des recettes maison pour le soin de la peau." },
  { "nom": "Relish", "categorie": "Condiments", "emoji": "🥒", "conseils": "Si périmé, à composter. Peut aussi être utilisé pour attirer les abeilles et autres pollinisateurs dans votre jardin." },
  { "nom": "Moutarde", "categorie": "Condiments", "emoji": "🍯", "conseils": "Si périmée, peut être utilisée pour enlever les taches sur les tissus ou comme produit de nettoyage naturel." },
  { "nom": "Mayonnaise", "categorie": "Condiments", "emoji": "🍯", "conseils": "Si périmée, peut être utilisée pour nourrir les plantes ou comme masque capillaire." },
  { "nom": "Sauce soja", "categorie": "Condiments", "emoji": "🍶", "conseils": "Si périmée, peut être utilisée pour ajouter de la saveur dans des marinades pour les viandes ou légumes non périmés." },
  { "nom": "Chutney", "categorie": "Condiments", "emoji": "🍯", "conseils": "Si périmé, peut être composté ou utilisé pour attirer des insectes dans le jardin." },
  { "nom": "Ketchup", "categorie": "Condiments", "emoji": "🍅", "conseils": "Si périmé, peut être utilisé pour nettoyer les taches de rouille sur le métal." },
  { "nom": "Sauce barbecue", "categorie": "Condiments", "emoji": "🍖", "conseils": "Si périmée, peut être utilisée pour nourrir le compost ou comme engrais naturel." },
  { "nom": "Tabasco", "categorie": "Condiments", "emoji": "🌶️", "conseils": "Si périmé, peut être utilisé pour éloigner les nuisibles comme les fourmis ou les rongeurs." },
  { "nom": "Sauce tomate", "categorie": "Condiments", "emoji": "🍅", "conseils": "Si périmée, peut être utilisée pour nourrir le compost ou comme base pour créer des engrais maison." },
  { "nom": "Vinaigre de cidre", "categorie": "Condiments", "emoji": "🍎", "conseils": "Si périmé, peut être utilisé pour nettoyer la maison ou comme remède naturel pour les plantes." },
  { "nom": "Piment en poudre", "categorie": "Condiments", "emoji": "🌶️", "conseils": "Si périmé, peut être utilisé dans des répulsifs maison contre les insectes ou comme fertilisant pour le sol." },
  { "nom": "Cannelle en poudre", "categorie": "Condiments", "emoji": "🍩", "conseils": "Si périmée, peut être utilisée dans des recettes maison de nettoyant pour la maison ou comme parfum naturel." },
  { "nom": "Gingembre en poudre", "categorie": "Condiments", "emoji": "🧄", "conseils": "Si périmé, peut être utilisé dans des potions pour repousser les nuisibles ou pour enrichir le compost." },
  { "nom": "Curcuma", "categorie": "Condiments", "emoji": "🌿", "conseils": "Si périmé, peut être utilisé pour éclaircir les taches de cuisine ou comme masque pour la peau." },
  { "nom": "Ail en poudre", "categorie": "Condiments", "emoji": "🧄", "conseils": "Si périmé, peut être utilisé pour éloigner les insectes du jardin ou pour stimuler la croissance des plantes." },
  { "nom": "Thym séché", "categorie": "Condiments", "emoji": "🌿", "conseils": "Si périmé, peut être utilisé pour ajouter du parfum naturel dans la maison ou pour favoriser la croissance des plantes." },
  { "nom": "Romarin séché", "categorie": "Condiments", "emoji": "🌿", "conseils": "Si périmé, peut être utilisé dans des sachets parfumés pour la maison ou pour enrichir le compost." },
  { "nom": "Basilic séché", "categorie": "Condiments", "emoji": "🌿", "conseils": "Si périmé, peut être utilisé pour créer des répulsifs pour insectes dans le jardin." },
  { "nom": "Laurier séché", "categorie": "Condiments", "emoji": "🍂", "conseils": "Si périmé, peut être utilisé pour parfumer les armoires ou comme insectifuge naturel." },
  { "nom": "Estragon", "categorie": "Condiments", "emoji": "🌿", "conseils": "Si périmé, peut être composté ou utilisé pour créer des répulsifs naturels pour les plantes." },
  { "nom": "Oignon en poudre", "categorie": "Condiments", "emoji": "🧅", "conseils": "Si périmé, peut être utilisé pour éloigner les parasites dans le jardin ou pour améliorer le compost." },
  { "nom": "Sauce tahini", "categorie": "Condiments", "emoji": "🌰", "conseils": "Si périmée, peut être utilisée dans des soins pour la peau ou comme masque hydratant." },
  { "nom": "Harissa en pâte", "categorie": "Condiments", "emoji": "🌶️", "conseils": "Si périmée, peut être compostée ou utilisée pour créer un répulsif contre les nuisibles dans le jardin." },
  { "nom": "Curry en poudre", "categorie": "Condiments", "emoji": "🍛", "conseils": "Si périmé, peut être utilisé pour enrichir le compost ou dans un désodorisant naturel." },
  { "nom": "Mélange 5 épices", "categorie": "Condiments", "emoji": "🌶️", "conseils": "Si périmé, peut être utilisé comme répulsif pour les insectes ou comme complément pour le compost." },
  { "nom": "Mélasse", "categorie": "Condiments", "emoji": "🍯", "conseils": "Si périmée, peut être utilisée pour nourrir le compost ou pour aider à enrichir le sol." }

];

function Accueil({ navigation }) { 
  const [motRecherche, majRecherche] = useState(''); //état pour suivre la valeur actuelle que l'utilisateur tape dans la barre de recherche.
  const [resultat, setResult] = useState(null);
   const [actualisation, setactualiser] = useState(false); //état pour gérer le pull-to-refresh


  const parcat = (products) => {
    return products.reduce((acc, product) => {
      if (!acc[product.categorie]) {
        acc[product.categorie] = [];
      }
      acc[product.categorie].push(product);
      return acc;
    }, {});
  };

useEffect(() => {
  const timeoutId = setTimeout(() => {
    recherchons();
  }, 500); //500ms de délai avant de lancer la recherche

  return () => clearTimeout(timeoutId); //annuler l'appel précédent si l'utilisateur tape à nouveau
}, [motRecherche]);

  const recherchons = () => { //on appelle cette fonction soit par le délai useeffect soit en cliquant le bouton OK
    const lettresEntrees = motRecherche.trim().toLowerCase(); //on retire les espaces inutiles et on convertit toutes les lettres en minuscule (inspiré d'un projet python pour un TD d'algo)
    if (lettresEntrees === '') {
      setResult(produits); //si la recherche est vide = afficher tous les produits
      //
      return;
    }
    const matchingProduits = produits.filter(p =>
      p.nom.toLowerCase().startsWith(lettresEntrees) //on filtre les produits, on met le nom produit  en minuscule puis on garde uniquement les produits dont le nom commence par la lettre que l'utilisateur a tapé
      //matchingproduits = contient UNIQUEMENT les produits dont le nom commence par la recherche!
    );
    if (matchingProduits.length > 0) { //si on trouve au moins 1 résultat matching ce qu'on a écrit 
      setResult(matchingProduits); //setresult = on met à jour la variable qui contient les résultats à afficher

  } else {
      setResult([{ nom: null }]);  //sinon, bah aucun résultat à afficher
}
  };

  useEffect(() => { //useeffect = ce code s'éxecute chaque fois que "motRecherche" change
    if (motRecherche.trim() === '') { //on vérifie si c'est vide (en retirant les espaces)
      setResult(produits);  //si la recherche est vide = afficher tous les produits
    }
  }, [motRecherche]);

  const produitsorganises = parcat(resultat || produits); //pour regrouper les produits selon leur catégorie

   //fonction de rafraîchissement pour le pulltorefresh (trouvée avec de la documentation)
  const actualiser = () => {
    setactualiser(true);
    setTimeout(() => {
      setactualiser(false); //après le délai, arrêter le rafraîchissement
      recherchons(); //relancer la recherche ou charger de nouveaux produits
    }, 1500); //1,5s pour simuler le rafraîchissement
  };

 return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={
          <RefreshControl
            actualisation={actualisation} //montre si le rafraîchissement est en cours
            actualiser={actualiser}  //action de rafraîchissement
            colors={['#34c759']}   //couleur du cercle de rafraîchissement
          />
        }
      >
        <Text style={styles.titre}>Rechercher</Text>

        <TextInput
          style={styles.barre} //barre de recherche!
          placeholder="Rechercher un produit"
          placeholderTextColor="#888"
          value={motRecherche}
          onChangeText={majRecherche}
        />
       
        <View style={styles.ok}> 
          <TouchableOpacity onPress={recherchons}>
            <Text style={styles.oktext}>OK</Text> 
          </TouchableOpacity>
        </View>
         
    {resultat && resultat.length === 1 && resultat[0].nom === null ? ( //si resultat a exacteement 1 résultat + le résultat = null (donc aucun produit n'a été trouvé)
  <Text style={styles.pasderesultat}>😕 Aucun résultat trouvé.</Text> //on affiche ce message
) : (
  Object.keys(produitsorganises).map((categories, index) => ( //sinon, on affiche ça (donc les produits trouvés rangés selon leurs catégories)
  //.map() = parcourt chaque catégorie pour créer un view(donc un bloc visuel) qui contient le nom de la catégorie et la liste des produits dedans.
    <View key={index} style={styles.cat}>
      <Text style={styles.cattitre}>{categories}</Text>
      <View style={styles.grid}>
        {produitsorganises[categories].map((produit, index) => ( //pour chaque produit de cette catégorie on créer un touchableopacity (un bouton), puis    quand on clique dessus on est redirigé vers ProduitDatePage
          <TouchableOpacity key={index} style={styles.trucprresultat} onPress={() => navigation.navigate('ProduitDatePage', { produit })}>
            <Text style={styles.emoji}>{produit.emoji}</Text> //le produit est passé en paramètres dans ProduitDatePage = on affiche son emoji/image et son nom.
            <Text style={styles.label}>{produit.nom}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  ))
)}

      </ScrollView>
      //footer (pied de page)!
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
//FEUILLE DE STYLE
const styles = StyleSheet.create({
  container: {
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
  ok: {
    backgroundColor: '#34c759',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  oktext: {
    color: '#fff',
    fontSize: 16,
  },
  cat: {
    width: '90%',
    marginBottom: 30,
  },
  cattitre: {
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
  trucprresultat: {
    width: '45%',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 12,
    marginHorizontal: '2%',
  },
  emoji: {
    fontSize: 60,
    marginBottom: 8,
  },
  label: {
    fontSize: 15,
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

  pasderesultat: {
    fontSize: 16,
    color: '#888',
    marginTop: 20,

  }
});

export default function App() {
  return ( //pile pour la navigation!
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Accueil} />
        <Stack.Screen name="MesProduits" component={MesProduits} />
        <Stack.Screen name="Scanner" component={Scanner} />
        <Stack.Screen name="ProduitDatePage" component={ProduitDatePage} />
        <Stack.Screen name="ResultatsProduits" component={ResultatsProduits} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


























