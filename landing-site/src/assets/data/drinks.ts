import type { Locale } from '@/i18n/ui'
import type { Plate, PlateCategory } from './menu'

type I18nString = Record<Locale, string>

const d = (path: string) => `/images/drinks/${path}.webp`

const p = (ro: string, en: string): I18nString => ({ ro, en })

// Drinks reuse the Plate / PlateCategory shape from menu.ts.
// `weight` carries the serving volume; `allergens` is optional.
export type Drink = Plate
export type DrinkCategory = PlateCategory

export const drinkCategories: DrinkCategory[] = [
  {
    id: 1,
    slug: "cafea",
    prettyName: p("Cafea", "Coffee"),
    description: p("Cafea proaspăt măcinată și ceaiuri aromate.", "Freshly ground coffee and aromatic teas."),
    plates: [
      {
        name: p("Cafea cu cardamom (Hell)", "Cardamom coffee (Hell)"),
        description: p("", ""),
        price: 12,
        weight: ""
      },
      {
        name: p("Cafea turceasca", "Turkish coffee"),
        description: p("", ""),
        price: 12,
        weight: "70ML",
        image: d("cafea/turceasca")
      },
      {
        name: p("Espresso", "Espresso"),
        description: p("", ""),
        price: 12,
        weight: "30ML/80ML",
        image: d("cafea/espresso")
      },
      {
        name: p("Espresso decaf", "Decaf espresso"),
        description: p("", ""),
        price: 12,
        weight: "30ML/80ML"
      },
      {
        name: p("Espresso dublu", "Double espresso"),
        description: p("", ""),
        price: 19,
        weight: "150ML",
        image: d("cafea/espresso-dublu")
      },
      {
        name: p("Espresso machiatto", "Espresso macchiato"),
        description: p("", ""),
        price: 19,
        weight: "40ML"
      },
      {
        name: p("Cappuccino", "Cappuccino"),
        description: p("", ""),
        price: 16,
        weight: "150ML"
      },
      {
        name: p("Cappuccino dublu", "Double cappuccino"),
        description: p("", ""),
        price: 19,
        weight: "200ML"
      },
      {
        name: p("Café latte", "Café latte"),
        description: p("", ""),
        price: 17,
        weight: "200ML"
      },
      {
        name: p("Irish coffee", "Irish coffee"),
        description: p("", ""),
        price: 24,
        weight: "200ML",
        image: d("cafea/irish-coffee")
      },
      {
        name: p("Frappe clasic", "Classic frappe"),
        description: p("", ""),
        price: 26,
        weight: "250ML"
      },
      {
        name: p("Frappe flavour cu inghetata", "Flavoured frappe with ice cream"),
        description: p("", ""),
        price: 30,
        weight: "250ML"
      },
      {
        name: p("Ciocolata calda (neagra/alba)", "Hot chocolate (dark/white)"),
        description: p("", ""),
        price: 20,
        weight: "200ML"
      },
      {
        name: p("Ceai", "Tea"),
        description: p("Mentă, fructe de pădure, negru, verde, ghimbir cu lămâie.", "Mint, forest fruits, black, green, ginger with lemon."),
        price: 10,
        weight: ""
      }
    ]
  },
  {
    id: 2,
    slug: "racoritoare",
    prettyName: p("Răcoritoare", "Soft Drinks"),
    description: p("Răcoritoare și ape minerale.", "Soft drinks and mineral waters."),
    plates: [
      {
        name: p("Coca Cola / Coca Cola Zero", "Coca Cola / Coca Cola Zero"),
        description: p("", ""),
        price: 14,
        weight: "250ML"
      },
      {
        name: p("Fanta", "Fanta"),
        description: p("", ""),
        price: 14,
        weight: "250ML"
      },
      {
        name: p("Sprite", "Sprite"),
        description: p("", ""),
        price: 14,
        weight: "250ML"
      },
      {
        name: p("Schweppes / Lemon", "Schweppes / Lemon"),
        description: p("", ""),
        price: 14,
        weight: "250ML"
      },
      {
        name: p("Fuze Tea piersică / lămâie", "Fuze Tea peach / lemon"),
        description: p("", ""),
        price: 14,
        weight: "250ML"
      },
      {
        name: p("Cappy nectar", "Cappy nectar"),
        description: p("", ""),
        price: 16,
        weight: "250ML"
      },
      {
        name: p("Dorna plată / minerală", "Dorna still / sparkling"),
        description: p("", ""),
        price: 12,
        weight: "330ML"
      },
      {
        name: p("Dorna plată / minerală", "Dorna still / sparkling"),
        description: p("", ""),
        price: 19,
        weight: "750ML"
      },
      {
        name: p("Borsec plată / minerală", "Borsec still / sparkling"),
        description: p("", ""),
        price: 12,
        weight: "330ML"
      },
      {
        name: p("Borsec plată / minerală", "Borsec still / sparkling"),
        description: p("", ""),
        price: 19,
        weight: "750ML"
      },
      {
        name: p("Red Bull", "Red Bull"),
        description: p("Băutură energizantă.", "Energy drink."),
        price: 21,
        weight: "250ml"
      }
    ]
  },
  {
    id: 3,
    slug: "limonade",
    prettyName: p("Limonade", "Lemonades"),
    description: p("Limonade preparate proaspăt.", "Freshly prepared lemonades."),
    plates: [
      {
        name: p("Limonadă clasică", "Classic lemonade"),
        description: p("", ""),
        price: 29,
        weight: "500ML",
        image: d("limonade/clasica")
      },
      {
        name: p("Limonadă cu mentă", "Mint lemonade"),
        description: p("", ""),
        price: 29,
        weight: "500ML",
        image: d("limonade/menta")
      },
      {
        name: p("Limonadă cu arome", "Flavoured lemonade"),
        description: p("Mango, căpșuni, pepene roșu, fructul pasiunii.", "Mango, strawberry, watermelon, passion fruit."),
        price: 30,
        weight: "500ML",
        image: d("limonade/arome")
      },
      {
        name: p("Fresh de portocale", "Fresh orange juice"),
        description: p("", ""),
        price: 34,
        weight: "300ML"
      }
    ]
  },
  {
    id: 4,
    slug: "bere-draught",
    prettyName: p("Bere Draught", "Draught Beer"),
    description: p("Bere la halbă.", "Beer on tap."),
    plates: [
      {
        name: p("Ursus Premium", "Ursus Premium"),
        description: p("", ""),
        price: 39,
        weight: "1000ML"
      },
      {
        name: p("Ursus Premium", "Ursus Premium"),
        description: p("", ""),
        price: 17,
        weight: "400ML"
      }
    ]
  },
  {
    id: 5,
    slug: "bere-sticla",
    prettyName: p("Bere la Sticlă", "Bottled Beer"),
    description: p("Selecție de beri îmbuteliate.", "Bottled beer selection."),
    plates: [
      {
        name: p("Ursus Premium", "Ursus Premium"),
        description: p("", ""),
        price: 18,
        weight: "500ML"
      },
      {
        name: p("Peroni Nastro Azzurro", "Peroni Nastro Azzurro"),
        description: p("", ""),
        price: 18,
        weight: "500ML"
      },
      {
        name: p("Ursus Remix", "Ursus Remix"),
        description: p("", ""),
        price: 16,
        weight: "330ML"
      },
      {
        name: p("Efes draught", "Efes draught"),
        description: p("", ""),
        price: 19,
        weight: "500ML"
      },
      {
        name: p("Heineken", "Heineken"),
        description: p("", ""),
        price: 18,
        weight: "400ML"
      },
      {
        name: p("Madri", "Madri"),
        description: p("", ""),
        price: 17,
        weight: "500ML"
      },
      {
        name: p("Carlsberg", "Carlsberg"),
        description: p("", ""),
        price: 19,
        weight: "500ML"
      },
      {
        name: p("Tuborg", "Tuborg"),
        description: p("", ""),
        price: 17,
        weight: "500ML"
      },
      {
        name: p("Corona", "Corona"),
        description: p("", ""),
        price: 19,
        weight: "355ML"
      },
      {
        name: p("Leffe Blonda", "Leffe Blonde"),
        description: p("", ""),
        price: 23,
        weight: "330ML"
      },
      {
        name: p("Kronenbourg Blanc", "Kronenbourg Blanc"),
        description: p("Bere albă.", "Wheat beer."),
        price: 23,
        weight: "330ml"
      }
    ]
  },
  {
    id: 6,
    slug: "bere-fara-alcool",
    prettyName: p("Bere fără Alcool", "Non-Alcoholic Beer"),
    description: p("Variante fără alcool.", "Non-alcoholic options."),
    plates: [
      {
        name: p("Peroni Nastro Azzurro", "Peroni Nastro Azzurro"),
        description: p("", ""),
        price: 16,
        weight: "330ML"
      },
      {
        name: p("Ursus Cooler (lămâie)", "Ursus Cooler (lemon)"),
        description: p("", ""),
        price: 14,
        weight: "330ML"
      }
    ]
  },
  {
    id: 7,
    slug: "bere-specialitati",
    prettyName: p("Specialități Bere", "Specialty Beer"),
    description: p("Selecție specială de bere.", "Specialty beer selection."),
    plates: [
      {
        name: p("Azuga nepasteurizată", "Azuga unpasteurized"),
        description: p("", ""),
        price: 23,
        weight: "500ML"
      },
      {
        name: p("Ursus Black", "Ursus Black"),
        description: p("", ""),
        price: 16,
        weight: "330ML"
      },
      {
        name: p("Ursus Retro", "Ursus Retro"),
        description: p("", ""),
        price: 18,
        weight: "500ML"
      }
    ]
  },
  {
    id: 8,
    slug: "vin-alb",
    prettyName: p("Vin Alb", "White Wine"),
    description: p("Selecție de vinuri albe.", "White wine selection."),
    plates: [
      {
        name: p("Motiv Fetească Regală / Chardonnay (Ceptura)", "Motiv Fetească Regală / Chardonnay (Ceptura)"),
        description: p("Vin alb.", "White wine."),
        price: 85,
        weight: ""
      },
      {
        name: p("Purcari Pinot Grigio", "Purcari Pinot Grigio"),
        description: p("", ""),
        price: 95,
        weight: "750ML"
      },
      {
        name: p("Mysterium (Jidvei)", "Mysterium (Jidvei)"),
        description: p("", ""),
        price: 115,
        weight: "750ML"
      },
      {
        name: p("Purcari Nocturn Sauvignon Blanc", "Purcari Nocturn Sauvignon Blanc"),
        description: p("", ""),
        price: 130,
        weight: "750ML"
      },
      {
        name: p("Sole Chardonnay (Recaș)", "Sole Chardonnay (Recaș)"),
        description: p("", ""),
        price: 159,
        weight: "750ML"
      },
      {
        name: p("Caii de la Letea (Sarica) Princeps Aligoté", "Caii de la Letea (Sarica) Princeps Aligoté"),
        description: p("Vin alb.", "White wine."),
        price: 179,
        weight: ""
      },
      {
        name: p("Implicit Sauvignon Blanc (Recaș)", "Implicit Sauvignon Blanc (Recaș)"),
        description: p("Vin alb.", "White wine."),
        price: 179,
        weight: ""
      },
      {
        name: p("Fetească Albă de Tohani", "Fetească Albă de Tohani"),
        description: p("Vin alb.", "White wine."),
        price: 179,
        weight: ""
      }
    ]
  },
  {
    id: 9,
    slug: "vin-rose",
    prettyName: p("Vin Rose", "Rosé Wine"),
    description: p("Selecție de vinuri rose.", "Rosé wine selection."),
    plates: [
      {
        name: p("Motiv Rosé (Ceptura)", "Motiv Rosé (Ceptura)"),
        description: p("Vin rosé.", "Rosé wine."),
        price: 85,
        weight: ""
      },
      {
        name: p("Purcari Rosé 1827", "Purcari Rosé 1827"),
        description: p("", ""),
        price: 95,
        weight: "750ML"
      },
      {
        name: p("Mysterium Rosé (Jidvei)", "Mysterium Rosé (Jidvei)"),
        description: p("", ""),
        price: 115,
        weight: "750ML"
      },
      {
        name: p("Purcari Nocturn Rosé", "Purcari Nocturn Rosé"),
        description: p("", ""),
        price: 130,
        weight: "750ML"
      },
      {
        name: p("Sole Rosé (Recaș)", "Sole Rosé (Recaș)"),
        description: p("", ""),
        price: 159,
        weight: "750ML"
      },
      {
        name: p("Caii de la Letea Rosé (Sarica Niculițel)", "Caii de la Letea Rosé (Sarica Niculițel)"),
        description: p("Vin rosé.", "Rosé wine."),
        price: 179,
        weight: ""
      },
      {
        name: p("Implicit Rosé (Recaș)", "Implicit Rosé (Recaș)"),
        description: p("Vin rosé.", "Rosé wine."),
        price: 179,
        weight: ""
      },
      {
        name: p("Fetească Rosé de Tohani", "Fetească Rosé de Tohani"),
        description: p("Vin rosé.", "Rosé wine."),
        price: 179,
        weight: ""
      }
    ]
  },
  {
    id: 10,
    slug: "vin-rosu",
    prettyName: p("Vin Roșu", "Red Wine"),
    description: p("Selecție de vinuri roșii.", "Red wine selection."),
    plates: [
      {
        name: p("Motiv Fetească Neagră / Cabernet Sauvignon (Ceptura)", "Motiv Fetească Neagră / Cabernet Sauvignon (Ceptura)"),
        description: p("Vin roșu.", "Red wine."),
        price: 85,
        weight: ""
      },
      {
        name: p("Purcari Pinot Noir 1827", "Purcari Pinot Noir 1827"),
        description: p("", ""),
        price: 95,
        weight: "750ML"
      },
      {
        name: p("Purcari Nocturn Rară Neagră", "Purcari Nocturn Rară Neagră"),
        description: p("", ""),
        price: 130,
        weight: "750ML"
      },
      {
        name: p("Caii de la Letea Fetească Neagră / Cabernet Sauvignon", "Caii de la Letea Fetească Neagră / Cabernet Sauvignon"),
        description: p("Vin roșu.", "Red wine."),
        price: 179,
        weight: ""
      },
      {
        name: p("Implicit Fetească Neagră (Recaș)", "Implicit Fetească Neagră (Recaș)"),
        description: p("", ""),
        price: 179,
        weight: ""
      },
      {
        name: p("Fetească Neagră de Tohani", "Fetească Neagră de Tohani"),
        description: p("Vin roșu.", "Red wine."),
        price: 179,
        weight: ""
      },
      {
        name: p("Gitana Lupi", "Gitana Lupi"),
        description: p("", ""),
        price: 269,
        weight: ""
      }
    ]
  },
  {
    id: 11,
    slug: "vin-carafa",
    prettyName: p("Vin la Carafă", "Carafe Wine"),
    description: p("Vin la carafă.", "Wine by carafe."),
    plates: [
      {
        name: p("Carafă vin alb", "White wine carafe"),
        description: p("", ""),
        price: 70,
        weight: "1000ML"
      },
      {
        name: p("Carafă vin rose", "Rosé wine carafe"),
        description: p("", ""),
        price: 70,
        weight: "1000ML"
      },
      {
        name: p("Carafă vin roșu", "Red wine carafe"),
        description: p("", ""),
        price: 70,
        weight: "1000ML"
      }
    ]
  },
  {
    id: 12,
    slug: "vin-pahar",
    prettyName: p("Vin la Pahar", "Wine by the Glass"),
    description: p("Fetească Regală, Rose - Cramele Recaș, Fetească Neagră - Crama Oprișor.", "Fetească Regală, Rosé - Cramele Recaș, Fetească Neagră - Crama Oprișor."),
    plates: [
      {
        name: p("Alb / Rose / Roșu", "White / Rosé / Red"),
        description: p("", ""),
        price: 22,
        weight: "200ML"
      },
      {
        name: p("Sole alb / rosé / roșu", "Sole white / rosé / red"),
        description: p("Vin Sole servit la pahar.", "Sole wine served by the glass."),
        price: 39,
        weight: "200ml"
      }
    ]
  },
  {
    id: 13,
    slug: "prosecco-champagne",
    prettyName: p("Prosecco & Champagne", "Prosecco & Champagne"),
    description: p("Vinuri spumante și șampanie.", "Sparkling wines and champagne."),
    plates: [
      {
        name: p("Motiv Prosecco", "Motiv Prosecco"),
        description: p("Vin spumant.", "Sparkling wine."),
        price: 135,
        weight: ""
      },
      {
        name: p("Soligo Treviso Extra Dry", "Soligo Treviso Extra Dry"),
        description: p("", ""),
        price: 130,
        weight: "750ML"
      },
      {
        name: p("Asti Martini", "Asti Martini"),
        description: p("", ""),
        price: 149,
        weight: "750ML"
      },
      {
        name: p("Franciacorta Brut", "Franciacorta Brut"),
        description: p("", ""),
        price: 250,
        weight: "750ML"
      },
      {
        name: p("Moet Chandon Imperial", "Moët & Chandon Impérial"),
        description: p("", ""),
        price: 470,
        weight: "750ML"
      },
      {
        name: p("Prosecco la pahar", "Prosecco by glass"),
        description: p("", ""),
        price: 24,
        weight: "150ML"
      }
    ]
  },
  {
    id: 14,
    slug: "whisky",
    prettyName: p("Whisky", "Whisky"),
    description: p("Selecție de whisky.", "Whisky selection."),
    plates: [
      {
        name: p("Chivas 12 y.o.", "Chivas 12 y.o."),
        description: p("", ""),
        price: 32,
        weight: "50ml"
      },
      {
        name: p("Jack Daniels", "Jack Daniels"),
        description: p("", ""),
        price: 32,
        weight: "50ml"
      },
      {
        name: p("Jack Daniels Honey", "Jack Daniels Honey"),
        description: p("", ""),
        price: 34,
        weight: "50ml"
      },
      {
        name: p("Johnnie Walker Black Label", "Johnnie Walker Black Label"),
        description: p("", ""),
        price: 34,
        weight: "50ml"
      },
      {
        name: p("Johnnie Walker Red Label", "Johnnie Walker Red Label"),
        description: p("", ""),
        price: 29,
        weight: "50ml"
      },
      {
        name: p("Jameson", "Jameson"),
        description: p("", ""),
        price: 29,
        weight: "50ml"
      }
    ]
  },
  {
    id: 15,
    slug: "cognac",
    prettyName: p("Cognac", "Cognac"),
    description: p("Selecție de cognac.", "Cognac selection."),
    plates: [
      {
        name: p("Hennessy V.S.O.P.", "Hennessy V.S.O.P."),
        description: p("", ""),
        price: 55,
        weight: "50ml"
      },
      {
        name: p("Martell V.S.", "Martell V.S."),
        description: p("", ""),
        price: 49,
        weight: "50ml"
      },
      {
        name: p("Brancoveanu V.S.", "Brâncoveanu V.S."),
        description: p("", ""),
        price: 16,
        weight: "50ml"
      }
    ]
  },
  {
    id: 16,
    slug: "palinca",
    prettyName: p("Pălincă", "Pălincă"),
    description: p("Pălincă tradițională.", "Traditional Romanian fruit brandy."),
    plates: [
      {
        name: p("Prune", "Plum"),
        description: p("", ""),
        price: 25,
        weight: "50ml"
      },
      {
        name: p("Pere", "Pear"),
        description: p("", ""),
        price: 27,
        weight: "50ml"
      },
      {
        name: p("Gutui", "Quince"),
        description: p("", ""),
        price: 35,
        weight: "50ml"
      }
    ]
  },
  {
    id: 17,
    slug: "vodka",
    prettyName: p("Vodka", "Vodka"),
    description: p("Selecție de vodka.", "Vodka selection."),
    plates: [
      {
        name: p("Beluga", "Beluga"),
        description: p("", ""),
        price: 35,
        weight: "50ml"
      },
      {
        name: p("Tazovsky", "Tazovsky"),
        description: p("", ""),
        price: 16,
        weight: "50ml"
      },
      {
        name: p("Absolut", "Absolut"),
        description: p("Vodcă.", "Vodka."),
        price: 18,
        weight: "50ml"
      }
    ]
  },
  {
    id: 18,
    slug: "gin",
    prettyName: p("Gin", "Gin"),
    description: p("Selecție de gin.", "Gin selection."),
    plates: [
      {
        name: p("Tanqueray", "Tanqueray"),
        description: p("", ""),
        price: 24,
        weight: "50ml"
      },
      {
        name: p("Tanqueray Royale", "Tanqueray Royale"),
        description: p("Gin.", "Gin."),
        price: 27,
        weight: "50ml"
      },
      {
        name: p("Tanqueray Alcohol Free", "Tanqueray Alcohol Free"),
        description: p("Alternativă de gin fără alcool.", "Alcohol-free gin alternative."),
        price: 24,
        weight: "50ml"
      }
    ]
  },
  {
    id: 19,
    slug: "tequila",
    prettyName: p("Tequila", "Tequila"),
    description: p("Selecție de tequila.", "Tequila selection."),
    plates: [
      {
        name: p("Jose Cuervo Silver Reposado", "Jose Cuervo Silver Reposado"),
        description: p("", ""),
        price: 20,
        weight: "50ml"
      },
      {
        name: p("Jose Cuervo Especial", "Jose Cuervo Especial"),
        description: p("", ""),
        price: 24,
        weight: "50ml"
      }
    ]
  },
  {
    id: 20,
    slug: "rom",
    prettyName: p("Rom", "Rum"),
    description: p("Selecție de rom.", "Rum selection."),
    plates: [
      {
        name: p("Captain Morgan Spiced Gold", "Captain Morgan Spiced Gold"),
        description: p("Rom condimentat.", "Spiced rum."),
        price: 25,
        weight: "50ml"
      },
      {
        name: p("Bumbu XO", "Bumbu XO"),
        description: p("Rom.", "Rum."),
        price: 29,
        weight: "50ml"
      },
      {
        name: p("Zacapa Solera", "Zacapa Solera"),
        description: p("", ""),
        price: 35,
        weight: "50ml"
      }
    ]
  },
  {
    id: 21,
    slug: "lichior",
    prettyName: p("Lichior", "Liqueur"),
    description: p("Lichioruri fine.", "Fine liqueurs."),
    plates: [
      {
        name: p("Limoncello Isolabella", "Limoncello Isolabella"),
        description: p("Lichior de lămâie.", "Lemon liqueur."),
        price: 29,
        weight: "50ml"
      },
      {
        name: p("Disaronno Amaretto", "Disaronno Amaretto"),
        description: p("Lichior amaretto.", "Amaretto liqueur."),
        price: 29,
        weight: "50ml"
      },
      {
        name: p("Baileys", "Baileys"),
        description: p("", ""),
        price: 29,
        weight: "50ml"
      },
      {
        name: p("Mozzart", "Mozzart"),
        description: p("Lichior.", "Liqueur."),
        price: 29,
        weight: "50ml"
      }
    ]
  },
  {
    id: 22,
    slug: "aperitive",
    prettyName: p("Aperitive", "Aperitifs"),
    description: p("Aperitive italiene clasice.", "Classic Italian aperitifs."),
    plates: [
      {
        name: p("Martini Bianco / Rosso", "Martini Bianco / Rosso"),
        description: p("", ""),
        price: 24,
        weight: "50ml"
      },
      {
        name: p("Aperol", "Aperol"),
        description: p("", ""),
        price: 24,
        weight: "50ml"
      },
      {
        name: p("Campari", "Campari"),
        description: p("", ""),
        price: 24,
        weight: "50ml"
      }
    ]
  },
  {
    id: 23,
    slug: "digestive",
    prettyName: p("Digestive", "Digestifs"),
    description: p("Digestive după masă.", "After-dinner digestifs."),
    plates: [
      {
        name: p("Jagermeister", "Jagermeister"),
        description: p("", ""),
        price: 24,
        weight: "50ml"
      }
    ]
  },
  {
    id: 24,
    slug: "long-drinks",
    prettyName: p("Long Drinks", "Long Drinks"),
    description: p("Băuturi lungi, perfecte pentru relaxare.", "Long drinks, perfect for relaxing."),
    plates: [
      {
        name: p("Aperol Spritz", "Aperol Spritz"),
        description: p("Aperol, prosecco, apă minerală.", "Aperol, prosecco, sparkling water."),
        price: 34,
        weight: "250ml",
        image: d("long-drinks/aperol-spritz")
      },
      {
        name: p("Campari Spritz", "Campari Spritz"),
        description: p("Campari, prosecco, apă minerală.", "Campari, prosecco, sparkling water."),
        price: 34,
        weight: "250ml",
        image: d("long-drinks/campari-spritz")
      },
      {
        name: p("Campari Orange", "Campari Orange"),
        description: p("Campari, suc portocale.", "Campari, orange juice."),
        price: 34,
        weight: "250ml",
        image: d("long-drinks/campari-orange")
      },
      {
        name: p("Gin Tonic", "Gin Tonic"),
        description: p("Gin, apă tonică.", "Gin, tonic water."),
        price: 34,
        weight: "250ml",
        image: d("long-drinks/gin-tonic")
      },
      {
        name: p("Cuba Libre", "Cuba Libre"),
        description: p("Rom, Coca-Cola.", "Rum, Coca-Cola."),
        price: 34,
        weight: "250ml",
        image: d("long-drinks/cuba-libre")
      },
      {
        name: p("Gin tonic flavour", "Flavoured gin and tonic"),
        description: p("Gin, apă tonică și piure de fructe: mango, fructul pasiunii sau căpșuni.", "Gin, tonic water and fruit purée: mango, passion fruit or strawberry."),
        price: 35,
        weight: "250ml"
      },
      {
        name: p("Gin and drive", "Gin and drive"),
        description: p("Gin 0% și apă tonică.", "0% gin and tonic water."),
        price: 34,
        weight: "250ml"
      },
      {
        name: p("Gin and drive flavour", "Flavoured gin and drive"),
        description: p("Gin 0%, apă tonică și piure de fructe: mango, fructul pasiunii sau căpșuni.", "0% gin, tonic water and fruit purée: mango, passion fruit or strawberry."),
        price: 35,
        weight: "250ml"
      },
      {
        name: p("Limoncello Spritz", "Limoncello Spritz"),
        description: p("Limoncello, prosecco și apă minerală.", "Limoncello, prosecco and sparkling water."),
        price: 34,
        weight: "250ml"
      },
      {
        name: p("Hugo Spritz", "Hugo Spritz"),
        description: p("Sirop soc, prosecco, apă minerală, lime, mentă.", "Elderflower syrup, prosecco, sparkling water, lime, mint."),
        price: 34,
        weight: "250ml"
      }
    ]
  },
  {
    id: 25,
    slug: "cocktails-alcohol",
    prettyName: p("Cocktails", "Cocktails"),
    description: p("Cocktailuri clasice și signature.", "Classic and signature cocktails."),
    plates: [
      {
        name: p("Sangria", "Sangria"),
        description: p("Vin roșu, suc portocale, apă minerală, zahăr, portocală, măr verde.", "Red wine, orange juice, sparkling water, sugar, orange, green apple."),
        price: 55,
        weight: "500ML",
        allergens: "sulfiți",
        image: d("cocktails-alcohol/sangria")
      },
      {
        name: p("GurMANDU Gentleman’s", "GurMANDU Gentleman’s"),
        description: p("Rom alb, triplu sec, suc de portocale, suc de ananas și blue curaçao.", "White rum, triple sec, orange juice, pineapple juice and blue curaçao."),
        price: 34,
        weight: "250ml"
      },
      {
        name: p("GurMANDU Lady’s", "GurMANDU Lady’s"),
        description: p("Vodcă, triplu sec, fresh de lămâie, piure de mango și blue curaçao.", "Vodka, triple sec, fresh lemon juice, mango purée and blue curaçao."),
        price: 34,
        weight: "250ml"
      },
      {
        name: p("Sex on the Beach", "Sex on the Beach"),
        description: p("Vodca, triplu sec, suc portocale, suc piersică, grenadine, portocală.", "Vodka, triple sec, orange juice, peach juice, grenadine, orange."),
        price: 34,
        weight: "300ML",
        image: d("cocktails-alcohol/sex-on-the-beach")
      },
      {
        name: p("Mojito", "Mojito"),
        description: p("Rom, zahăr, mentă, lime, apă minerală, gheață.", "Rum, sugar, mint, lime, sparkling water, ice."),
        price: 32,
        weight: "250ML",
        image: d("cocktails-alcohol/mojito")
      },
      {
        name: p("Pornstar Martini", "Pornstar Martini"),
        description: p("Vodca, piure fructul pasiunii, passoa, sirop vanilie, fructul pasiunii, prosecco.", "Vodka, passion fruit puree, passoa, vanilla syrup, passion fruit, prosecco."),
        price: 34,
        weight: "150ML",
        image: d("cocktails-alcohol/pornstar-martini")
      },
      {
        name: p("Paloma", "Paloma"),
        description: p("Vodcă, suc de grapefruit și fresh de grapefruit.", "Vodka, grapefruit juice and fresh grapefruit juice."),
        price: 34,
        weight: "150ml"
      },
      {
        name: p("Pina Colada", "Pina Colada"),
        description: p("Rom alb, sirop cocos, suc ananas, frișcă lichidă, gheață, ananas.", "White rum, coconut syrup, pineapple juice, liquid cream, ice, pineapple."),
        price: 34,
        weight: "250ML"
      },
      {
        name: p("Margarita", "Margarita"),
        description: p("Tequila, sirop zahăr, lămâie.", "Tequila, sugar syrup, lemon."),
        price: 34,
        weight: "150ML",
        image: d("cocktails-alcohol/margarita")
      },
      {
        name: p("Disaronno Sour", "Disaronno Sour"),
        description: p("Amaretto, fresh de lămâie și sirop de zahăr.", "Amaretto, fresh lemon juice and sugar syrup."),
        price: 34,
        weight: "150ml"
      },
      {
        name: p("Negroni", "Negroni"),
        description: p("Gin, campari, vermut roșu, Angostura bitter, coajă portocală.", "Gin, campari, red vermouth, Angostura bitter, orange peel."),
        price: 34,
        weight: "120ML"
      }
    ]
  },
  {
    id: 26,
    slug: "shoturi",
    prettyName: p("Shoturi", "Shots"),
    description: p("Shoturi pentru chef.", "Shots for the party."),
    plates: [
      {
        name: p("Kamikaze", "Kamikaze"),
        description: p("Vodca, suc lămâie.", "Vodka, lemon juice."),
        price: 24,
        weight: "30ml"
      },
      {
        name: p("B 52", "B 52"),
        description: p("Kahlua, Baileys, triplu sec.", "Kahlua, Baileys, triple sec."),
        price: 24,
        weight: "30ml"
      },
      {
        name: p("Jagermeister", "Jagermeister"),
        description: p("", ""),
        price: 19,
        weight: "30ml"
      },
      {
        name: p("Tequila", "Tequila"),
        description: p("", ""),
        price: 19,
        weight: "30ml"
      },
      {
        name: p("Green Party", "Green Party"),
        description: p("Absint și Baileys.", "Absinthe and Baileys."),
        price: 24,
        weight: "30ml"
      }
    ]
  },
  {
    id: 27,
    slug: "mocktails",
    prettyName: p("Mocktails", "Mocktails"),
    description: p("Cocktailuri fără alcool.", "Non-alcoholic cocktails."),
    plates: [
      {
        name: p("Green Apple", "Green Apple"),
        description: p("Suc mere verzi, blue curacao, gheață, scorțișoară.", "Green apple juice, blue curacao, ice, cinnamon."),
        price: 28,
        weight: "250ML",
        image: d("mocktails/green-apple")
      },
      {
        name: p("Rainbow", "Rainbow"),
        description: p("Grenadine, suc portocale, suc piersică, blue curacao, gheață.", "Grenadine, orange juice, peach juice, blue curacao, ice."),
        price: 28,
        weight: "250ML",
        image: d("mocktails/rainbow")
      },
      {
        name: p("Virgin Colada", "Virgin Colada"),
        description: p("Sirop cocos, suc ananas, frișcă lichidă, gheață, ananas.", "Coconut syrup, pineapple juice, liquid cream, ice, pineapple."),
        price: 28,
        weight: "250ML",
        image: d("mocktails/virgin-colada")
      }
    ]
  }
]
